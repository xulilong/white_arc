"""Build the standalone Pages game and optional Node room server without npm."""
from base64 import b64encode
from pathlib import Path
from shutil import copyfile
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
    # Expose the bundled ES module as THREE in the standalone HTML.
    body, exports = read(VENDOR / "three.module.js").rsplit("export{", 1)
    props = []
    for pair in exports.split("}")[0].split(","):
        names = pair.strip().split(" as ")
        props.append(names[-1] + ":" + names[0])
    license_text = read(VENDOR / "THREE-LICENSE")
    return ("/*\n" + license_text + "*/\nconst THREE=(()=>{\n" + body
            + "return {" + ",".join(props) + "};})();")


def room_code():
    engine = read(SERVER / "multiplayer.cjs")
    shared = engine[engine.index("function buildRoomEngine("):engine.index("// End of shared engine.")]
    course = """function courseEngine(id){
""" + read(SRC / "motion.js") + """
matchType='lan';setTrack(id);
return {fresh,blank,advance(s,u,f){feel=f;step(s,u)},total:TOTAL};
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


def build_game():
    page = read(SRC / "page.html")
    page = page.replace("@@THREE@@", three_js())
    for file in sorted((SRC / "ui").iterdir()):
        if file.suffix in {".css", ".html"}:
            page = page.replace("@@" + file.name.upper().replace(".", "_") + "@@", read(file))
    for name in ("motion", "terrain", "rider", "race", "game", "finish", "input", "lobby", "player", "art", "online"):
        tag = name.upper() + ("_JS" if name in {"art", "online"} else "")
        page = page.replace("@@" + tag + "@@", read(SRC / (name + ".js")))
    for key, file in {"SKY": "sky.jpg", "TREE": "tree.webp", "RIG": "rider.bin",
                      "GEAR": "gear.bin", "SHAPE": "shape.bin"}.items():
        data = b64encode((ROOT / "assets" / file).read_bytes()).decode("ascii")
        page = page.replace("@@" + key + "@@", data)
    if "@@" in page:
        raise ValueError("Unresolved template placeholder")
    return page


def check(page, count):
    scripts = re.findall(r"<script>(.*?)</script>", page, re.S)
    if len(scripts) != count:
        raise ValueError("Unexpected number of scripts")
    for script in scripts:
        subprocess.run(["node", "--check"], input=script.encode(), check=True)


def main():
    BUILD.mkdir(exist_ok=True)
    DOCS.mkdir(exist_ok=True)
    game = build_game()
    check(game, 2)
    for name in ("server.cjs", "multiplayer.cjs"):
        copyfile(SERVER / name, BUILD / name)
    (BUILD / "白弧.html").write_text(game, encoding="utf-8")
    # The static build can run a race in the room owner's browser.
    game = game.replace('<meta charset="utf-8">', '<meta charset="utf-8">\n<meta name="whitearc-server" content="">\n<meta name="referrer" content="no-referrer">', 1)
    game = game.replace("<script>", "<script>\n" + room_code() + "\n</script>\n<script>", 1)
    game = game.replace("const STORE='whitearc-save-1';", "const STORE='whitearc-save-1:'+location.pathname.replace(/index\\.html$/,'');")
    game = re.sub(r"function canScan\(\)\{[^\n]*", "function canScan(){return false}", game)
    check(game, 3)
    (DOCS / ".nojekyll").touch()
    (DOCS / "index.html").write_text(game, encoding="utf-8")
    print("Built docs/index.html and build/server.cjs")


if __name__ == "__main__":
    main()
