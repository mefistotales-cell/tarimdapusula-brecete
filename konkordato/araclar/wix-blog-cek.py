#!/usr/bin/env python3
"""Wix blogundaki yazıları canlı sayfalarından çekip sade HTML'e çevirir (tek seferlik taşıma).
Kullanım: python3 wix-blog-cek.py <cikti.json>
Kaynak: https://mefistotales.wixsite.com/konkordato (blog-feed.xml'deki yazılar)."""
import sys, re, json, subprocess, html, urllib.parse
from html.parser import HTMLParser

KOK = "https://mefistotales.wixsite.com/konkordato"
def al(u):
    return subprocess.run(["curl", "-s", "-L", "--max-time", "40", "-A", "Mozilla/5.0", u], capture_output=True, text=True).stdout

class Govde(HTMLParser):
    BLOK = {"h2", "h3", "h4", "p", "li", "blockquote"}
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.icinde = False; self.derinlik = 0; self.cikti = []; self.blok = None; self.metin = []; self.liste = []
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if not self.icinde:
            if a.get("data-id") == "content-viewer": self.icinde = True; self.derinlik = 1
            return
        if tag == "div": self.derinlik += 1
        if tag in ("ul", "ol"): self.liste.append(tag); self.cikti.append("<%s>" % tag)
        elif tag in self.BLOK and self.blok is None: self.blok = tag; self.metin = []
        elif tag == "a" and self.blok and a.get("href"): self.metin.append('<a href="%s">' % html.escape(a["href"], quote=True))
        elif tag in ("strong", "b") and self.blok: self.metin.append("<b>")
        elif tag == "br" and self.blok: self.metin.append("<br>")
    def handle_endtag(self, tag):
        if not self.icinde: return
        if tag == "div":
            self.derinlik -= 1
            if self.derinlik == 0: self.icinde = False
        if tag in ("ul", "ol") and self.liste: self.liste.pop(); self.cikti.append("</%s>" % tag)
        elif tag == self.blok:
            t = "".join(self.metin).strip()
            t = re.sub(r"\s+", " ", t).replace("<b></b>", "")
            if t and t != "<br>": self.cikti.append("<%s>%s</%s>" % (tag, t, tag))
            self.blok = None
        elif tag == "a" and self.blok: self.metin.append("</a>")
        elif tag in ("strong", "b") and self.blok: self.metin.append("</b>")
    def handle_data(self, d):
        if self.icinde and self.blok: self.metin.append(html.escape(d, quote=False))

besleme = al(KOK + "/blog-feed.xml")
linkler = re.findall(r"<link>(https://mefistotales\.wixsite\.com/konkordato/g-nderi/[^<]+)</link>", besleme)
yazilar = []
for u in linkler:
    s = al(u)
    p = Govde(); p.feed(s)
    ld = [json.loads(x) for x in re.findall(r'<script type="application/ld\+json">(\{.*?\})</script>', s, re.S) if '"BlogPosting"' in x]
    b = ld[0] if ld else {}
    slug = urllib.parse.unquote(u.rsplit("/", 1)[1])
    aciklama = re.search(r'<meta name="description" content="([^"]*)"', s)
    yazilar.append({
        "wixSlug": slug, "wixUrl": u,
        "baslik": html.unescape(b.get("headline") or re.search(r"<h1[^>]*>(.*?)</h1>", s, re.S).group(1)),
        "tarih": (b.get("datePublished") or "")[:10],
        "aciklama": html.unescape(aciklama.group(1)) if aciklama else "",
        "html": "\n".join(p.cikti)
    })
    print(len(p.cikti), "blok", slug[:60], file=sys.stderr)
json.dump(yazilar, open(sys.argv[1], "w"), ensure_ascii=False, indent=1)
