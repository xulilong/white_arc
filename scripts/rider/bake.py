"""Regenerate the two web meshes in isolation before updating the game assets."""
from pathlib import Path
from shutil import copyfile
from subprocess import run
from tempfile import TemporaryDirectory

HERE = Path(__file__).resolve().parent
ASSETS = HERE.parents[1] / "assets"


def bake():
    with TemporaryDirectory() as tmp:
        work = Path(tmp)
        tool = work / "bake"
        run(["c++", "-std=c++17", "-O2", HERE / "bake.cc", "-o", tool], check=True)
        targets = {"quick": ASSETS / "quick", "hd": ASSETS}
        for detail in targets:
            folder = work / detail
            folder.mkdir()
            with (folder / "rider.bin").open("wb") as output:
                run([tool, detail], cwd=folder, stdout=output, check=True)
        for detail, dest in targets.items():
            for name in ("rider.bin", "gear.bin", "shape.bin"):
                copyfile(work / detail / name, dest / name)


if __name__ == "__main__":
    bake()
