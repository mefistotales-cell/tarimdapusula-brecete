#!/usr/bin/env bash
# Kuraklık göstergelerini baştan üretir (macOS / Linux).
set -e
cd "$(dirname "$0")"
python3 -m venv .venv
. .venv/bin/activate
pip install -r gereksinimler.txt
[ -f tr-iller.geojson ] || curl -sL -o tr-iller.geojson https://raw.githubusercontent.com/cihadturhan/tr-geojson/master/geo/tr-cities-utf8.json
python indir.py tr-iller.geojson il-aylik-yagis-pet.csv onbellek
python hesapla.py il-aylik-yagis-pet.csv tr-iller.geojson kuraklik-gostergeleri.csv ozet.json
echo "Bitti: kuraklik-gostergeleri.csv ve ozet.json"
