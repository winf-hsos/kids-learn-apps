"""Bundle the start page and every learning app into single HTML files.

Usage: python build.py

Each app lives in src/apps/<id>/ with a manifest.json, its scripts and an
optional styles.css, icon.svg and img/ folder. The build writes
  apps/<id>/index.html   the app: shared core + trivia packs + app files
  apps/<id>/img/         the app's images, copied as they are
  apps/<id>/audio/       recorded learn cards from tools/tts.py, copied as they are
  apps/_games/           pictures of the reward games, shared by all apps (from src/core/games/media/)
  index.html             the start page: sign-in and the child's apps
  eltern/index.html      the parents' dashboard
  apps.json              the app catalog for the server (server/kla)
A manifest may name extra Google Fonts ("fonts") and a cover image for the
start page ("cover", a path inside the app folder such as "img/hero.webp").
All are plain, dependency-free pages; server/kla serves them below /lernen next to its API.
"""
import json
import pathlib
import shutil
import urllib.parse

ROOT = pathlib.Path(__file__).resolve().parent
SRC = ROOT / "src"
CORE = SRC / "core"

# Shared scripts before and after the app's own files. The app defines APP,
# which the engine reads when it loads; games/arcade.js must come before the
# engine because the engine builds its game list from GAME_DEFS.
# cloud.js (sign-in and sync with server/kla) comes before the engine, which asks it for the storage key.
CORE_BEFORE = ["util.js", "icons.js", "fx.js", "cloud.js"]
CORE_AFTER = [
    "games/arcade.js", "engine.js", "ui.js", "levels.js", "items.js", "exam.js", "trainer.js", "checklist.js", "pages.js", "parents.js",
    "games/runner.js", "games/legion.js", "games/penalty.js", "games/kickups.js", "games/quiz.js",
    "games/keeper.js", "games/slalom.js", "games/blitz.js", "games/scorer.js", "games/jet.js", "games/memory.js", "games/vector.js", "boot.js",
]
# Apps are grouped by school on the start page; kids' names never appear on the public site.
SCHOOLS = ["Gymnasium", "Grundschule", "Kita"]
BASE_FONTS = ["Atkinson Hyperlegible:wght@400;700", "Dela Gothic One", "Gochi Hand", "Patrick Hand"]


def fonts(extra=()) -> str:
    families = "&".join("family=" + f.replace(" ", "+") for f in [*BASE_FONTS, *extra])
    return (
        '<link rel="preconnect" href="https://fonts.googleapis.com">\n'
        '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n'
        f'<link rel="stylesheet" href="https://fonts.googleapis.com/css2?{families}&display=swap">'
    )


def read(path: pathlib.Path) -> str:
    return path.read_text(encoding="utf-8")


def favicon(icon_svg: str) -> str:
    return '<link rel="icon" href="data:image/svg+xml,' + urllib.parse.quote(icon_svg.strip()) + '">'


def page(title: str, icon: str, css: str, body: str, js: str, extra_fonts: list[str] = ()) -> str:
    if "</script" in js:
        raise SystemExit(f"{title}: a script contains '</script', which would break the page.")
    return (
        '<!doctype html>\n<html lang="de">\n<head>\n<meta charset="utf-8">\n'
        '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n'
        f"<title>{title}</title>\n{favicon(icon) if icon else ''}\n{fonts(extra_fonts)}\n"
        f"<style>\n{css}\n</style>\n</head>\n<body>\n{body}\n<script>\n{js}\n</script>\n</body>\n</html>\n"
    )


def load_apps() -> list[dict]:
    apps = []
    for folder in sorted(p for p in (SRC / "apps").iterdir() if p.is_dir()):
        manifest = json.loads(read(folder / "manifest.json"))
        if manifest.get("school") not in SCHOOLS:
            raise SystemExit(f"{folder}: school must be one of {SCHOOLS} (no names, the site is public).")
        if manifest["id"] != folder.name:
            raise SystemExit(f"{folder}: manifest id must match the folder name.")
        icon = folder / "icon.svg"
        apps.append({"dir": folder, "manifest": manifest, "icon": read(icon) if icon.exists() else ""})
    return apps


def build_app(app: dict) -> None:
    m, folder = app["manifest"], app["dir"]
    injected = dict(m, hubUrl="../../")
    for key in ("scripts", "fonts", "modules"):
        injected.pop(key, None)
    parts = [read(CORE / f) for f in CORE_BEFORE]
    parts += [read(SRC / "packs" / f"{p}.js") for p in m.get("packs", [])]
    parts.append("const MANIFEST = " + json.dumps(injected, ensure_ascii=False) + ";")
    # Recorded learn cards (tools/tts.py); an app without recordings gets an empty map.
    audio = json.loads(read(folder / "audio.json")) if (folder / "audio.json").exists() else {}
    parts.append("const AUDIO = " + json.dumps(audio) + ";")
    # Optional core modules the app opts into (src/core/modules/<name>.js), before its own scripts.
    parts += [read(CORE / "modules" / f"{name}.js") for name in m.get("modules", [])]
    parts += [read(folder / f) for f in m["scripts"]]
    parts += [read(CORE / f) for f in CORE_AFTER]
    css = read(CORE / "core.css")
    # A module may bring its own styles (src/core/modules/<name>.css), before the app's own.
    for name in m.get("modules", []):
        if (CORE / "modules" / f"{name}.css").exists():
            css += "\n" + read(CORE / "modules" / f"{name}.css")
    if (folder / "styles.css").exists():
        css += "\n" + read(folder / "styles.css")
    body = read(CORE / "shell.html")
    html = page(m["title"], app["icon"], css, body, "\n\n".join(parts), m.get("fonts", []))
    out = ROOT / "apps" / m["id"] / "index.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    for media in ("img", "audio"):
        # A fresh copy each time, so files removed from src/ disappear from the site too.
        shutil.rmtree(out.parent / media, ignore_errors=True)
        if (folder / media).is_dir():
            shutil.copytree(folder / media, out.parent / media)
    out.write_text(html, encoding="utf-8", newline="\n")
    print(f"wrote {out.relative_to(ROOT)} ({len(html) // 1024} KB)")


def build_hub(apps: list[dict]) -> None:
    listing = []
    for app in apps:
        m = {k: v for k, v in app["manifest"].items() if k not in ("scripts", "packs", "fonts", "modules")}
        if m.get("cover"):
            m["cover"] = f"apps/{m['id']}/{m['cover']}"
        listing.append(dict(m, url=f"apps/{m['id']}/", icon=app["icon"].strip()))
    js = "\n\n".join([
        read(CORE / "util.js"),
        read(CORE / "icons.js"),
        read(CORE / "fx.js"),
        read(CORE / "cloud.js"),
        "const SCHOOLS = " + json.dumps(SCHOOLS) + ";",
        "const APPS = " + json.dumps(listing, ensure_ascii=False) + ";",
        read(SRC / "hub" / "hub.js"),
    ])
    css = read(CORE / "core.css") + "\n" + read(SRC / "hub" / "hub.css")
    html = page("Lernapps", read(SRC / "hub" / "icon.svg"), css, '<div class="app hub" id="hub"></div><div class="toasts" id="toasts" aria-live="polite"></div>', js)
    (ROOT / "index.html").write_text(html, encoding="utf-8", newline="\n")
    print(f"wrote index.html ({len(html) // 1024} KB, {len(apps)} apps)")
    # The app catalog for the server (server/kla): which apps exist and for which school.
    catalog = [{k: m[k] for k in ("id", "title", "school", "subject", "grade", "exam", "cover", "url") if k in m} for m in listing]
    (ROOT / "apps.json").write_text(json.dumps(catalog, ensure_ascii=False, indent=1) + "\n", encoding="utf-8", newline="\n")


def build_dashboard(apps: list[dict]) -> None:
    """The parents' dashboard (eltern/index.html); its data comes from server/kla after the parent login."""
    listing = [{"id": a["manifest"]["id"], "title": a["manifest"]["title"], "icon": a["icon"].strip()} for a in apps]
    js = "\n\n".join([
        read(CORE / "util.js"),
        read(CORE / "icons.js"),
        read(CORE / "fx.js"),
        "const SCHOOLS = " + json.dumps(SCHOOLS) + ";",
        "const APPS = " + json.dumps(listing, ensure_ascii=False) + ";",
        read(SRC / "dashboard" / "dashboard.js"),
    ])
    css = read(CORE / "core.css") + "\n" + read(SRC / "dashboard" / "dashboard.css")
    html = page("Eltern-Dashboard", read(SRC / "hub" / "icon.svg"), css, '<div class="app dash" id="dash"></div><div class="toasts" id="toasts" aria-live="polite"></div>', js)
    out = ROOT / "eltern" / "index.html"
    out.parent.mkdir(exist_ok=True)
    out.write_text(html, encoding="utf-8", newline="\n")
    print(f"wrote {out.relative_to(ROOT)} ({len(html) // 1024} KB)")


def build_game_media() -> None:
    """Pictures of the reward games, shared by all apps: a page in apps/<id>/ loads them from ../_games/."""
    out = ROOT / "apps" / "_games"
    shutil.rmtree(out, ignore_errors=True)
    if (CORE / "games" / "media").is_dir():
        shutil.copytree(CORE / "games" / "media", out)


def main() -> None:
    apps = load_apps()
    for app in apps:
        build_app(app)
    build_game_media()
    build_hub(apps)
    build_dashboard(apps)


if __name__ == "__main__":
    main()
