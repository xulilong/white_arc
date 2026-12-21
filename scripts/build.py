"""Build fast-start Pages, standalone and Node editions without npm."""
from hashlib import sha256
from struct import unpack_from
from motion_pack import motion_pack
import gzip
import zlib
import json
import os
from base64 import b64encode
from pathlib import Path
from shutil import copyfile
from urllib.parse import quote
import re
import subprocess

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "src"
VENDOR = ROOT / "vendor"
SERVER = ROOT / "server"
BUILD = ROOT / "build"
DOCS = ROOT / "docs"


def read(path):
    return path.read_text(encoding="utf-8")


def three_js():
    script = read(VENDOR / "three.arc.min.js")
    exported = set(script.split("{", 1)[1].split("}", 1)[0].split(","))
    needed = {name for file in SRC.glob("*.js") for name in re.findall(r"\bT\.(\w+)", read(file))}
    if needed - exported:
        raise ValueError(f"Run scripts/vendor.cjs for missing Three.js exports: {sorted(needed - exported)}")
    return script


def room_code():
    engine = read(SERVER / "multiplayer.cjs")
    shared = engine[engine.index("function buildRoomEngine("):engine.index("// End of shared engine.")]
    course = """function courseEngine(id){
""" + read(SRC / "motion.js") + """
if(id===null)return MAPS.map(m=>m.unlock);
matchType='lan';setTrack(id);
return {fresh,blank,advance(s,u,f,pack){feel=f;step(s,u,DT,pack)},total:TOTAL};
}
"""
    (BUILD / "snow-motion.cjs").write_text("'use strict';\nmodule.exports=" + course, encoding="utf-8")
    peer = read(VENDOR / "peerjs-1.5.5.min.js").split("//# sourceMappingURL=")[0]
    license_text = read(VENDOR / "peerjs-LICENSE")
    return "/* PeerJS 1.5.5\n" + license_text + "*/\n" + peer + "\n" + shared + """
function browserRooms(id,key){
 const createCourse=""" + course + """
 return buildRoomEngine({createCourse,key,roomNumber:()=>id,
  password:proof=>proof,matchPassword:(provided,expected)=>provided===expected})()
}
""" + read(SRC / "direct.js")


ASSETS = ROOT / "assets"
QUICK = ASSETS / "quick"


def brand_art(page):
    # The same two edges must work on first paint, offline and in the HUD.
    badge = read(ASSETS / "white-arc.svg").strip()
    turns = badge.split(">", 1)[1].split("</svg>", 1)[0].strip()
    icon = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -12 152 152">'
            '<rect x="-4" y="-12" width="152" height="152" rx="30" fill="#061b32"/>'
            + turns + '</svg>')
    return (page.replace("@@ARC_BADGE@@", badge)
            .replace("@@ARC_TURNS@@", turns)
            .replace("@@ARC_ICON@@", "data:image/svg+xml," + quote(icon)))


def template():
    # Link previews are read before any game code runs. Use the same copy in every edition.
    page = (read(SRC / "page.html")
            .replace("@@SHARE_TITLE@@", "白弧 · WHITE ARC")
            .replace("@@SHARE_TEXT@@", "快叫上你的滑雪搭子一起冒险吧！")
            .replace("@@SHARE_ART@@", "https://xulilong.github.io/white_arc/static/carve.webp"))
    for file in sorted((SRC / "ui").iterdir()):
        if file.suffix in {".css", ".html"}:
            page = page.replace("@@" + file.name.upper().replace(".", "_") + "@@", read(file))
    # Keep newlines between inline elements, but skip template indentation
    # on the initial download. Do this before inserting source and brand SVG.
    page = re.sub(r"(?m)^[ \t]+(?=<)", "", page)
    for name in ("care", "motion", "stays", "terrain", "features", "escape", "rider", "ski", "catalog", "outfitting", "portrait", "accessories", "race", "game", "metrics", "transport", "webstats", "rescue", "finish", "guide", "input", "audio", "pause", "lobby", "briefing", "trails", "player", "wardrobe", "shop", "studio", "art", "online", "boot"):
        tag = name.upper() + ("_JS" if name in {"art", "online", "boot"} else "")
        page = page.replace("@@" + tag + "@@", read(SRC / (name + ".js")))
    return brand_art(page)


def data(file):
    return b64encode(file.read_bytes()).decode("ascii")


def resort_art(page, online=False):
    # Full-resolution plates are fetched only for the open district.
    plates = []
    for i in range(16):
        name = f"peak-{i}.webp"
        plate = ASSETS / "atlas" / name
        plates.append(publish_asset(name, plate.read_bytes()) if online
                      else "data:image/webp;base64," + data(plate))
    page = page.replace("@@ATLAS_PHOTOS@@", json.dumps(plates))
    # Artwork is requested by the mode selector, never by the splash screen.
    scenes = []
    for slug in ("sprint", "story", "wild"):
        name = "solo-" + slug + ".webp"
        main = ASSETS / name
        if online:
            # Keep both art layers off the critical path and cache them across engine updates.
            scenes.append([publish_asset(name, main.read_bytes()),
                           publish_asset("thumb-" + name, (QUICK / name).read_bytes())])
        else:
            scenes.append(["data:image/webp;base64," + data(main)])
    return page.replace("@@SOLO_ART@@", json.dumps(scenes))


def opening_art(page, online=False):
    # Only the small first frame is embedded on Pages. Let the browser choose
    # one optional high resolution poster without gating either startup script.
    hd = ""
    for tag, name in (("WIDE", "carve.webp"), ("TALL", "carve-tall.webp")):
        frame = (QUICK if online else ASSETS) / name
        page = page.replace("@@CARVE_" + tag + "@@", "data:image/webp;base64," + data(frame))
    if online:
        wide, tall = (publish_asset(n, (ASSETS / n).read_bytes())
                      for n in ("carve.webp", "carve-tall.webp"))
        hd = (f'<template id="posterArt"><picture><source media="(max-aspect-ratio:4/5)" srcset="{tall}">'
              f'<img id="bootHD" fetchpriority="low" decoding="async" src="{wide}" alt=""></picture></template>')
    return page.replace("@@CARVE_HD@@", hd)


def soundtrack(page, online=False):
    tracks = {}
    for name in ("summit", "descent", "valley", "whistle", "spindrift", "rotor", "bronze", "howl", "fracture", "shutter", "summitbell", "blueice", "pawsteps", "rockfall"):
        file = ASSETS / "music" / (name + ".mp3")
        tracks[name] = (publish_asset(file.name, file.read_bytes()) if online
                        else "data:audio/mpeg;base64," + data(file))
    return page.replace("@@TRACKS@@", json.dumps(tracks))


def adventure_code():
    # Keep all three factories in the same lexical scope and release as their
    # caller. A stale Pages tab must never mix a new trail with an old engine.
    return "\n".join(read(SRC / name) for name in ("encounters.js", "wayside.js", "backcountry.js"))


def standalone(page, compressed):
    page = opening_art(resort_art(soundtrack(page)))
    # Make the ticket usable before the browser parses the large game script.
    ticket = """let admit;
const admitted=new Promise(resolve=>{admit=resolve});
care.enter(()=>{bootProgress(21,'正在准备雪场');admit()});"""
    embedded = read(SRC / "embedded.js").replace("@@PACKED@@", b64encode(compressed).decode("ascii"))
    runtime = "\n".join([three_js(), read(VENDOR / "fflate.arc.min.js"), read(SRC / "unpack.js"), embedded])
    page = page.replace("@@STARTUP@@", ticket).replace("@@THREE@@", runtime)
    page = page.replace("@@SKY@@", "data:image/jpeg;base64," + data(ASSETS / "sky.jpg"))
    page = page.replace("@@TREE@@", "data:image/webp;base64," + data(ASSETS / "tree.webp"))
    inline = adventure_code() + "\ninstallTrailArt(whiteArcTrailArt);\n"
    return page.replace("@@UPGRADE_JS@@", inline + "function requestHD(){} function useHD(){} function waitForMoves(){return false} function waitForTrail(){return false}")


def check_js(script):
    if "@@" in script:
        raise ValueError("Unresolved template placeholder")
    subprocess.run(["node", "--check"], input=script.encode(), check=True)


def check(page, count):
    scripts = re.findall(r"<script>(.*?)</script>", page, re.S)
    if len(scripts) != count or "@@" in page:
        raise ValueError("Invalid page template")
    for script in scripts:
        check_js(script)


def pages_rules(page):
    page = page.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<meta name="whitearc-server" content="">\n<meta name="referrer" content="no-referrer">', 1)
    page = page.replace("const STORE='whitearc-save-1';", "const STORE='whitearc-save-1:'+location.pathname.replace(/index\\.html$/,'');")
    return re.sub(r"function canScan\(\)\{[^\n]*", "function canScan(){return false}", page)


def publish_asset(name, content):
    path = DOCS / "static" / name
    path.parent.mkdir(exist_ok=True)
    path.write_bytes(content)
    return "static/" + name + "?v=" + sha256(content).hexdigest()[:14]


def player_file(name, raw, compress=True):
    if compress and name == "lobby.bin":
        # Short deflate blocks fit the alternating index and pose streams in
        # the opening rig. Keep the exact same bytes after decompression.
        encoder = zlib.compressobj(level=9, wbits=31, memLevel=4)
        data = encoder.compress(raw) + encoder.flush()
    else:
        data = gzip.compress(raw, compresslevel=6, mtime=0) if compress else raw
    return dict(url=publish_asset(name, data), size=len(data), raw=len(raw), gzip=compress)


def compact_css(css):
    css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
    return re.sub(r'\s*([{};])\s*', r'\1', css)


def fast_pages(page, rooms, hd):
    cloud = os.environ.get("WHITE_ARC_CLOUD", "").strip().rstrip("/")
    if cloud:
        if not re.fullmatch(r"https://[a-z0-9][a-z0-9.-]*\.[a-z]{2,}", cloud):
            raise ValueError("Cloud saves require the exact HTTPS game origin")
        hook = "function showProfile(){"
        if page.count(hook) != 1:
            raise ValueError("Profile entry changed")
        extra = read(SRC / "cloud-progress.js") + "\n" + read(SRC / "cloud-web.js").replace("__WA_CLOUD__", cloud)
        page = page.replace(hook, extra + "\nfunction showLocalProfile(){", 1)
        page = page.replace('<style id="playStyles">', '<style id="playStyles">' + read(SRC / "cloud-web.css"), 1)
        page = page.replace("游戏没有云存档。", "滑手档案可选云进度。注册时服务端保存账号摘要和加盐密码校验值，登录凭据有效期为七天。主动同步才保存当前项目的经验、里程、雪时、场次、星章、动作数据和冒险纪录。云端数据保留至注销账号，注销不会清除本机进度。")
        page = page.replace("进度保存在当前浏览器，换设备或清除网站数据可能丢失进度。", "未主动同步的内容只保存在本机，清除网站数据可能导致丢失。")
        page = page.replace("GitHub Pages 会出于安全目的记录访问 IP。", "")
        page = page.replace("https://xulilong.github.io/white_arc/static/carve.webp", cloud + "/static/carve.webp")
    site = os.environ.get("WHITE_ARC_COLLECTOR", "").strip().rstrip("/")
    if site:
        if not re.fullmatch(r"https://[a-z0-9][a-z0-9.-]*\.[a-z]{2,}", site):
            raise ValueError("Expected a public HTTPS collection origin without a path or credentials")
        page = page.replace("</title>", f'</title><meta name="whitearc-collector" content="{site}">', 1)
        page = page.replace('<div id="careEntry">', '<div id="careEntry"><label id="rideOpt"><input type="checkbox" id="rideAgree"> 自愿分享玩法数据，帮助改进游戏</label>')
        page = page.replace("</style>", "#rideOpt{display:block;margin:0 0 .65em;font-size:.94em}#careGuard[aria-checked=true]~#careEntry #rideOpt{display:none}</style>", 1)
        page = page.replace("const care=makeSnowCare();", "const care=makeSnowCare();if(navigator.doNotTrack==='1'||navigator.globalPrivacyControl)document.getElementById('rideOpt').remove();")
        page = re.sub(r"(?m)^ +(?=<(?:section|div|button|article|/div|/button|/section|/article|/svg|label|span|small|p[ >]))", "", page)
    page = soundtrack(page, online=True)
    page = opening_art(resort_art(pages_rules(page), online=True), online=True)
    shell, program = page.split("@@STARTUP@@")
    _, body = program.split("@@THREE@@")
    body = body.split("</script>", 1)[0]
    body = body.replace("@@UPGRADE_JS@@", adventure_code() + "\n" + read(SRC / "upgrade.js"))
    # These two textures rarely change. Cache them across game releases and
    # keep them optional so even a failed image request cannot block a run.
    textures = []
    texture_bytes = 0
    for tag, file in (("SKY", "sky.webp"), ("TREE", "pine.webp")):
        pixels = (QUICK / file).read_bytes()
        url = publish_asset("quick-" + file, pixels)
        textures.append(url)
        texture_bytes += len(pixels)
        body = body.replace("@@" + tag + "@@", url)
    body = body.replace("bootProgress(47,", "bootProgress(92,").replace("bootProgress(79,", "bootProgress(96,")
    # Strip source-only comments and indentation, retaining newlines for ASI and GLSL.
    body = re.sub(r'(?m)^[ \t]*//[^\n]*\n|^[ \t]+', '', body)
    # Deliver post-boot menus with the engine, keeping the first paint self-contained.
    head, rest = shell.split('<style id="playStyles">', 1)
    style_text, tail = rest.split("</style>", 1)
    # These styles are transferred as a JS string. Avoid shipping comments
    # and escaping thousands of otherwise redundant line breaks.
    # Put low priority sheets in their original cascade positions. Neither
    # friend rooms nor the 3D shop are needed to create the first rider.
    # The standalone editions still have no external dependencies.
    first_css, rest_css = style_text.split(read(SRC / "ui" / "net.css"))
    middle_css, last_css = rest_css.split(read(SRC / "ui" / "shop.css"))
    # Start the first-ride and fitting styles in parallel with the engine.
    # Keep their original cascade order and avoid inflating the JS payload.
    skin_urls = {}
    def late_css(name, css=None):
        if css is None:
            css = read(SRC / "ui" / (name + ".css"))
        url = publish_asset(name + ".css", compact_css(css).encode())
        skin_urls[name] = url
        key = name + "Skin"
        return (f"const {key}=document.createElement('link');{key}.rel='stylesheet';"
                f"{key}.fetchPriority='low';{key}.href=" + json.dumps(url) + ";"
                f"{key}.onerror=()=>{{{key}.onerror=null;{key}.href+='&retry=1'}};"
                f"document.head.appendChild({key});\n")
    head = re.sub(r"<style>(.*?)</style>", lambda m: "<style>" + compact_css(m[1]) + "</style>", head, flags=re.S)
    shell = head + tail
    styles = (late_css("controls", first_css)
              + late_css("net") + late_css("menus", middle_css)
              + late_css("shop") + late_css("sports", last_css))
    # Only load the WebRTC client when a rider opts into a friend room.
    check_js(rooms)
    engine = body.replace("'use strict';", "'use strict';\n" + styles, 1)
    check_js(engine)
    quick = motion_pack(QUICK, 16)
    # Start with the exact three poses blended by animatePlayer in the lobby.
    # Split at a pose boundary. The second part continues the same delta chain.
    first = [4, 5, 10]
    order = first + [i for i in range(36) if i not in first]
    packed = motion_pack(QUICK, 16, order)
    vertices, indices = unpack_from("<2I", packed)
    split = 16 + 2 * indices + vertices * (1 + 12 * len(first))
    library = three_js().encode()
    manifest = dict(engine=publish_asset("game.js", engine.encode()),
                    three=publish_asset("three.js", library), first=first,
                    lobby=player_file("lobby.bin", packed[:split]),
                    plainLobby=player_file("lobby-raw.bin", packed[:split], False),
                    moves=player_file("moves.bin", packed[split:]),
                    friends=publish_asset("friends.js", rooms.encode()),
                    quick=player_file("player.bin", quick),
                    legacy=player_file("compat.bin", quick, False),
                    hd=hd,
                    sky=publish_asset("sky.jpg", (ASSETS / "sky.jpg").read_bytes()),
                    pine=publish_asset("pine.webp", (ASSETS / "tree.webp").read_bytes()))
    loader = read(SRC / "stream.js").replace("@@MANIFEST@@", json.dumps(manifest, separators=(",", ":")))
    # Static, same-origin downloads only. Script execution, game saves and
    # multiplayer stay behind the ticket. Three remains cached across updates.
    preload = "".join(f'<link rel="preload" as="script" href="{manifest[key]}" fetchpriority="high">'
                      for key in ("three", "engine"))
    preload += f'<link rel="preload" as="style" href="{skin_urls["controls"]}">'
    preload += "".join(f'<link rel="preload" as="image" href="{url}">' for url in textures)
    shell = shell.replace("</title>", "</title>" + preload, 1)
    # Compact the inline bootstrap too, leaving the HTML, SVG and game copy intact.
    markup, bootstrap = shell.split("<script>", 1)
    # Keep spaces in text runs, omit layout whitespace for menu
    # buttons and block elements in the initial HTML.
    markup = re.sub(r"<!--.*?-->", "", markup, flags=re.S)
    markup = re.sub(r">\s+(?=</?(?:div|section|article|dialog|nav|header|footer|meta|button|canvas)\b)", ">", markup)
    loader = loader.replace("@@UNPACK@@", read(SRC / "unpack.js"))
    loader = re.sub(r'(?m)^[ \t]*//[^\n]*\n|^[ \t]+', '', bootstrap + loader)
    result = markup + "<script>" + loader + "</script></body></html>"
    check(result, 1)
    def compressed_size(raw):
        return len(gzip.compress(raw, compresslevel=6, mtime=0))
    startup = (compressed_size(result.encode()) + compressed_size(library) +
               compressed_size(engine.encode()) + manifest["lobby"]["size"])
    print("Quick start (gzip estimate):", startup, "bytes,",
          startup + texture_bytes, "including both optional landscape preloads")
    return result


def main():
    BUILD.mkdir(exist_ok=True)
    DOCS.mkdir(exist_ok=True)
    source = template()
    raw = motion_pack(ASSETS)
    compressed = gzip.compress(raw, compresslevel=6, mtime=0)
    hd = dict(url=publish_asset("player-hd.bin", compressed), size=len(compressed), raw=len(raw), gzip=True)
    game = standalone(source, compressed)
    check(game, 2)
    for name in ("server.cjs", "multiplayer.cjs"):
        copyfile(SERVER / name, BUILD / name)
    (BUILD / "白弧.html").write_text(game, encoding="utf-8")
    rooms = room_code()
    offline = pages_rules(game).replace("</script>", "</script>\n<script>\n" + rooms + "\n</script>", 1)
    check(offline, 3)
    (BUILD / "白弧-单文件.html").write_text(offline, encoding="utf-8")
    (DOCS / ".nojekyll").touch()
    (DOCS / "index.html").write_text(fast_pages(source, rooms, hd), encoding="utf-8")
    print("Built docs/index.html, docs/static and build/server.cjs")


if __name__ == "__main__":
    main()
