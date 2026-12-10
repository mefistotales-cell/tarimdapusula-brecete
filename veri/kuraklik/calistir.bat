@echo off
REM Kuraklik gostergelerini bastan uretir (Windows).
cd /d "%~dp0"
py -3 -m venv .venv || goto hata
call .venv\Scripts\activate.bat
pip install -r gereksinimler.txt || goto hata
if not exist tr-iller.geojson curl -sL -o tr-iller.geojson https://raw.githubusercontent.com/cihadturhan/tr-geojson/master/geo/tr-cities-utf8.json
python indir.py tr-iller.geojson il-aylik-yagis-pet.csv onbellek || goto hata
python hesapla.py il-aylik-yagis-pet.csv tr-iller.geojson kuraklik-gostergeleri.csv ozet.json || goto hata
echo Bitti: kuraklik-gostergeleri.csv ve ozet.json
pause
exit /b 0
:hata
echo Hata olustu. Yukaridaki mesaji kontrol edin.
pause
exit /b 1
