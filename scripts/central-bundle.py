"""Validate the staged Android artifacts and optionally sign a ZIP for manual upload."""
import argparse
import hashlib
import os
from pathlib import Path
import subprocess
import tempfile
import xml.etree.ElementTree as ET
from zipfile import ZipFile, ZIP_DEFLATED

parser = argparse.ArgumentParser()
parser.add_argument("staging", type=Path, help="Directory containing io/github/soshubh")
parser.add_argument("--sign", metavar="FINGERPRINT", help="Sign with this local GPG key")
args = parser.parse_args()
artifact = "modern-icon-compose"
base = Path("io/github/soshubh") / artifact
poms = list((args.staging / base).glob("*/*.pom"))
if len(poms) != 1:
    parser.error("Expected a single version. Use a fresh staging directory.")
pom = ET.parse(poms[0]).getroot()
version = poms[0].parent.name
for tag, expected in {"groupId": "io.github.soshubh", "artifactId": artifact,
                      "version": version, "packaging": "aar"}.items():
    if pom.findtext("{*}" + tag) != expected:
        parser.error("Unexpected POM " + tag)

folder = base / version
prefix = f"{artifact}-{version}"
files = [args.staging / folder / (prefix + suffix)
         for suffix in (".aar", ".pom", "-sources.jar", "-javadoc.jar", ".module")]
for file in files:
    if not file.is_file() or not file.stat().st_size:
        parser.error(f"Missing or empty file: {file}")
with ZipFile(files[0]) as aar:
    aar.getinfo("assets/modern_icon/icons.json")
    aar.getinfo("classes.jar")
print(f"Checked {prefix}")
if args.sign:
    output = Path(prefix + "-central.zip")
    with tempfile.TemporaryDirectory() as tmp:
        signatures = []
        for file in files:
            signature = Path(tmp) / (file.name + ".asc")
            password = os.environ.get("SIGNING_PASSWORD")
            flags = ["--batch", "--pinentry-mode", "loopback", "--passphrase-fd", "0"] if password else []
            subprocess.run(["gpg", *flags, "--local-user", args.sign, "--armor", "--detach-sign",
                            "--output", signature, file], check=True, input=password, text=True)
            signatures.append(signature)
        with ZipFile(output, "x", ZIP_DEFLATED) as bundle:
            for file in files + signatures:
                path = (folder / file.name).as_posix()
                data = file.read_bytes()
                bundle.writestr(path, data)
                if file in files:
                    for algorithm in ("md5", "sha1", "sha256", "sha512"):
                        bundle.writestr(path + "." + algorithm,
                                        hashlib.new(algorithm, data).hexdigest())
    print(f"Created {output}. No upload performed.")
