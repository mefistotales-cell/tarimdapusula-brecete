import csv, io, re, sys, collections, pathlib
d = pathlib.Path(sys.argv[1]); out = pathlib.Path(sys.argv[2]); out.mkdir(parents=True, exist_ok=True)
def bloklar(p):
    return re.findall(r"^```csv\n(.*?)^```", p.read_text(encoding="utf-8"), re.S | re.M)
il_rows = []; hata = []
for f in ["marmara","ege","akdeniz","ic_anadolu","bati_orta_karadeniz","dogu_karadeniz","dogu_anadolu","guneydogu"]:
    for b in bloklar(d / f"{f}.md"):
        r = list(csv.reader(io.StringIO(b)))
        h = r[0]
        for row in r[1:]:
            if not row: continue
            if len(row) != len(h): hata.append((f, row[:3])); continue
            x = dict(zip(h, row)); x["bolge_notu"] = f; il_rows.append(x)
H = ["plaka","il","urun","donem_tipi","ekim_baslangic","ekim_bitis","hasat_baslangic","hasat_bitis","ilce_veya_kosul","kaynak_url","kaynak_kurum","alinti","erisim_tarihi","kaynak_turu","dogrulama","bolge_notu"]
with open(out/"ekim_takvimi_il_satirlari.csv","w",newline="",encoding="utf-8") as fh:
    w = csv.DictWriter(fh, H, extrasaction="ignore"); w.writeheader(); w.writerows(il_rows)
ul = bloklar(d/"ulusal.md")
for i, b in enumerate(ul[1:], 1):
    (out/f"ekim_takvimi_ulusal_{i}.csv").write_text(b, encoding="utf-8")
print("il satiri", len(il_rows), "hatali", len(hata), hata[:5])
print("dogrulama", collections.Counter(x["dogrulama"] for x in il_rows))
print("kaynak_turu", collections.Counter(x["kaynak_turu"] for x in il_rows))
pl = collections.defaultdict(set)
for x in il_rows:
    if x["dogrulama"]=="belgeden_dogrulandi" and (x["ekim_baslangic"] or x["hasat_baslangic"]) and "bulunamad" not in (x["ekim_baslangic"]+x["hasat_baslangic"]).lower():
        pl[x["plaka"]].add(x["urun"])
print("dogrulanmis tarihli il sayisi", len([p for p in pl if p not in ("","0")]))
for i,b in enumerate(ul): print("ulusal blok",i,len(b.splitlines())-1,"satir", b.splitlines()[0][:80])
