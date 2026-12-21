#!/usr/bin/env python3
"""Stage public static assets only; never publish tests, fixtures or reports."""
from pathlib import Path
import argparse
import shutil

ROOT = Path(__file__).resolve().parent.parent
PUBLIC_FILES = (
    "index.html", "mission.html", "weekend.html", "compose.html", "config.js", "share.js", "privacy.html",
    "fortune-card-v1.js", "result-link-v1.js", "preview.png",
    "testers/index.html", "testers/card.jpg", "testers/guide.png", "testers/icon.png",
)


def stage(destination: Path) -> None:
    destination = destination.resolve()
    # Do not delete or overwrite an arbitrary pre-existing directory.
    if destination.exists():
        raise SystemExit("Destination already exists; choose a fresh staging directory.")
    for relative in PUBLIC_FILES:
        source = ROOT / relative
        if not source.is_file() or source.is_symlink() or ROOT not in source.resolve().parents:
            raise SystemExit(f"Missing or unsafe public asset: {relative}")
    destination.mkdir(parents=True)
    for relative in PUBLIC_FILES:
        target = destination / relative
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(ROOT / relative, target)
    (destination / ".nojekyll").write_text("", encoding="utf-8")
    print(f"Staged {len(PUBLIC_FILES)} public assets.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("--output", type=Path, default=ROOT / "_site")
    stage(parser.parse_args().output)
