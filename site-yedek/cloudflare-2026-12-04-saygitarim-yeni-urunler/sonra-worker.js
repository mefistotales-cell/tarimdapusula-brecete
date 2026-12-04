// kaynak/derleme/yollar.js
var YOLLAR = ["/404.html", "/buket/dam-ustu.html", "/buket/goc-yolu.html", "/buket/harman-sonu.html", "/buket/karatas-aksami.html", "/buket/kirac-tarla.html", "/buket/kozan-narligi.html", "/buket/nar-dali.html", "/buket/narenc.html", "/buket/pamuk-harmani.html", "/buket/pozanti-demeti.html", "/buket/sahmeran.html", "/buket/seyhan-yakasi.html", "/buket/tarsus-pamuk-demeti.html", "/buket/toros-etegi.html", "/buket/yanikkisla-makisi.html", "/css/site.css", "/d2025f16bdcdd6f289625997472b0b55.txt", "/davetiye/bag-takimi-davetiyesi.html", "/davetiye/harman-sonu-davetiyesi.html", "/davetiye/kozan-narligi-davetiyesi.html", "/davetiye/nar-takimi-davetiyesi.html", "/davetiye/narenc-davetiyesi.html", "/davetiye/pamuk-harmani-davetiyesi.html", "/davetiye/sahmeran-davetiyesi.html", "/davetiye/yanikkisla-makisi-davetiyesi.html", "/davetiyeler.html", "/dekor/anavarza-tepsisi.html", "/dekor/bag-bozumu.html", "/dekor/berdan-seridi.html", "/dekor/cardak.html", "/dekor/gozne-masa-ortasi.html", "/dekor/gulek-celengi.html", "/dekor/gumuskol-kapi-halkasi.html", "/dekor/harman-mumu.html", "/dekor/harnup-halkasi.html", "/dekor/hurma-kandili.html", "/dekor/imamoglu-sepeti.html", "/dekor/kirkkasik-duvar-panosu.html", "/dekor/kleopatra-kubbesi.html", "/dekor/kulp-demeti.html", "/dekor/misis-askisi.html", "/dekor/nar-dugumu.html", "/dekor/narlik-mumu.html", "/dekor/portakal-cicegi-mumu.html", "/dekor/salca-vakti.html", "/dekor/sandik-kesesi.html", "/dekor/sedir-feneri.html", "/dekor/seramik-vazo-takimi.html", "/dekor/tarsus-kapisi.html", "/dekor/toros-rafi.html", "/dekor/turunc-avlusu.html", "/dekor/turunc-kandili.html", "/dekor/yayla-ocagi.html", "/dekor/yuregir-sofrasi.html", "/dekorasyon.html", "/demet/akkoza.html", "/demet/ata-tohumu.html", "/demet/karatas-kumu.html", "/favicon.svg", "/gelin-buketleri.html", "/gelin/bag-takimi.html", "/gelin/gelin-takimi.html", "/gelin/hasir-sac-taci.html", "/gelin/kutlu-takimi.html", "/gelin/mini-nedime-buketleri.html", "/gelin/namrun-gelini.html", "/gelin/nar-takimi.html", "/gelin/ova-gelini.html", "/gelin/turunc-gelini.html", "/googleb5dda50f119fbc0d.html", "/img/akkoza.webp", "/img/anavarza-tepsisi.webp", "/img/ata-tohumu.webp", "/img/atolye-aksam-540.webp", "/img/atolye-aksam.webp", "/img/atolye-baglama-540.webp", "/img/atolye-baglama.webp", "/img/atolye-celenk-540.webp", "/img/atolye-celenk.webp", "/img/atolye-damga-540.webp", "/img/atolye-damga.webp", "/img/atolye-kiris-540.webp", "/img/atolye-kiris.webp", "/img/atolye-mza.webp", "/img/atolye-raf-540.webp", "/img/atolye-raf.webp", "/img/atolye-sepet-540.webp", "/img/atolye-sepet.webp", "/img/atolye-tezgah-540.webp", "/img/atolye-tezgah.webp", "/img/atolye.jpg", "/img/atolye.webp", "/img/bag-bozumu.webp", "/img/bag-takimi-davetiyesi.webp", "/img/bag-takimi.webp", "/img/berdan-seridi.webp", "/img/besik-kozasi.webp", "/img/cardak.webp", "/img/dam-ustu.webp", "/img/defne-ayraci.webp", "/img/gelin-takimi.webp", "/img/goc-yolu.webp", "/img/gozne-masa-ortasi.webp", "/img/gulek-celengi.webp", "/img/gumuskol-kapi-halkasi.webp", "/img/harman-mumu.webp", "/img/harman-sonu-davetiyesi.webp", "/img/harman-sonu.webp", "/img/harnup-halkasi.webp", "/img/hasir-sac-taci.webp", "/img/hurma-kandili.webp", "/img/imamoglu-sepeti.webp", "/img/isaret.svg", "/img/karatas-aksami.webp", "/img/karatas-kumu.webp", "/img/kirac-tarla.webp", "/img/kirkkasik-duvar-panosu.webp", "/img/kleopatra-kubbesi.webp", "/img/kozan-narligi-davetiyesi.webp", "/img/kozan-narligi.webp", "/img/kulp-demeti.webp", "/img/kutlu-takimi.webp", "/img/mini-nedime-buketleri.webp", "/img/misis-askisi.webp", "/img/namrun-gelini.webp", "/img/nar-dali.webp", "/img/nar-dugumu.webp", "/img/nar-takimi-davetiyesi.webp", "/img/nar-takimi.webp", "/img/narenc-davetiyesi.webp", "/img/narenc.webp", "/img/narlik-mumu.webp", "/img/ova-gelini.webp", "/img/pamuk-harmani-davetiyesi.webp", "/img/pamuk-harmani.webp", "/img/portakal-cicegi-mumu.webp", "/img/portakal-kozasi.webp", "/img/pozanti-demeti.webp", "/img/sahmeran-davetiyesi.webp", "/img/sahmeran.webp", "/img/salca-vakti.webp", "/img/sandik-kesesi.webp", "/img/sedir-feneri.webp", "/img/seramik-vazo-takimi.webp", "/img/seyhan-yakasi.webp", "/img/tarsus-kapisi.webp", "/img/tarsus-okaliptusu.webp", "/img/tarsus-pamuk-demeti.webp", "/img/tavsan-kuyrugu-isimlikleri.webp", "/img/tekir-lavantasi.webp", "/img/toros-etegi.webp", "/img/toros-rafi.webp", "/img/turunc-avlusu.webp", "/img/turunc-gelini.webp", "/img/turunc-kandili.webp", "/img/yanikkisla-makisi-davetiyesi.webp", "/img/yanikkisla-makisi.webp", "/img/yayla-ocagi.webp", "/img/yuregir-sofrasi.webp", "/index.html", "/js/site.js", "/llms.txt", "/robots.txt", "/sitemap.xml"];

// kaynak/ayarlar.json
var ayarlar_default = {
  _not: "Fiyatlar yaz\u0131lm\u0131yor. Sipari\u015F formu e-postas\u0131 'eposta' alan\u0131na girilmeden form \xE7al\u0131\u015Fmaz (WhatsApp ve telefon \xE7al\u0131\u015F\u0131r).",
  urunler: [
    {
      kod: "sahmeran",
      ad: "\u015Eahmeran",
      kisa: "K\u0131vr\u0131k asma dal\u0131, Okalipt\xFCs, Sar\u0131 \xF6lmez \xE7i\xE7e\u011Fi, Ba\u015Fak, Defne yapra\u011F\u0131",
      hikaye: "Tarsus'ta herkesin bildi\u011Fi bir efsane vard\u0131r. Anlat\u0131lana g\xF6re Cem\u015Fab ad\u0131nda yoksul bir oduncu, arkada\u015Flar\u0131yla birlikte bal dolu bir kuyu bulur. Arkada\u015Flar\u0131 bal\u0131 al\u0131p onu kuyuda b\u0131rak\u0131r. Cem\u015Fab kuyunun dibinde \u0131\u015F\u0131k s\u0131zan bir delik g\xF6r\xFCr, deli\u011Fi a\xE7\u0131nca e\u015Fi benzeri olmayan bir bah\xE7eye \xE7\u0131kar. Orada y\u0131lanlar\u0131n \u015Fah\u0131, belden yukar\u0131s\u0131 kad\u0131n, a\u015Fa\u011F\u0131s\u0131 y\u0131lan olan \u015Eahmeran'la kar\u015F\u0131la\u015F\u0131r. Efsaneye g\xF6re \u015Eahmeran sonunda bulunur ve Tarsus'taki eski hamamda \xF6ld\xFCr\xFCl\xFCr. Hamam bug\xFCn de \u015Eahmeran Hamam\u0131 diye an\u0131l\u0131r; duvarlar\u0131ndaki k\u0131rm\u0131z\u0131ms\u0131 rengin onun kan\u0131ndan kald\u0131\u011F\u0131na inan\u0131l\u0131r. \u015Eahmeran buketi o yeralt\u0131 bah\xE7esini anlat\u0131r. K\u0131vr\u0131k asma dallar\u0131 S \xE7izerek y\u0131lan gibi uzan\u0131r, \xFCst\xFCne okalipt\xFCs yapraklar\u0131 pul pul dizilir. Sar\u0131 \xF6lmez \xE7i\xE7ekleri bal kuyusunun rengini, ba\u015Faklar tac\u0131, defne yapraklar\u0131 bah\xE7enin ye\u015Filini ta\u015F\u0131r. Vazoya de\u011Fil, uzun bir masaya ya da konsola yat\u0131r\u0131larak konur.",
      secenekler: [
        {
          ad: "Yatay buket",
          fiyat: null
        }
      ]
    },
    {
      kod: "goc-yolu",
      ad: "G\xF6\xE7 Yolu",
      kisa: "Sedir dal\u0131, Ard\u0131\xE7 dal\u0131, Okalipt\xFCs, Keten",
      hikaye: "\xC7ukurova'da yaz erken gelir. S\u0131cak bast\u0131r\u0131nca bir\xE7ok aile y\xFCk\xFCn\xFC toplar, hayvan\u0131n\u0131 \xF6n\xFCne kat\u0131p Toroslar'a, yaylaya \xE7\u0131kar. Yol ovan\u0131n okalipt\xFCsleri aras\u0131ndan ba\u015Flar. Havada sedir ve ard\u0131\xE7 kokusu duyulunca yayla art\u0131k yak\u0131nd\u0131r. G\xF6\xE7 Yolu bu yolun iki ucunu ayn\u0131 demete ba\u011Flar. Okalipt\xFCs\xFCn g\xFCm\xFC\u015Fi yapraklar\u0131 ovadan, sedirle ard\u0131\xE7 da\u011Fdan gelir, keten kaps\xFClleri de aralar\u0131na serpilir. Dallar kuruduk\xE7a ye\u015Fil biraz koyula\u015F\u0131r, ard\u0131c\u0131n mavimsi taneleri yerinde kal\u0131r. Sade bir vazoda, kitapl\u0131\u011F\u0131n ya da kap\u0131 yan\u0131ndaki konsolun \xFCst\xFCnde iyi durur. Yayladan yeni d\xF6nm\xFC\u015F birine, da\u011F\u0131 \xF6zleyen birine verilebilir.",
      secenekler: [
        {
          ad: "Tek buket",
          fiyat: null
        }
      ]
    },
    {
      kod: "seyhan-yakasi",
      ad: "Seyhan Yakas\u0131",
      kisa: "Seyhan k\u0131y\u0131s\u0131ndan kam\u0131\u015F p\xFCsk\xFCl\xFC",
      hikaye: "Seyhan'\u0131n k\u0131y\u0131s\u0131nda kam\u0131\u015F kendi h\xE2linde b\xFCy\xFCr. Yaz\u0131n ye\u015Fildir, g\xFCz gelince p\xFCsk\xFClleri g\xFCm\xFC\u015Fle kahve aras\u0131 bir renge d\xF6ner, en hafif r\xFCzg\xE2rda hepsi ayn\u0131 yana yatar. Seyhan Yakas\u0131 yaln\u0131zca bu p\xFCsk\xFCllerden ba\u011Flan\u0131r. \xC7i\xE7ek, boya ya da parlat\u0131c\u0131 eklenmez, p\xFCsk\xFCller k\u0131y\u0131dan geldikleri renkte kal\u0131r. Boylu bir cam vazoya kondu\u011Funda pencereden gelen \u0131\u015F\u0131\u011F\u0131 tutar, odan\u0131n bir k\xF6\u015Fesini yumu\u015Fat\u0131r. Kalabal\u0131k sevmeyen salonlara, sade bir giri\u015F hol\xFCne, ak\u015Fam\xFCst\xFC nehir kenar\u0131nda y\xFCr\xFCmeyi sevenlere.",
      secenekler: [
        {
          ad: "Tek buket",
          fiyat: null
        }
      ]
    },
    {
      kod: "harman-sonu",
      ad: "Harman Sonu",
      kisa: "Koyu ba\u015Fak, S\xFCp\xFCrge dar\u0131s\u0131, Kuru deve dikeni",
      hikaye: "Harman bitince tarla birden bo\u015Fal\u0131r. Bi\xE7ilmi\u015F an\u0131z\u0131n aras\u0131nda ayakta kalan pek bir \u015Fey yoktur, yaln\u0131zca deve dikeni inad\u0131na dimdik durur. Tarla kenar\u0131nda s\xFCp\xFCrge dar\u0131s\u0131n\u0131n p\xFCsk\xFClleri k\u0131z\u0131la d\xF6ner. Harman Sonu o g\xFCnlerin rengini ta\u015F\u0131r. K\u0131l\xE7\u0131klar\u0131 koyu ba\u015Faklar, s\xFCp\xFCrge dar\u0131s\u0131n\u0131n k\u0131z\u0131l kahve taneleri ve dikenin gri toplar\u0131 bir arada ba\u011Flan\u0131r. G\xF6steri\u015Fli bir buket de\u011Fil bu. A\u011F\u0131r, toprak renkli, sa\u011Flam bir demet. Ah\u015Fap bir rafa, ta\u015F bir duvar\u0131n dibine ya da \xE7al\u0131\u015Fma odas\u0131na yak\u0131\u015F\u0131r. Tarlay\u0131 bilenlere, sade bir k\xF6\u015Fe isteyenlere.",
      secenekler: [
        {
          ad: "Tek buket",
          fiyat: null
        }
      ]
    },
    {
      kod: "narenc",
      ad: "Naren\xE7",
      kisa: "Kurutulmu\u015F turun\xE7 dilimi, Kurutulmu\u015F portakal dilimi, Kurutulmu\u015F mandalina dilimi, Defne dal\u0131",
      hikaye: "\xC7ukurova'da k\u0131\u015F narenciyeyle gelir. Bah\xE7elerde turun\xE7, portakal ve mandalina a\u015Fa\u011F\u0131 yukar\u0131 ayn\u0131 aylarda sarar\u0131r, pazar tezg\xE2hlar\u0131 turuncuya keser. Naren\xE7 bu \xFC\xE7 meyveyi ince dilimler h\xE2linde kurutup defne dallar\u0131yla bir araya getirir. Dilimler \u0131\u015F\u0131\u011Fa tutulunca kehribar gibi g\xF6r\xFCn\xFCr, defne de koyu zeytin ye\u015Filini korur. \xDC\xE7 meyvenin turuncusu birbirinden biraz farkl\u0131d\u0131r, demete rengini veren de bu fark. Mutfak raf\u0131na, k\u0131\u015F sofras\u0131na ya da y\u0131lba\u015F\u0131nda kap\u0131ya. Ad\u0131, turunca eskiden verilen naren\xE7 ad\u0131ndan gelir.",
      secenekler: [
        {
          ad: "Tek buket",
          fiyat: null
        }
      ]
    },
    {
      kod: "toros-etegi",
      ad: "Toros Ete\u011Fi",
      kisa: "Toros ke\xE7iboynuzu, \xC7am kozala\u011F\u0131",
      hikaye: "Toroslar'\u0131n denize bakan eteklerinde ke\xE7iboynuzu a\u011Fa\xE7lar\u0131 k\u0131z\u0131l\xE7amlarla yan yana b\xFCy\xFCr. Yaz biterken ke\xE7iboynuzunun kabuklar\u0131 karar\u0131r, \xE7amlar\u0131n alt\u0131 da a\xE7\u0131lm\u0131\u015F kozalaklarla dolar. Toros Ete\u011Fi bu ikisinden ba\u011Flan\u0131r. Koyu kahve, k\u0131vr\u0131k ke\xE7iboynuzu kabuklar\u0131 dik toplan\u0131r, dibine kozalaklar yerle\u015Fir. Kabuklar\u0131n her biri ayr\u0131 k\u0131vr\u0131l\u0131r, bu y\xFCzden iki demet birbirine benzemez. \u015E\xF6mine yan\u0131na, \xE7al\u0131\u015Fma masas\u0131na ya da k\u0131\u015F\u0131n kap\u0131 \xF6n\xFCne. Da\u011Fdan inen bir \u015Feyin eve girmesini isteyenlere.",
      secenekler: [
        {
          ad: "Tek buket",
          fiyat: null
        }
      ]
    },
    {
      kod: "kozan-narligi",
      ad: "Kozan Narl\u0131\u011F\u0131",
      kisa: "Kurutulmu\u015F nar, Defne dal\u0131, K\u0131z\u0131l s\xFCp\xFCrge dar\u0131s\u0131",
      hikaye: "Kozan'\u0131n k\xF6ylerinde nar hasad\u0131 eyl\xFClde ba\u015Flar, kas\u0131m\u0131n sonuna kadar s\xFCrer. Dalda unutulan birka\xE7 nar k\u0131\u015Fa kal\u0131r, kabu\u011Fu sertle\u015Fip koyula\u015F\u0131r. Kozan Narl\u0131\u011F\u0131 bu k\u0131\u015F narlar\u0131n\u0131 buketin g\xF6be\u011Fine koyar. \xC7evresini koyu ye\u015Fil defne sarar, \xFCstte k\u0131z\u0131l s\xFCp\xFCrge dar\u0131s\u0131 y\xFCkselir. K\u0131rm\u0131z\u0131, ye\u015Fil ve pas rengi \xFCst \xFCste biner; buketin a\u011F\u0131rl\u0131\u011F\u0131 a\u015Fa\u011F\u0131da, hafifli\u011Fi yukar\u0131dad\u0131r. Koyu toprak bir vazoda, ah\u015Fap bir sehpada ya da yemek masas\u0131n\u0131n ucunda iyi durur. G\xFCz\xFC sevenlere, yeni ev a\xE7anlara.",
      secenekler: [
        {
          ad: "Tek buket",
          fiyat: null
        }
      ]
    },
    {
      kod: "karatas-aksami",
      ad: "Karata\u015F Ak\u015Fam\u0131",
      kisa: "Okalipt\xFCs, Lagurus, Kam\u0131\u015F p\xFCsk\xFCl\xFC, Kurutulmu\u015F portakal dilimi",
      hikaye: "Karata\u015F'ta deniz ovan\u0131n bitti\u011Fi yerde ba\u015Flar. Kumsal\u0131n gerisinde lagurus, yani tav\u015Fan kuyru\u011Fu otu biter; k\u0131y\u0131ya inen yollar okalipt\xFCslerin aras\u0131ndan ge\xE7er. Karata\u015F Ak\u015Fam\u0131 a\xE7\u0131k renkli bir buket. Okalipt\xFCs\xFCn gri ye\u015Fili zemini kurar, lagurusun yumu\u015Fak ba\u015Flar\u0131 ve kam\u0131\u015F p\xFCsk\xFClleri yukar\u0131 do\u011Fru a\xE7\u0131l\u0131r. Birka\xE7 kurutulmu\u015F portakal dilimi ak\u015Fam g\xFCne\u015Finin turuncusunu buketin i\xE7ine ta\u015F\u0131r. A\xE7\u0131k mavi ya da beyaz bir vazoda, ayd\u0131nl\u0131k bir pencere \xF6n\xFCnde durmay\u0131 sever. Denizi \xF6zleyenlere, ferah bir oda isteyenlere.",
      secenekler: [
        {
          ad: "Tek buket",
          fiyat: null
        }
      ]
    },
    {
      kod: "pamuk-harmani",
      ad: "Pamuk Harman\u0131",
      kisa: "Pamuk kozas\u0131, Koyu ba\u015Fak, Keten",
      hikaye: "\xC7ukurova'n\u0131n tarlas\u0131 y\u0131lda iki kez dolar. Haziranda bu\u011Fday bi\xE7ilir, g\xFCz gelince pamuk a\xE7ar. Adana 2025'te 46 bin tonu a\u015Fk\u0131n k\xFCtl\xFC pamuk \xFCretti. Pamuk Harman\u0131 bu iki mevsimi kraft k\xE2\u011F\u0131da sarar. Beyaz kozalar \xF6ne d\xFC\u015Fer, koyu ba\u015Faklar arkada \xE7izgi \xE7izer, keten kaps\xFClleri araya \u0131\u015F\u0131k serper. Ak ile koyu kahve yan yana durunca buket sade ama g\xFC\xE7l\xFC g\xF6r\xFCn\xFCr. Elden ele verilen bir buket. Tarlay\u0131 bilenlere, ovadan uzakta ya\u015Fayanlara, bir te\u015Fekk\xFCr i\xE7in.",
      secenekler: [
        {
          ad: "Kraft sar\u0131l\u0131 tek buket",
          fiyat: null
        }
      ]
    },
    {
      kod: "kirac-tarla",
      ad: "K\u0131ra\xE7 Tarla",
      kisa: "Susam kaps\xFCl\xFC, Kuru deve dikeni, Lavanta",
      hikaye: "Kadirli ve \xE7evresinde susam \xE7o\u011Fu zaman bu\u011Fdaydan sonra ikinci \xFCr\xFCn olarak, makinenin giremedi\u011Fi engebeli k\u0131ra\xE7 tarlalara ekilir ve elle toplan\u0131r. Ayn\u0131 tarlalar\u0131n kenar\u0131nda deve dikeni kendi ba\u015F\u0131na yeti\u015Fir. K\u0131ra\xE7 Tarla bu kurak kenar\u0131n renklerini bir araya getirir. Susam\u0131n a\xE7\u0131k kahve kaps\xFClleri yukar\u0131da y\u0131ld\u0131z gibi durur, deve dikeninin gri mavi toplar\u0131 ortada toplan\u0131r, lavanta ise ince mor \xE7izgiler \xE7eker. Cam bir \u015Fi\u015Fede, ta\u015F bir pencere kenar\u0131nda ya da \xE7al\u0131\u015Fma masas\u0131nda. Az \u015Feyle g\xFCzel duran k\xF6\u015Feleri sevenlere.",
      secenekler: [
        {
          ad: "Tek buket",
          fiyat: null
        }
      ]
    },
    {
      kod: "dam-ustu",
      ad: "Dam \xDCst\xFC",
      kisa: "Kurutulmu\u015F k\u0131rm\u0131z\u0131 biber, M\u0131s\u0131r kavuzu, S\xFCp\xFCrge dar\u0131s\u0131",
      hikaye: "A\u011Fustostan ekim sonuna kadar \xC7ukurova'da biber k\u0131zar\u0131r. K\xF6ylerde biberler ipe dizilip damlarda, balkon demirlerinde kurutulur; m\u0131s\u0131r kavuzlar\u0131 da yanlar\u0131nda g\xFCne\u015Fe serilir. Dam \xDCst\xFC bu kurutma g\xFCnlerinden bir buket. Bir yanda parlak k\u0131rm\u0131z\u0131 biberler, \xF6b\xFCr yanda yelpaze gibi a\xE7\u0131lan m\u0131s\u0131r kavuzlar\u0131, ortadan y\xFCkselen s\xFCp\xFCrge dar\u0131s\u0131. Biberler s\xFCs i\xE7indir, yemekte kullan\u0131lmaz. Galvaniz bir s\xFCrahide, mutfak tezg\xE2h\u0131nda ya da balkonda. K\xF6y evini, g\xFCz tela\u015F\u0131n\u0131 \xF6zleyenlere.",
      secenekler: [
        {
          ad: "Tek buket",
          fiyat: null
        }
      ]
    },
    {
      kod: "yanikkisla-makisi",
      ad: "Yan\u0131kk\u0131\u015Fla Makisi",
      kisa: "Murt, Defne, Ke\xE7iboynuzu",
      hikaye: "Tarsus'un Yan\u0131kk\u0131\u015Fla y\xF6resinde murt kendili\u011Finden yeti\u015Fir. Be\u015F y\xFCz metrenin alt\u0131ndaki maki ku\u015Fa\u011F\u0131nda yan\u0131nda defne ve ke\xE7iboynuzu da olur; g\xFCz\xFCn murt dallar\u0131 siyaha \xE7alan taneler verir. Yan\u0131kk\u0131\u015Fla Makisi bu \xFC\xE7 bitkiyi koyu bir demette toplar. Murt s\u0131k ve ince, defne geni\u015F ve parlak, ke\xE7iboynuzu ise vazonun a\u011Fz\u0131ndan a\u015Fa\u011F\u0131 sarkar. Tek renkli g\xF6r\xFCnen ama yak\u0131ndan bak\u0131nca katman katman a\xE7\u0131lan bir buket. S\u0131rlanmam\u0131\u015F toprak bir k\xFCpte, koyu ah\u015Fap bir konsolda. Dinginlik isteyen odalara, da\u011F yollar\u0131n\u0131 bilenlere.",
      secenekler: [
        {
          ad: "Tek buket",
          fiyat: null
        }
      ]
    },
    {
      kod: "nar-dali",
      ad: "Nar Dal\u0131",
      kisa: "Nar dal\u0131, Kuru nar yapra\u011F\u0131, Kurutulmu\u015F k\xFC\xE7\xFCk nar, Nar \xE7i\xE7e\u011Fi kurusu",
      hikaye: "Nar a\u011Fac\u0131 g\xFCz\xFCn en g\xFCzel h\xE2lindedir. Meyve toplan\u0131rken yapraklar ye\u015Filden sar\u0131ya, sar\u0131dan alt\u0131na d\xF6ner. Dalda kalan k\xFC\xE7\xFCk narlar g\xFCne\u015Fte kurur, kabuklar\u0131 koyu k\u0131rm\u0131z\u0131ya \xE7alar. Nar Dal\u0131 bu a\u011Fa\xE7tan ba\u015Fka hi\xE7bir \u015Fey ta\u015F\u0131maz. Uzun dallar havadar bir bi\xE7imde a\xE7\u0131l\u0131r, alt\u0131n yapraklar\u0131n aras\u0131nda k\xFC\xE7\xFCk narlar ve nar \xE7i\xE7e\u011Fi kurular\u0131 k\u0131rm\u0131z\u0131 noktalar gibi durur. Nar\u0131 meyvesiyle de\u011Fil, dal\u0131 ve yapra\u011F\u0131yla anlatan bir buket. A\xE7\u0131k renkli bir s\xFCrahide, ta\u015F bir rafta, g\xFCne\u015F alan bir k\xF6\u015Fede. Nar\u0131 sevenlere, g\xFCz\xFC eve almak isteyenlere.",
      secenekler: [
        {
          ad: "Tek buket",
          fiyat: null
        }
      ]
    },
    {
      kod: "ata-tohumu",
      ad: "Ata Tohumu",
      kisa: "Karak\u0131l\xE7\u0131k ba\u015Fa\u011F\u0131",
      hikaye: "Karak\u0131l\xE7\u0131k, Anadolu'nun yerel bu\u011Fdaylar\u0131ndan biridir; k\u0131l\xE7\u0131klar\u0131 koyu, neredeyse siyaht\u0131r. Bu t\xFCr yerel bu\u011Fdaylar \xE7ift\xE7inin kendi ay\u0131rd\u0131\u011F\u0131 tohumla, y\u0131ldan y\u0131la ekilerek bug\xFCne gelmi\u015Ftir; ata tohumu denmesi bundand\u0131r. Demet yaln\u0131zca karak\u0131l\xE7\u0131k ba\u015Fa\u011F\u0131ndan ba\u011Flan\u0131r. Vazoda tek ba\u015F\u0131na durur ya da kendi buketinize kat\u0131l\u0131r.",
      secenekler: [
        {
          ad: "Tek demet",
          fiyat: null
        }
      ]
    },
    {
      kod: "akkoza",
      ad: "Akkoza",
      kisa: "Pamuk dal\u0131",
      hikaye: "Pamuk, \xC7ukurova'n\u0131n en bilinen \xFCr\xFCnlerinden biridir; Adana 2025'te de on binlerce ton k\xFCtl\xFC pamuk \xFCretti. Eyl\xFClde kozalar \xE7atlar, tarlalar beyaza keser. Bu demette kozas\u0131 a\xE7\u0131lm\u0131\u015F pamuk dallar\u0131 var. Cam bir \u015Fi\u015Fede tek ba\u015F\u0131na yeter, ba\u015Fka bir buketin i\xE7inde de beyaz bir nokta olur.",
      secenekler: [
        {
          ad: "5 dal",
          fiyat: null
        },
        {
          ad: "10 dal",
          fiyat: null
        }
      ]
    },
    {
      kod: "karatas-kumu",
      ad: "Karata\u015F Kumu",
      kisa: "Lagurus (tav\u015Fan kuyru\u011Fu)",
      hikaye: "Halk aras\u0131nda tav\u015Fan kuyru\u011Fu denir. Lagurus, Akdeniz k\u0131y\u0131s\u0131n\u0131n kumlu topraklar\u0131nda kendili\u011Finden biter; demet ad\u0131n\u0131 Adana'n\u0131n deniz k\u0131y\u0131s\u0131ndaki Karata\u015F'tan al\u0131r. Krem rengi ba\u015Faklar\u0131 dokununca kadife gibidir. K\xFC\xE7\xFCk bir fincanda ya da \u015Fi\u015Fede tek ba\u015F\u0131na yeter.",
      secenekler: [
        {
          ad: "1 demet",
          fiyat: null
        },
        {
          ad: "3 demet",
          fiyat: null
        }
      ]
    },
    {
      kod: "tarsus-kapisi",
      ad: "Tarsus Kap\u0131s\u0131",
      kisa: "Koyu ba\u015Fak, Okalipt\xFCs, Ard\u0131\xE7 dal\u0131, \xC7ubuk halka",
      hikaye: "Tarsus'ta bir kap\u0131n\u0131n ad\u0131 \u015Fehrin kendisi kadar bilinir: Kleopatra Kap\u0131s\u0131. Bu \xE7elenk daha k\xFC\xE7\xFCk bir kap\u0131 i\xE7in, sizin kap\u0131n\u0131z i\xE7in ba\u011Flan\u0131r. Koyu ba\u015Fak, okalipt\xFCs ve kozalakl\u0131 ard\u0131\xE7 dallar\u0131 bir \xE7ubuk halkaya sar\u0131l\u0131r; gelen misafiri ilk o kar\u015F\u0131lar.",
      secenekler: [
        {
          ad: "Kap\u0131 \xE7elengi",
          fiyat: null
        }
      ]
    },
    {
      kod: "yuregir-sofrasi",
      ad: "Y\xFCre\u011Fir Sofras\u0131",
      kisa: "Koyu ba\u015Fak, Kuru deve dikeni, Kurutulmu\u015F portakal dilimi, \xC7am kozala\u011F\u0131",
      hikaye: "Ova evlerinde sofra uzun kurulur, hasat zaman\u0131 bir masaya ka\xE7 ki\u015Fi oturaca\u011F\u0131 \xF6nceden belli olmaz. Bu masa ortas\u0131 ba\u015Fa\u011F\u0131, tarla kenar\u0131ndan toplanan deve dikenini, kozala\u011F\u0131 ve kurutulmu\u015F portakal dilimlerini masan\u0131n ortas\u0131na uzun, al\xE7ak bir s\u0131ra h\xE2linde serer. Al\xE7ak durur, kar\u015F\u0131dakinin y\xFCz\xFCn\xFC kapatmaz.",
      secenekler: [
        {
          ad: "Masa ortas\u0131",
          fiyat: null
        }
      ]
    },
    {
      kod: "cardak",
      ad: "\xC7ardak",
      kisa: "Kam\u0131\u015F p\xFCsk\xFCl\xFC, Keten, S\xFCp\xFCrge dar\u0131s\u0131, Kuru dal",
      hikaye: "\xC7ukurova'da yaz s\u0131ca\u011F\u0131 bast\u0131r\u0131nca k\xF6ylerde bah\xE7elere \xE7ardak kurulur, geceleri orada yat\u0131l\u0131r. \xC7ardak ask\u0131s\u0131nda kuru bir dala kam\u0131\u015F p\xFCsk\xFCl\xFC, keten ve s\xFCp\xFCrge dar\u0131s\u0131 demetleri as\u0131l\u0131r. Bo\u015F kalm\u0131\u015F bir duvara, yatak ba\u015F\u0131na ya da koridora uyar.",
      secenekler: [
        {
          ad: "Duvar ask\u0131s\u0131",
          fiyat: null
        }
      ]
    },
    {
      kod: "turunc-avlusu",
      ad: "Turun\xE7 Avlusu",
      kisa: "Kurutulmu\u015F turun\xE7 dilimi, Kurutulmu\u015F portakal dilimi, Kurutulmu\u015F mandalina dilimi, Defne yapra\u011F\u0131, J\xFCt ip",
      hikaye: "Tarsus'un eski ta\u015F evlerinde avluda bir turun\xE7 a\u011Fac\u0131 g\xF6rmek kimseyi \u015Fa\u015F\u0131rtmaz. Bu girland turun\xE7, portakal ve mandalina dilimlerini defne yapraklar\u0131yla birlikte j\xFCt ipe dizer. Raf\u0131n \xFCst\xFCne, pencerenin \xF6n\xFCne ya da y\u0131lba\u015F\u0131nda kap\u0131 pervaz\u0131na as\u0131l\u0131r.",
      secenekler: [
        {
          ad: "Narenciye girland\u0131",
          fiyat: null
        }
      ]
    },
    {
      kod: "toros-rafi",
      ad: "Toros Raf\u0131",
      kisa: "Toros ke\xE7iboynuzu, \xC7am kozala\u011F\u0131, Kuru sedir dal\u0131",
      hikaye: "Toros yama\xE7lar\u0131n\u0131n ke\xE7iboynuzu ve \xE7am kozala\u011F\u0131 bu kez bir rafa yay\u0131l\u0131r. Ke\xE7iboynuzlar\u0131n\u0131n bir k\u0131sm\u0131 j\xFCt iple demetlenir, kalan\u0131 kozalaklar ve sedir dallar\u0131yla raf\u0131n boyunca serilir. \u015E\xF6mine raf\u0131na, kitapl\u0131\u011Fa ya da al\xE7ak bir d\xFCzen isteyen her y\xFCzeye.",
      secenekler: [
        {
          ad: "Raf ve \u015F\xF6mine s\xFCs\xFC",
          fiyat: null
        }
      ]
    },
    {
      kod: "nar-dugumu",
      ad: "Nar D\xFC\u011F\xFCm\xFC",
      kisa: "Kurutulmu\u015F nar, Mersin (murt) dal\u0131, J\xFCt ip",
      hikaye: "Kozan'\u0131n Kuytucak k\xF6y\xFCnde nar eyl\xFCl ortas\u0131nda toplanmaya ba\u015Flar, hasat kas\u0131m sonuna kadar s\xFCrer. K\xF6yde narlar saplar\u0131ndan d\xFC\u011F\xFCmlenip top h\xE2line getirilir ve \xE7ardaklara as\u0131larak kurutulur. Bu ask\u0131 ayn\u0131 d\xFC\u011F\xFCm\xFC k\xFC\xE7\xFCk \xF6l\xE7ekte ba\u011Flar: \xFC\xE7 kuru nar j\xFCt iple bir araya gelir, d\xFC\u011F\xFCme birka\xE7 murt dal\u0131 eklenir. Mutfak kap\u0131s\u0131n\u0131n yan\u0131na, pencere kenar\u0131na ya da bir kiri\u015Fe as\u0131l\u0131r.",
      secenekler: [
        {
          ad: "Nar ask\u0131s\u0131",
          fiyat: null
        }
      ]
    },
    {
      kod: "salca-vakti",
      ad: "Sal\xE7a Vakti",
      kisa: "Kurutulmu\u015F k\u0131rm\u0131z\u0131 biber, M\u0131s\u0131r kavuzu, Pamuk ip",
      hikaye: "\xC7ukurova'da k\u0131rm\u0131z\u0131 biber a\u011Fustosta k\u0131zarmaya ba\u015Flar, toplama ekim sonuna kadar s\xFCrer. O aylarda evlerde sal\xE7a kaynar, biberin bir k\u0131sm\u0131 da ipe dizilip kurutulur. Bu dizide kuru biberler pamuk ipe dizilir, tepesine ovan\u0131n en \xE7ok ekilen \xFCr\xFCn\xFC m\u0131s\u0131r\u0131n kavuzlar\u0131 demetlenir. Mutfak duvar\u0131na ya da kiler kap\u0131s\u0131n\u0131n yan\u0131na as\u0131l\u0131r; s\xFCs i\xE7indir, yemekte kullan\u0131lmaz.",
      secenekler: [
        {
          ad: "Biber dizisi",
          fiyat: null
        }
      ]
    },
    {
      kod: "gulek-celengi",
      ad: "G\xFClek \xC7elengi",
      kisa: "Mersin (murt) dal\u0131, Lavanta, \xC7ubuk halka",
      hikaye: "G\xFClek Bo\u011Faz\u0131, Toroslar'dan Tarsus ovas\u0131na inen ge\xE7ittir. Ovayla da\u011F\u0131n bulu\u015Ftu\u011Fu bu ku\u015Fakta makilik ba\u015Flar; mersin, y\xF6redeki ad\u0131yla murt, Tarsus ve Yan\u0131kk\u0131\u015Fla \xE7evresinde kendili\u011Finden yeti\u015Fir. Bu \xE7elenkte murt dallar\u0131, \xC7ukurova ile Toroslar aras\u0131ndaki ge\xE7it arazilerinde yeti\u015Ftirilmeye ba\u015Flanan lavantayla bir \xE7ubuk halkaya sar\u0131l\u0131r. Kap\u0131ya, pencere kanad\u0131na ya da duvara as\u0131l\u0131r.",
      secenekler: [
        {
          ad: "Kap\u0131 \xE7elengi",
          fiyat: null
        }
      ]
    },
    {
      kod: "sandik-kesesi",
      ad: "Sand\u0131k Kesesi",
      kisa: "Keten kese, Kuru lavanta, Kuru kekik, Mersin (murt) dal\u0131, J\xFCt ip",
      hikaye: "Tarsus'ta lavanta, kekik ve ada\xE7ay\u0131 tarla bitkisi olarak da yeti\u015Ftirilir. Bu k\xFC\xE7\xFCk keten kese kuru lavanta ve kekikle doldurulur, a\u011Fz\u0131 j\xFCt iple ba\u011Flan\u0131r, d\xFC\u011F\xFCme bir lavanta sap\u0131yla k\xFC\xE7\xFCk bir murt dal\u0131 ili\u015Ftirilir. Dolap kulpuna as\u0131l\u0131r ya da \xE7ekmeceye, sand\u0131\u011Fa konur. Kokusu azal\u0131nca keseyi avucunuzda hafif\xE7e s\u0131kman\u0131z yeter.",
      secenekler: [
        {
          ad: "Dolap kesesi",
          fiyat: null
        }
      ]
    },
    {
      kod: "kulp-demeti",
      ad: "Kulp Demeti",
      kisa: "Susam sap\u0131, Lavanta, J\xFCt ip",
      hikaye: "\xC7ukurova'da susam \xE7o\u011Fu zaman bu\u011Fday hasad\u0131ndan sonra ikinci \xFCr\xFCn olarak, makinenin giremedi\u011Fi engebeli tarlalara ekilir ve elle toplan\u0131r. Kuruduk\xE7a kaps\xFClleri y\u0131ld\u0131z gibi a\xE7\u0131l\u0131r. Bu k\xFC\xE7\xFCk demet susam saplar\u0131n\u0131 birka\xE7 lavanta dal\u0131yla ba\u011Flar. Mutfak dolab\u0131n\u0131n kulpuna ya da kap\u0131 arkas\u0131ndaki bir ask\u0131ya ters as\u0131l\u0131r.",
      secenekler: [
        {
          ad: "Dolap ve kulp s\xFCs\xFC",
          fiyat: null
        }
      ]
    },
    {
      kod: "bag-bozumu",
      ad: "Ba\u011F Bozumu",
      kisa: "Asma \xE7ubu\u011Fu, Kuru asma yapra\u011F\u0131, Kuru \xFCz\xFCm salk\u0131m\u0131, J\xFCt ip",
      hikaye: "G\xFCz gelince ba\u011Flarda bozum yap\u0131l\u0131r, asman\u0131n yapraklar\u0131 \xF6nce sarar\u0131r, sonra k\u0131z\u0131la d\xF6ner. Ba\u011F Bozumu bu g\xFCnlerden bir \xE7elenk. Budamada kesilen asma \xE7ubuklar\u0131 elde burularak halka yap\u0131l\u0131r, bir yan\u0131na kurutulmu\u015F asma yapraklar\u0131 ve kuru \xFCz\xFCm salk\u0131mlar\u0131 eklenir. Asman\u0131n k\u0131vr\u0131k filizleri halkan\u0131n her yan\u0131ndan ta\u015Far, iki \xE7elenk hi\xE7bir zaman ayn\u0131 olmaz. Kap\u0131ya, duvara ya da \u015F\xF6mine \xFCst\xFCne as\u0131l\u0131r.",
      secenekler: [
        {
          ad: "Asma \xE7elengi",
          fiyat: null
        }
      ]
    },
    {
      kod: "turunc-kandili",
      ad: "Turun\xE7 Kandili",
      kisa: "Kurutulmu\u015F turun\xE7 kabu\u011Fu, Mum, Kurutulmu\u015F portakal dilimi, Ta\u015F tabak",
      hikaye: "Tarsus'un eski avlular\u0131nda turun\xE7 a\u011Fac\u0131 \xE7oktur. Meyvesi ek\u015Fidir, suyu salataya s\u0131k\u0131l\u0131r; kabu\u011Fu ise keskin kokar ve k\u0131\u015F\u0131n dalda turuncu turuncu durur. Turun\xE7 Kandili bu kabuklar\u0131 kullan\u0131r: ikiye b\xF6l\xFCn\xFCp kurutulan turun\xE7 yar\u0131mlar\u0131 mumla doldurulur, ta\u015F bir tabakta yan yana dizilir. Yand\u0131k\xE7a odaya turun\xE7 kabu\u011Funun buruk, temiz kokusu yay\u0131l\u0131r; ak\u015Fam sofras\u0131na k\xFC\xE7\xFCk, s\u0131cak \u0131\u015F\u0131klar d\xFC\u015Fer. Kabuk a\u011Fza kadar mum doludur, fitil kabu\u011Fun kenar\u0131na de\u011Fmez.",
      secenekler: [
        {
          ad: "Turun\xE7 kabu\u011Funda mum",
          fiyat: null
        }
      ]
    },
    {
      kod: "yayla-ocagi",
      ad: "Yayla Oca\u011F\u0131",
      kisa: "Balmumu s\xFCtun mum, Defne yapra\u011F\u0131, Ard\u0131\xE7 tanesi, Pamuklu k\xE2\u011F\u0131t ku\u015Fak",
      hikaye: "\xC7ukurova'n\u0131n ar\u0131c\u0131lar\u0131 yaz\u0131n kovanlar\u0131n\u0131 Toroslar'a, yaylaya ta\u015F\u0131r. Ar\u0131 orada keki\u011Fe ve da\u011F \xE7i\xE7eklerine konar. Yayla Oca\u011F\u0131 o yaz g\xF6\xE7\xFCn\xFC bir balmumu mumda toplar: bal renkli g\xF6vdeye defne yapraklar\u0131 ve ard\u0131\xE7 taneleri g\xF6m\xFCl\xFCr. Yand\u0131k\xE7a balmumunun tatl\u0131 kokusuna defnenin ve ard\u0131c\u0131n re\xE7ineli kokusu kar\u0131\u015F\u0131r; oda ak\u015Fam\xFCst\xFC bir yayla evi gibi \u0131l\u0131r. Alev g\xF6m\xFCl\xFC yapraklar\u0131n hizas\u0131na inince mumu s\xF6nd\xFCr\xFCn.",
      secenekler: [
        {
          ad: "Defne ve ard\u0131\xE7 g\xF6m\xFCl\xFC balmumu",
          fiyat: null
        }
      ]
    },
    {
      kod: "harnup-halkasi",
      ad: "Harnup Halkas\u0131",
      kisa: "Al\xE7ak s\xFCtun mum, Toprak tabak, Ke\xE7iboynuzu, \xC7am kozala\u011F\u0131",
      hikaye: "Tarsuslular ke\xE7iboynuzuna harnup der. Toroslar'\u0131n denize bakan maki ku\u015Fa\u011F\u0131nda yeti\u015Fir, kabuklar\u0131 yaz sonunda karar\u0131r ve \u015Fekerli bir koku verir. Harnup Halkas\u0131 al\xE7ak bir mumu toprak bir taba\u011Fa oturtur, \xE7evresine ke\xE7iboynuzu kabuklar\u0131 ve \xE7am kozalaklar\u0131ndan geni\u015F bir halka serer. Kokusu tatl\u0131 ve koyudur; kakaoyu, k\u0131\u015F ak\u015Fam\u0131nda yanan sobay\u0131 hat\u0131rlat\u0131r. Kuru kabuklar taba\u011F\u0131n d\u0131\u015F\u0131nda, alevden uzakta durur.",
      secenekler: [
        {
          ad: "Ke\xE7iboynuzu halkal\u0131 mum",
          fiyat: null
        }
      ]
    },
    {
      kod: "narlik-mumu",
      ad: "Narl\u0131k Mumu",
      kisa: "Kurutulmu\u015F nar kabu\u011Fu, Mum, Kuru nar yapra\u011F\u0131, Nar \xE7i\xE7e\u011Fi kurusu, Ta\u015F tabak",
      hikaye: "Kozan'\u0131n k\xF6ylerinde nar eyl\xFClde toplanmaya ba\u015Flar, hasat kas\u0131m\u0131n sonuna kadar s\xFCrer. G\xFCz\xFCn nar yapraklar\u0131 sarar\u0131r, d\xF6k\xFClen yapraklar bah\xE7enin alt\u0131n\u0131 alt\u0131na boyar. Narl\u0131k Mumu bu bah\xE7eden \xE7\u0131kar: ikiye b\xF6l\xFCn\xFCp g\xFCne\u015Fte kurutulan bir nar kabu\u011Fu pembe mumla doldurulur, ta\u015F taba\u011Fa alt\u0131n renkli nar yapraklar\u0131 ve bir nar \xE7i\xE7e\u011Fi kurusu serilir. Yand\u0131k\xE7a odaya nar\u0131n taze, hafif ek\u015Fi ve tatl\u0131 kokusu yay\u0131l\u0131r; g\xFCz sofras\u0131n\u0131n, nar ay\u0131klanan bir mutfa\u011F\u0131n havas\u0131 kal\u0131r. Kuru yapraklar taba\u011F\u0131n kenar\u0131nda, alevden uzakta durur.",
      secenekler: [
        {
          ad: "Nar kabu\u011Funda mum",
          fiyat: null
        }
      ]
    },
    {
      kod: "hurma-kandili",
      ad: "Hurma Kandili",
      kisa: "Bal rengi s\xFCtun mum, Hurma yapra\u011F\u0131 \xF6rg\xFCs\xFC, Kurutulmu\u015F hurma, Toprak k\xE2se",
      hikaye: "Mersin'de ve Adana'da k\u0131y\u0131 yollar\u0131, bulvarlar ve parklar boyunca hurma a\u011Fa\xE7lar\u0131 s\u0131ralan\u0131r. Uzun yapraklar\u0131 s\u0131cak r\xFCzg\xE2rda h\u0131\u015F\u0131rdar, g\xF6lgesi beyaz duvarlara \xE7izgi \xE7izgi d\xFC\u015Fer. Hurma Kandili bu a\u011Fac\u0131n yapra\u011F\u0131n\u0131 \xF6rerek mumun beline sarar, alt\u0131na da ayn\u0131 yapraktan \xF6r\xFClm\xFC\u015F yuvarlak bir altl\u0131k koyar. Yan\u0131ndaki toprak k\xE2sede birka\xE7 kuru hurma durur. Yand\u0131k\xE7a hurman\u0131n koyu, karamele \xE7alan tatl\u0131 kokusu yay\u0131l\u0131r; oda bir yaz ak\u015Fam\u0131n\u0131n s\u0131cakl\u0131\u011F\u0131n\u0131 tutar. Alev \xF6rg\xFCn\xFCn hizas\u0131na inince mumu s\xF6nd\xFCr\xFCn.",
      secenekler: [
        {
          ad: "Hurma yapra\u011F\u0131 \xF6rg\xFCl\xFC mum",
          fiyat: null
        }
      ]
    },
    {
      kod: "portakal-cicegi-mumu",
      ad: "Portakal \xC7i\xE7e\u011Fi",
      kisa: "S\xFCtun mum, Kurutulmu\u015F portakal dilimi, Defne yapra\u011F\u0131, Ah\u015Fap altl\u0131k, J\xFCt ip",
      hikaye: "Adana'da portakal a\u011Fa\xE7lar\u0131 nisanda \xE7i\xE7e\u011Fe durur, \u015Fehir o g\xFCnlerde Portakal \xC7i\xE7e\u011Fi Karnaval\u0131'yla kalabal\u0131kla\u015F\u0131r. Bu mum o a\u011Fa\xE7lar\u0131n k\u0131\u015Fl\u0131k meyvesini ta\u015F\u0131r: kurutulmu\u015F portakal dilimleri ve defne yapraklar\u0131 ah\u015Fap altl\u0131\u011F\u0131n \xFCst\xFCnde, mumun dibinde bir halka olur. Bitkiler mumun g\xF6vdesine de\u011Fil altl\u0131\u011Fa serilir.",
      secenekler: [
        {
          ad: "Mum ve narenciye halkas\u0131",
          fiyat: null
        }
      ]
    },
    {
      kod: "harman-mumu",
      ad: "Harman Mumu",
      kisa: "S\xFCtun mum, Koyu ba\u015Fak, J\xFCt ip",
      hikaye: "Ovada bu\u011Fday hasad\u0131 haziranda biter, harman yerinde geriye saman ve birka\xE7 ba\u015Fak kal\u0131r. Bu mumun alt k\u0131sm\u0131na koyu ba\u015Faklar dikine dizilip j\xFCt iple ba\u011Flan\u0131r. Mum ba\u015Faklar\u0131n hizas\u0131na kadar yand\u0131\u011F\u0131nda s\xF6nd\xFCr\xFCl\xFCr; ba\u015Faklar ve ip \xE7\u0131kar\u0131l\u0131p kalan mum ayr\u0131ca yak\u0131labilir.",
      secenekler: [
        {
          ad: "Ba\u015Fakl\u0131 mum",
          fiyat: null
        }
      ]
    },
    {
      kod: "sedir-feneri",
      ad: "Sedir Feneri",
      kisa: "Cam fanus, Mum, Kuru sedir dal\u0131, Ard\u0131\xE7 dal\u0131, \xC7am kozala\u011F\u0131",
      hikaye: "Tarsus'un kuzeyindeki Bolkar eteklerinde 1200 ile 1700 metre aras\u0131nda Toros sedirleri ba\u015Flar, yanlar\u0131nda ard\u0131\xE7 topluluklar\u0131 g\xF6r\xFCl\xFCr. Sedir Feneri bu ku\u015Fa\u011F\u0131n dallar\u0131n\u0131 cam bir fanusun dibine halka olarak serer, araya iki \xE7am kozala\u011F\u0131 ekler. Mum cam\u0131n i\xE7inde yanar, kuru dallar cam\u0131n d\u0131\u015F\u0131nda kal\u0131r.",
      secenekler: [
        {
          ad: "Cam fanuslu mum",
          fiyat: null
        }
      ]
    },
    {
      kod: "ova-gelini",
      ad: "Ova Gelini",
      kisa: "Pamuk kozas\u0131, Lagurus (tav\u015Fan kuyru\u011Fu), Keten, Mersin (murt) dal\u0131, Ham keten kurdele",
      hikaye: "Ova Gelini, eyl\xFClde \xC7ukurova tarlalar\u0131nda \xE7atlayan pamuk kozalar\u0131n\u0131n beyaz\u0131ndan yola \xE7\u0131kar. Bu beyaz\u0131 yumu\u015Fak lagurus ba\u015Faklar\u0131, keten ve murt dallar\u0131yla bir araya getirir. Murt, Akdeniz'in pek \xE7ok yerinde gelin \xE7i\xE7eklerine kat\u0131lan bir bitkidir. Saplar ham keten kurdeleyle sar\u0131l\u0131r; buket kuru oldu\u011Fu i\xE7in d\xFC\u011F\xFCnden sonra da saklanabilir.",
      secenekler: [
        {
          ad: "Gelin buketi",
          fiyat: null
        }
      ]
    },
    {
      kod: "namrun-gelini",
      ad: "Namrun Gelini",
      kisa: "Lavanta, Okalipt\xFCs, Mersin (murt) dal\u0131, Keten, Ham keten kurdele",
      hikaye: "Namrun, bug\xFCnk\xFC ad\u0131yla \xC7aml\u0131yayla, Tarsus'tan yaz\u0131n serinlemek i\xE7in \xE7\u0131k\u0131lan yaylad\u0131r. Namrun Gelini ince ve uzun bir buket isteyenler i\xE7in ba\u011Flan\u0131r: lavanta, g\xFCm\xFC\u015Fi okalipt\xFCs, murt ve keten. Renkleri soluk mor, gri ve ye\u015File \xE7alar; a\xE7\u0131k renkli bir gelinli\u011Fin \xF6n\xFCnde fazla dikkat \xE7ekmez.",
      secenekler: [
        {
          ad: "Gelin buketi",
          fiyat: null
        }
      ]
    },
    {
      kod: "gelin-takimi",
      ad: "Gelin Tak\u0131m\u0131",
      kisa: "Mersin (murt) dal\u0131, Lavanta, Pamuk kozas\u0131, Lagurus (tav\u015Fan kuyru\u011Fu), \u0130nce dal halka, J\xFCt ip",
      hikaye: "Buketle ayn\u0131 bitkilerden ince bir sa\xE7 tac\u0131 ve damada bir yaka \xE7i\xE7e\u011Fi. Murt dallar\u0131 ince bir dal halkaya sar\u0131l\u0131r, aralar\u0131na lavanta, k\xFC\xE7\xFCk pamuk kozalar\u0131 ve lagurus eklenir. Kuru oldu\u011Fu i\xE7in g\xFCn boyunca solmaz. Tac\u0131n \xF6l\xE7\xFCs\xFC ve buketin hangisiyle e\u015Fle\u015Fece\u011Fi sipari\u015F s\u0131ras\u0131nda konu\u015Fulur.",
      secenekler: [
        {
          ad: "Sa\xE7 tac\u0131 ve yaka \xE7i\xE7e\u011Fi",
          fiyat: null
        }
      ]
    },
    {
      kod: "turunc-gelini",
      ad: "Turun\xE7 Gelini",
      kisa: "Okalipt\xFCs, Defne dal\u0131, Krem \xF6lmez \xE7i\xE7e\u011Fi, Kurutulmu\u015F turun\xE7 dilimi, Ada\xE7ay\u0131 ye\u015Fili ipek kurdele",
      hikaye: "Nisanda Adana'n\u0131n ve Tarsus'un sokaklar\u0131na portakal ve turun\xE7 \xE7i\xE7e\u011Finin kokusu yay\u0131l\u0131r. Turun\xE7 Gelini o mevsimi sade bir buketle anlat\u0131r: g\xFCm\xFC\u015Fi okalipt\xFCs, ince defne dallar\u0131, krem \xF6lmez \xE7i\xE7ekleri ve buketin dibine yerle\u015Fen \xFC\xE7 kurutulmu\u015F turun\xE7 dilimi. Ye\u015Fil ve krem a\u011F\u0131rl\u0131kl\u0131d\u0131r, turuncu yaln\u0131zca bir vurgu olarak kal\u0131r. Saplar\u0131 uzun b\u0131rak\u0131l\u0131r, ada\xE7ay\u0131 ye\u015Fili ipek kurdeleyle ba\u011Flan\u0131r.",
      secenekler: [
        {
          ad: "Gelin buketi",
          fiyat: null
        }
      ]
    },
    {
      kod: "nar-takimi",
      ad: "Nar Tak\u0131m\u0131",
      kisa: "Asma filizi halka, Alt\u0131n renkli kuru nar yapra\u011F\u0131, Kurutulmu\u015F k\xFC\xE7\xFCk nar, Nar \xE7i\xE7e\u011Fi kurusu, Lagurus, Fildi\u015Fi ve pudra ipek kurdele",
      hikaye: "Anadolu'da nar bereketin ve kalabal\u0131k bir sofran\u0131n simgesi say\u0131l\u0131r, d\xFC\u011F\xFCnlerde de s\u0131k an\u0131l\u0131r. Nar Tak\u0131m\u0131 g\xFCz\xFCn sararan nar yapraklar\u0131ndan bir sa\xE7 tac\u0131 ve ayn\u0131 bitkilerden bir gelin buketidir. Ta\xE7 ince bir asma filizi halkas\u0131na sar\u0131l\u0131r, \xFCst\xFCne alt\u0131n yapraklar ve \xFC\xE7 k\xFC\xE7\xFCk nar yerle\u015Fir. Buket nar dallar\u0131n\u0131, nar \xE7i\xE7e\u011Fi kurular\u0131n\u0131 ve krem lagurusu bir araya getirir; saplar\u0131 fildi\u015Fi ve pudra rengi ipekle sar\u0131l\u0131r. G\xFCz d\xFC\u011F\xFCnleri i\xE7in d\xFC\u015F\xFCn\xFClm\xFC\u015F bir tak\u0131m.",
      secenekler: [
        {
          ad: "Sa\xE7 tac\u0131 ve gelin buketi",
          fiyat: null
        }
      ]
    },
    {
      kod: "kutlu-takimi",
      ad: "K\xFCtl\xFC Tak\u0131m\u0131",
      kisa: "Pamuk kozas\u0131, Lagurus, A\xE7\u0131k renk ba\u015Fak, Keten, Pamuklu kurdele",
      hikaye: "\xC7ukurova'da tarladan yeni toplanm\u0131\u015F, \xE7ekirde\u011Fi hen\xFCz ayr\u0131lmam\u0131\u015F pamu\u011Fa k\xFCtl\xFC denir. K\xFCtl\xFC Tak\u0131m\u0131 bu ak pamuktan bir sa\xE7 tac\u0131 ve gelin buketi. Tac\u0131n \xFCst\xFCnde a\xE7\u0131k kozalar, lagurusun yumu\u015Fak ba\u015Flar\u0131 ve ince ba\u015Faklar s\u0131ralan\u0131r; buket ayn\u0131 bitkilere ince keten ekler. Krem ve saman rengi bir tak\u0131m, sade bir gelinli\u011Fin \xFCst\xFCnde g\xF6z yormadan durur. Tac\u0131n \xF6l\xE7\xFCs\xFC sipari\u015F s\u0131ras\u0131nda konu\u015Fulur.",
      secenekler: [
        {
          ad: "Sa\xE7 tac\u0131 ve gelin buketi",
          fiyat: null
        }
      ]
    },
    {
      kod: "bag-takimi",
      ad: "Ba\u011F Tak\u0131m\u0131",
      kisa: "K\u0131vr\u0131k asma filizi, Kuru asma yapra\u011F\u0131, Okalipt\xFCs, Lagurus, Krem \xF6lmez \xE7i\xE7e\u011Fi, \u015Eampanya rengi ipek kurdele",
      hikaye: "G\xFCz\xFCn ba\u011Flarda asma yapraklar\u0131 solgun bir ye\u015File, filizleri k\u0131v\u0131r k\u0131v\u0131r kahveye d\xF6ner. Ba\u011F Tak\u0131m\u0131 bu filizleri gelinli\u011Fin \xF6n\xFCnden a\u015Fa\u011F\u0131 s\xFCz\xFClen uzun bir bukete d\xF6n\xFC\u015Ft\xFCr\xFCr. Okalipt\xFCs, lagurus ve krem \xF6lmez \xE7i\xE7ekleri buketin g\xF6\u011Fs\xFCnde toplan\u0131r, asma filizleri ve k\xFC\xE7\xFCk yapraklar a\u015Fa\u011F\u0131 do\u011Fru sarkar. Yan\u0131ndaki ince sa\xE7 tac\u0131 ayn\u0131 filizden \xF6r\xFCl\xFCr, \xFCst\xFCne minik yapraklar ve \xE7i\xE7ekler eklenir.",
      secenekler: [
        {
          ad: "Sa\xE7 tac\u0131 ve sarkan gelin buketi",
          fiyat: null
        }
      ]
    },
    {
      kod: "sahmeran-davetiyesi",
      ad: "\u015Eahmeran Davetiyesi",
      kisa: "Kenar\u0131 y\u0131rtma pamuklu k\xE2\u011F\u0131t, Preslenmi\u015F asma filizi, Okalipt\xFCs yapra\u011F\u0131, Sar\u0131 \xF6lmez \xE7i\xE7e\u011Fi, Ayd\u0131nger k\xE2\u011F\u0131t, Hardal rengi m\xFCh\xFCr mumu, Kraft zarf",
      hikaye: "\u015Eahmeran buketinin k\u0131vr\u0131k asma dal\u0131 bu kez k\xE2\u011F\u0131d\u0131n \xFCst\xFCnde. Filiz, iki okalipt\xFCs yapra\u011F\u0131 ve sar\u0131 bir \xF6lmez \xE7i\xE7e\u011Fiyle birlikte preslenir, \xFCst\xFCne ayd\u0131nger k\xE2\u011F\u0131t \xF6rt\xFCl\xFCp keten iple ba\u011Flan\u0131r. Zarf hardal rengi bir MZA m\xFChr\xFCyle kapan\u0131r; mumun i\xE7inde k\xFC\xE7\xFCk bir filiz k\u0131vr\u0131m\u0131 kal\u0131r.",
      secenekler: [
        {
          ad: "D\xFC\u011F\xFCn davetiyesi",
          fiyat: null
        }
      ]
    },
    {
      kod: "narenc-davetiyesi",
      ad: "Naren\xE7 Davetiyesi",
      kisa: "Kenar\u0131 y\u0131rtma krem pamuklu k\xE2\u011F\u0131t, Kurutulmu\u015F turun\xE7 dilimi, Kurutulmu\u015F mandalina dilimi, Preslenmi\u015F defne yapra\u011F\u0131, Turuncu m\xFCh\xFCr mumu, Kraft zarf",
      hikaye: "Naren\xE7 buketinin turun\xE7 ve mandalina dilimleri, ince kesilip uzun s\xFCre kurutulduktan sonra karta yap\u0131\u015Ft\u0131r\u0131l\u0131r. Yanlar\u0131na bir defne yapra\u011F\u0131 konur. Turuncu MZA m\xFChr\xFCn\xFCn i\xE7ine k\xFC\xE7\xFCk bir kurutulmu\u015F kabuk par\xE7as\u0131 g\xF6m\xFCl\xFCr.",
      secenekler: [
        {
          ad: "D\xFC\u011F\xFCn ve ni\u015Fan davetiyesi",
          fiyat: null
        }
      ]
    },
    {
      kod: "harman-sonu-davetiyesi",
      ad: "Harman Sonu Davetiyesi",
      kisa: "Kenar\u0131 y\u0131rtma kraft pamuklu k\xE2\u011F\u0131t, Koyu ba\u015Fak, S\xFCp\xFCrge dar\u0131s\u0131, Kuru deve dikeni, J\xFCt ip, Koyu kahve m\xFCh\xFCr mumu",
      hikaye: "Harman Sonu'nun koyu ba\u015Fa\u011F\u0131, k\u0131z\u0131l s\xFCp\xFCrge dar\u0131s\u0131 ve k\xFC\xE7\xFCk bir deve dikeni kal\u0131n kraft kart\u0131n \xFCst\xFCne j\xFCt iple ba\u011Flan\u0131r. Koyu kahve MZA m\xFChr\xFCne birka\xE7 bu\u011Fday tanesi g\xF6m\xFCl\xFCr. Ovada harman\u0131 bitirip d\xFC\u011F\xFCn\xFC g\xFCze b\u0131rakanlar i\xE7in.",
      secenekler: [
        {
          ad: "D\xFC\u011F\xFCn davetiyesi",
          fiyat: null
        }
      ]
    },
    {
      kod: "kozan-narligi-davetiyesi",
      ad: "Kozan Narl\u0131\u011F\u0131 Davetiyesi",
      kisa: "Kenar\u0131 y\u0131rtma fildi\u015Fi pamuklu k\xE2\u011F\u0131t, Kurutulmu\u015F nar dilimi, Preslenmi\u015F defne yapra\u011F\u0131, K\u0131z\u0131l s\xFCp\xFCrge dar\u0131s\u0131, Ayd\u0131nger k\xE2\u011F\u0131t, Koyu k\u0131rm\u0131z\u0131 m\xFCh\xFCr mumu",
      hikaye: "Kozan Narl\u0131\u011F\u0131'ndan bir dilim nar, tanelerini g\xF6stererek kurutulur ve kart\u0131n k\xF6\u015Fesine yerle\u015Fir. Yan\u0131nda bir defne yapra\u011F\u0131 ve k\u0131z\u0131l s\xFCp\xFCrge dar\u0131s\u0131 durur. Koyu k\u0131rm\u0131z\u0131 MZA m\xFChr\xFCne iki kuru nar tanesi bast\u0131r\u0131l\u0131r.",
      secenekler: [
        {
          ad: "D\xFC\u011F\xFCn davetiyesi",
          fiyat: null
        }
      ]
    },
    {
      kod: "pamuk-harmani-davetiyesi",
      ad: "Pamuk Harman\u0131 Davetiyesi",
      kisa: "Kenar\u0131 y\u0131rtma beyaz pamuklu k\xE2\u011F\u0131t, Pamuk kozas\u0131, Koyu ba\u015Fak, Keten sap\u0131, J\xFCt ip, Krem m\xFCh\xFCr mumu",
      hikaye: "Pamuk Harman\u0131'n\u0131n a\xE7m\u0131\u015F kozas\u0131 kart\u0131n k\xF6\u015Fesinde, k\u0131sa sap\u0131yla durur. Yan\u0131na koyu bir ba\u015Fak ve birka\xE7 keten sap\u0131 eklenip j\xFCt iple ba\u011Flan\u0131r. Krem MZA m\xFChr\xFCn\xFCn kenar\u0131ndan ince bir pamuk lifi ta\u015Far.",
      secenekler: [
        {
          ad: "D\xFC\u011F\xFCn davetiyesi",
          fiyat: null
        }
      ]
    },
    {
      kod: "yanikkisla-makisi-davetiyesi",
      ad: "Yan\u0131kk\u0131\u015Fla Makisi Davetiyesi",
      kisa: "Kenar\u0131 y\u0131rtma ada\xE7ay\u0131 ye\u015Fili pamuklu k\xE2\u011F\u0131t, Preslenmi\u015F murt dal\u0131, Preslenmi\u015F defne yapra\u011F\u0131, Ke\xE7iboynuzu, Koyu zeytin ye\u015Fili m\xFCh\xFCr mumu, Kraft zarf",
      hikaye: "Yan\u0131kk\u0131\u015Fla Makisi'nin murt dal\u0131 ve defne yapra\u011F\u0131 ada\xE7ay\u0131 ye\u015Fili k\xE2\u011F\u0131da preslenir. Zarf koyu zeytin ye\u015Fili bir MZA m\xFChr\xFCyle kapan\u0131r, mumun i\xE7inde tek bir murt yapra\u011F\u0131 kal\u0131r. Kutuya istenirse bir ke\xE7iboynuzu eklenir.",
      secenekler: [
        {
          ad: "Ni\u015Fan ve d\xFC\u011F\xFCn davetiyesi",
          fiyat: null
        }
      ]
    },
    {
      kod: "nar-takimi-davetiyesi",
      ad: "Nar Tak\u0131m\u0131 Davetiyesi",
      kisa: "Kenar\u0131 y\u0131rtma fildi\u015Fi pamuklu k\xE2\u011F\u0131t, Preslenmi\u015F nar dal\u0131 ve yapraklar\u0131, Nar \xE7i\xE7e\u011Fi kurusu, Ayd\u0131nger ku\u015Fak, Keten ip, Bordo m\xFCh\xFCr mumu",
      hikaye: "Nar Tak\u0131m\u0131'n\u0131n tac\u0131ndaki ve buketindeki nar yapraklar\u0131 burada bir dal h\xE2linde preslenir, dibine kurumu\u015F bir nar \xE7i\xE7e\u011Fi konur. Kart ayd\u0131nger bir ku\u015Fakla sar\u0131l\u0131p keten iple ba\u011Flan\u0131r, zarf bordo MZA m\xFChr\xFCyle kapan\u0131r. Yapraklar elle preslendi\u011Fi i\xE7in her kart\u0131n dal\u0131 biraz farkl\u0131 durur.",
      secenekler: [
        {
          ad: "D\xFC\u011F\xFCn davetiyesi",
          fiyat: null
        }
      ]
    },
    {
      kod: "bag-takimi-davetiyesi",
      ad: "Ba\u011F Tak\u0131m\u0131 Davetiyesi",
      kisa: "Kenar\u0131 y\u0131rtma \u015Fampanya tonlu pamuklu k\xE2\u011F\u0131t, Preslenmi\u015F asma yapra\u011F\u0131, K\u0131vr\u0131k asma filizi, Krem \xF6lmez \xE7i\xE7e\u011Fi, \u015Eampanya ipek kurdele, Zeytin ye\u015Fili m\xFCh\xFCr mumu",
      hikaye: "Ba\u011F Tak\u0131m\u0131'n\u0131n asma yapra\u011F\u0131 g\xFCz\xFCn sararm\u0131\u015F h\xE2liyle preslenir, yan\u0131na k\u0131vr\u0131k bir filiz ve krem bir \xF6lmez \xE7i\xE7e\u011Fi konur. Kart \u015Fampanya rengi ipek kurdeleyle ba\u011Flan\u0131r. Zeytin ye\u015Fili MZA m\xFChr\xFCn\xFCn i\xE7inde minik bir filiz k\u0131vr\u0131m\u0131 kal\u0131r.",
      secenekler: [
        {
          ad: "D\xFC\u011F\xFCn davetiyesi",
          fiyat: null
        }
      ]
    }
  ],
  telefon: "0531 305 00 91",
  whatsapp: "0531 305 00 91",
  eposta: "",
  satici: "Sayg\u0131 Tar\u0131m",
  adres: "Ergenekon Mah., Cohar Dudayev Bulvar\u0131 No: 31, Tarsus / Mersin",
  kargo: "Kargo \xFCcreti ve teslim s\xFCresi sipari\u015F onay\u0131nda bildirilir.",
  marka: "MZA Kuru Buket At\xF6lyesi"
};

// kaynak/gorusme.js
var sayac = /* @__PURE__ */ new Map();
var temiz = (v, s) => String(v == null ? "" : v).replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, " ").trim().slice(0, s);
var html = (s) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
var yanit = (g, d) => new Response(JSON.stringify(g), { status: d, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });
function sinirda(ip) {
  const simdi = Date.now();
  const liste = (sayac.get(ip) || []).filter((t) => simdi - t < 36e5);
  if (liste.length >= 5) return true;
  liste.push(simdi);
  sayac.set(ip, liste);
  if (sayac.size > 5e3) sayac.clear();
  return false;
}
async function siparisGonder(request, env) {
  let g;
  try {
    g = await request.json();
  } catch (e) {
    return yanit({ ok: false, hata: "bicim" }, 400);
  }
  if (g.web) return yanit({ ok: true }, 200);
  if (sinirda(request.headers.get("CF-Connecting-IP") || "bilinmiyor")) return yanit({ ok: false, hata: "sik" }, 429);
  const ad = temiz(g.ad, 100), telefon = temiz(g.telefon, 30), yer = temiz(g.yer, 120), paket = temiz(g.paket, 120), mesaj = temiz(g.mesaj, 3e3);
  if (!ad || telefon.replace(/\D/g, "").length < 7) return yanit({ ok: false, hata: "eksik" }, 400);
  if (!ayarlar_default.eposta || !env.POSTA) return yanit({ ok: false, hata: "ayar" }, 500);
  const satir = [["Ad soyad", ad], ["Telefon", telefon], ["\u0130l / il\xE7e", yer || "-"], ["Paket ve adet", paket || "-"]];
  const icerik = "<h2>Yeni sipari\u015F</h2><table>" + satir.map(([k, v]) => "<tr><td><b>" + k + "</b></td><td>" + html(v) + "</td></tr>").join("") + '</table><h3>Not</h3><p style="white-space:pre-wrap">' + html(mesaj || "-") + '</p><p style="color:#777">saygitarim.com sipari\u015F formundan geldi.</p>';
  const ok = await env.POSTA.gonder({ sender: { name: "Sayg\u0131 Tar\u0131m sipari\u015F" }, to: [{ email: ayarlar_default.eposta, name: "Sayg\u0131 Tar\u0131m" }], subject: "Sipari\u015F: " + ad + (paket ? " (" + paket + ")" : ""), htmlContent: icerik });
  return ok ? yanit({ ok: true }, 200) : yanit({ ok: false, hata: "gonderim" }, 502);
}

// kaynak/worker.js
var ASIL = "www.saygitarim.com";
var VAR = new Set(YOLLAR);
function onbellek(yol, url) {
  const varlik = yol.endsWith(".css") || yol.endsWith(".js") || yol.startsWith("/img/") || yol.endsWith(".svg");
  if (varlik && url.searchParams.has("v")) return "public, max-age=31536000, immutable";
  if (varlik) return "public, max-age=3600";
  return "no-cache, must-revalidate";
}
async function etiket(govde) {
  const ozet = await crypto.subtle.digest("SHA-1", govde);
  return '"' + [...new Uint8Array(ozet)].map((b) => b.toString(16).padStart(2, "0")).join("") + '"';
}
async function sun(yol, istek, env, durum) {
  const r = await env.ASSETS.fetch(new Request(new URL(yol, istek.url).toString(), { method: "GET" }));
  const h = new Headers(r.headers);
  h.set("X-Content-Type-Options", "nosniff");
  h.set("Referrer-Policy", "strict-origin-when-cross-origin");
  h.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  const url = new URL(istek.url);
  const kural = durum === 404 ? "no-store" : onbellek(yol, url);
  h.set("Cache-Control", kural);
  if (yol.endsWith(".html") && !(h.get("Content-Type") || "").includes("charset")) h.set("Content-Type", "text/html; charset=utf-8");
  if (kural.startsWith("no-cache")) {
    const govde = await r.arrayBuffer();
    const et = await etiket(govde);
    h.set("ETag", "W/" + et);
    h.set("CDN-Cache-Control", "no-store");
    h.delete("Last-Modified");
    h.delete("Age");
    const sorgu = istek.headers.get("If-None-Match");
    if (sorgu && sorgu.split(",").map((x) => x.trim().replace(/^W\//, "")).includes(et)) return new Response(null, { status: 304, headers: h });
    return new Response(istek.method === "HEAD" ? null : govde, { status: durum || r.status, headers: h });
  }
  return new Response(istek.method === "HEAD" ? null : r.body, { status: durum || r.status, headers: h });
}
function yonlendir(url, yol) {
  return Response.redirect(new URL(yol, url.origin).toString(), 301);
}
async function isle(istek, env) {
  const url = new URL(istek.url);
  if (url.hostname === "saygitarim.com") {
    url.hostname = ASIL;
    return Response.redirect(url.toString(), 301);
  }
  if (url.pathname === "/api/siparis") {
    if (istek.method !== "POST") return new Response("Yaln\u0131zca POST", { status: 405 });
    return siparisGonder(istek, env);
  }
  if (istek.method !== "GET" && istek.method !== "HEAD") return new Response("\u0130zin verilmeyen y\xF6ntem", { status: 405 });
  let yol;
  try {
    yol = decodeURIComponent(url.pathname);
  } catch (e) {
    return sun("/404.html", istek, env, 404);
  }
  if (yol === "/index.html") return yonlendir(url, "/" + url.search);
  if (yol.endsWith("/")) yol += "index.html";
  if (VAR.has(yol)) return sun(yol, istek, env);
  if (!/\.[a-z0-9]+$/i.test(yol) && VAR.has(yol + ".html")) return yonlendir(url, yol + ".html" + url.search);
  return sun("/404.html", istek, env, 404);
}
var worker_default = {
  async fetch(istek, env) {
    const yanit2 = await isle(istek, env);
    if (new URL(istek.url).hostname.endsWith(".workers.dev")) {
      const kopya = new Response(yanit2.body, yanit2);
      kopya.headers.set("X-Robots-Tag", "noindex, nofollow");
      return kopya;
    }
    return yanit2;
  }
};
export {
  worker_default as default
};
