#!/bin/sh
set -eu
src=${1:?Provide the Pixetil outputs directory}
out=public/downloads
mkdir -p "$out"
codesign --verify --deep --strict "$src/Pixetil.app"
ditto -c -k --keepParent --sequesterRsrc "$src/Pixetil.app" "$out/Pixetil-1.1.0-arm64.zip"
cp "$src/Pixetil-Setup-1.1.0-x64.exe" "$out/"
cp "$src/Pixetil-Portable-1.1.0-x64.exe" "$out/"
