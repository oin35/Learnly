#!/usr/bin/env python3
"""
Turn the single-file build (dist-single/index.html) into the page fragment
(<title> + <style> + root element + inline script) and write it to dist-artifact/page.html.
Also write dist-artifact/index.html: the same fragment inside the HTML shell the old Artifact tool added
(plus a claude:search description). That file is what `publish_files` uploads as index.html.

Run via:  npm run build:artifact
"""
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
src = (ROOT / "dist-single/index.html").read_text(encoding="utf-8")
css = re.search(r"<style[^>]*>(.*?)</style>", src, re.S).group(1)
js = max(re.findall(r"<script[^>]*>(.*?)</script>", src, re.S), key=len)
assert "</script" not in js.lower(), "inline script contains a closing script tag"
title = re.search(r"<title>(.*?)</title>", (ROOT / "index.html").read_text(encoding="utf-8")).group(1)

out = f"""<title>{title}</title>
<style>
{css}
/* Artifact frame: size to the padded root instead of the dynamic viewport */
html, body {{ height: 100%; }}
.app {{ height: 100%; }}
</style>
<div id="root"></div>
<script type="module">{js}</script>
"""
dest = ROOT / "dist-artifact"
dest.mkdir(exist_ok=True)
(dest / "page.html").write_text(out, encoding="utf-8")
SHELL_HEAD = (
    '<!doctype html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1,viewport-fit=cover">'
    "<style>:root{color-scheme:light;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}"
    "html{scroll-padding-top:env(safe-area-inset-top,0px)}body{margin:0;padding:0;font:14px -apple-system,BlinkMacSystemFont,sans-serif;background:#fff;color:#000}"
    "img{max-width:100%}[hidden]:not([hidden=until-found i]){display:none!important}</style></head><body>\n"
)
SEARCH = (
    '<meta name="claude:search" content="A Dutch learning app with short graded stories, tap-to-translate words, grammar pills, '
    "read-aloud audio and quizzes. It also has an English vocabulary section and a simple to-do and notes list. "
    'Looks like a clean mobile reading and flashcard app.">'
)
end_title = out.index("</title>") + len("</title>")
page = SHELL_HEAD + out[:end_title] + "\n" + SEARCH + out[end_title:] + "\n</body></html>"
(dest / "index.html").write_text(page, encoding="utf-8")
print(f"dist-artifact/page.html written ({len(out) / 1000:.0f} KB), title: {title}")
