const fs = require('fs');
const path = require('path');
const puppeteer = require('/home/box/.local/lib/node_modules/@marp-team/marp-cli/node_modules/puppeteer-core');

const OUT = '/workspace/tasarim-denetim-2026-12-03';
const SHOTS = path.join(OUT, process.env.SHOTDIR||'sonra2');
const MEAS = path.join(OUT, 'olcumler2');

const PAGES = [
  { id: 'ana', url: (process.env.BASE||'https://www.cukurovadefteri.com')+'/', waitExtra: '#videolar li, #son-video iframe' },
  { id: 'arsiv', url: (process.env.BASE||'https://www.cukurovadefteri.com')+'/arsiv.html', waitExtra: null },
  { id: 'yazi', url: (process.env.BASE||'https://www.cukurovadefteri.com')+'/yazi/2026-12-03-turkiye-ve-dunya-tarim-hayvancilik-gundemi.html', waitExtra: '.govde' },
  { id: 'borsa', url: (process.env.BASE||'https://www.cukurovadefteri.com')+'/borsa.html', waitExtra: null },
  { id: 'haller', url: (process.env.BASE||'https://www.cukurovadefteri.com')+'/haller.html', waitExtra: null },
];

function lum(r, g, b) {
  const f = (c) => {
    c = c / 255;
    return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
}
function contrastRatio(fg, bg) {
  const L1 = lum(fg[0], fg[1], fg[2]);
  const L2 = lum(bg[0], bg[1], bg[2]);
  const hi = Math.max(L1, L2), lo = Math.min(L1, L2);
  return (hi + 0.05) / (lo + 0.05);
}
function parseColor(str) {
  if (!str) return null;
  const m = str.match(/rgba?\((\d+)[,\s]+(\d+)[,\s]+(\d+)(?:[,\s/]+([0-9.]+))?/);
  if (!m) return null;
  return [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]];
}

async function waitReady(page, extraSel) {
  try { await page.waitForFunction(() => document.fonts && document.fonts.status === 'loaded', { timeout: 8000 }); } catch (e) {}
  if (extraSel) {
    try { await page.waitForSelector(extraSel, { timeout: 8000 }); } catch (e) {}
  }
  await new Promise((r) => setTimeout(r, 1200));
}

async function collect(page) {
  return page.evaluate(() => {
    const parseColor = (str) => {
      if (!str) return null;
      const m = String(str).match(/rgba?\((\d+)[,\s]+(\d+)[,\s]+(\d+)(?:[,\s/]+([0-9.]+))?/);
      if (!m) return null;
      return [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]];
    };
    const lum = (r, g, b) => {
      const f = (c) => { c = c / 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
      return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
    };
    const contrast = (fg, bg) => {
      const L1 = lum(fg[0], fg[1], fg[2]), L2 = lum(bg[0], bg[1], bg[2]);
      const hi = Math.max(L1, L2), lo = Math.min(L1, L2);
      return (hi + 0.05) / (lo + 0.05);
    };
    const visibleBg = (el) => {
      let n = el;
      while (n && n !== document.documentElement) {
        const st = getComputedStyle(n);
        const c = parseColor(st.backgroundColor);
        if (c && c[3] > 0.05) return { color: c, from: n.tagName + (n.className ? '.' + String(n.className).trim().split(/\s+/).slice(0, 3).join('.') : '') };
        n = n.parentElement;
      }
      return { color: parseColor(getComputedStyle(document.body).backgroundColor) || [246, 242, 232, 1], from: 'body' };
    };

    const vw = window.innerWidth, vh = window.innerHeight;
    const docW = document.documentElement.scrollWidth;
    const docH = document.documentElement.scrollHeight;

    const headings = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map((el) => {
      const r = el.getBoundingClientRect();
      return { tag: el.tagName, text: (el.innerText || '').trim().slice(0, 140), hidden: !!el.closest('[hidden]'), w: Math.round(r.width), y: Math.round(r.top + window.scrollY) };
    });

    const landmarks = [...document.querySelectorAll('header,nav,main,footer,aside,form,[role]')].slice(0, 80).map((el) => ({
      tag: el.tagName.toLowerCase(), role: el.getAttribute('role') || el.tagName.toLowerCase(), label: el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') || '', id: el.id || ''
    }));

    const skip = !!document.querySelector('a[href="#main"], a[href="#icerik"], a[href="#ana"], .skip, .atla, a.skip-link');
    const firstFocusable = [...document.querySelectorAll('a,button,input,select,textarea,[tabindex]')]
      .find((el) => el.tabIndex >= 0 && el.offsetParent !== null);

    const imgs = [...document.images].map((img) => ({
      src: img.currentSrc || img.src, alt: img.getAttribute('alt'), altMissing: img.getAttribute('alt') === null,
      w: img.naturalWidth, h: img.naturalHeight, displayW: Math.round(img.getBoundingClientRect().width),
      loading: img.getAttribute('loading'), inView: img.getBoundingClientRect().top < vh
    }));

    const iframes = [...document.querySelectorAll('iframe')].map((f) => ({
      src: f.src, title: f.getAttribute('title'), w: Math.round(f.getBoundingClientRect().width), h: Math.round(f.getBoundingClientRect().height)
    }));

    // touch / click targets
    const targets = [];
    for (const el of document.querySelectorAll('a, button, input, select, textarea, [role="button"], [role="tab"]')) {
      const r = el.getBoundingClientRect();
      if (r.width === 0 && r.height === 0) continue;
      if (el.closest('[hidden]')) continue;
      const st = getComputedStyle(el);
      if (st.display === 'none' || st.visibility === 'hidden') continue;
      const small = r.width < 44 || r.height < 44;
      if (small) {
        targets.push({
          tag: el.tagName, class: String(el.className).slice(0, 80), text: (el.innerText || el.getAttribute('aria-label') || '').trim().slice(0, 80),
          w: Math.round(r.width * 10) / 10, h: Math.round(r.height * 10) / 10,
          fontSize: st.fontSize, href: el.getAttribute('href') || ''
        });
      }
    }

    // contrast sample of visible text nodes
    const contrastFails = [];
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const seen = new Set();
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const t = node.nodeValue.replace(/\s+/g, ' ').trim();
      if (t.length < 2) continue;
      const el = node.parentElement;
      if (!el || el.closest('[hidden]')) continue;
      const st = getComputedStyle(el);
      if (st.display === 'none' || st.visibility === 'hidden' || +st.opacity === 0) continue;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) continue;
      const fg = parseColor(st.color);
      if (!fg || fg[3] < 0.4) continue;
      const bg = visibleBg(el);
      const ratio = contrast(fg, bg.color);
      const fontPx = parseFloat(st.fontSize) || 16;
      const weight = parseInt(st.fontWeight, 10) || 400;
      const large = fontPx >= 24 || (fontPx >= 18.66 && weight >= 700);
      const need = large ? 3 : 4.5;
      if (ratio < need) {
        const key = `${st.color}|${bg.color}|${t.slice(0, 40)}`;
        if (seen.has(key)) continue;
        seen.add(key);
        contrastFails.push({
          text: t.slice(0, 90), ratio: Math.round(ratio * 100) / 100, need, large,
          fg: st.color, bg: `rgba(${bg.color.join(',')})`, bgFrom: bg.from,
          fontSize: st.fontSize, fontWeight: st.fontWeight, fontFamily: st.fontFamily.split(',')[0].replace(/"/g, ''),
          selector: el.tagName.toLowerCase() + (el.className ? '.' + String(el.className).trim().split(/\s+/).slice(0, 2).join('.') : '')
        });
      }
    }

    // typography samples
    const typoSel = ['body', 'h1', '.isim h1', '.isim h2', '.sure', '.menu a', '.ara', '.ozet', '.manset h2', '.manset .ozet', '.govde', '.govde p', '.yazi h1', '.yazi-ozet', '.bant', '.bant-ad', '.abone-dugme', '.devam', '#cerez-bandi', '#cerez-bandi button', '.alt-bilgi h2', '.etiket', '.kose .ara .etiket', 'button.konu', 'button.konu small', '.vbaslik'];
    const typo = {};
    for (const sel of typoSel) {
      const el = document.querySelector(sel);
      if (!el) continue;
      const st = getComputedStyle(el);
      typo[sel] = {
        fontFamily: st.fontFamily, fontSize: st.fontSize, lineHeight: st.lineHeight, fontWeight: st.fontWeight,
        letterSpacing: st.letterSpacing, color: st.color, width: Math.round(el.getBoundingClientRect().width)
      };
    }

    // above-the-fold text
    const foldText = [];
    for (const el of document.querySelectorAll('h1,h2,h3,p,a,.sure,.bant,nav')) {
      const r = el.getBoundingClientRect();
      if (r.bottom > 0 && r.top < vh && r.height > 8 && (el.innerText || '').trim()) {
        if (el.closest('nav') && el.tagName !== 'NAV') continue;
        foldText.push({ tag: el.tagName, text: (el.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 120), top: Math.round(r.top), bottom: Math.round(r.bottom) });
        if (foldText.length > 25) break;
      }
    }

    const cerez = document.getElementById('cerez-bandi');
    const cerezBox = cerez ? cerez.getBoundingClientRect() : null;
    const hatirlatma = document.querySelector('.hatirlatma');
    const menu = document.querySelector('.menu');
    const menuBox = menu ? { scrollWidth: menu.scrollWidth, clientWidth: menu.clientWidth, overflow: menu.scrollWidth - menu.clientWidth } : null;

    const tabs = [...document.querySelectorAll('[role="tab"]')].map((t) => ({
      text: (t.innerText || '').trim(), selected: t.getAttribute('aria-selected'), tabIndex: t.tabIndex,
      controls: t.getAttribute('aria-controls'), id: t.id, h: Math.round(t.getBoundingClientRect().height),
      small: (t.querySelector('small') && getComputedStyle(t.querySelector('small')).fontSize) || null
    }));

    const hiddens = [...document.querySelectorAll('[hidden]')].map((el) => ({ id: el.id, class: el.className, text: (el.innerText || '').trim().slice(0, 80) }));

    const forms = [...document.querySelectorAll('form')].map((f) => ({
      id: f.id, labels: [...f.querySelectorAll('label')].map((l) => l.textContent.trim().slice(0, 60)),
      inputs: [...f.querySelectorAll('input,textarea,select')].map((i) => ({
        name: i.name || i.id, type: i.type, label: i.labels && i.labels[0] ? i.labels[0].textContent.trim() : null,
        aria: i.getAttribute('aria-label'), required: i.required
      }))
    }));

    // first viewport occupancy
    const mast = document.querySelector('.kunye, header.kunye');
    const navBar = document.querySelector('.kunye-alt');
    const manset = document.querySelector('.manset, .yazi h1, .arsiv h1, h1');
    const layout = {
      mastBottom: mast ? Math.round(mast.getBoundingClientRect().bottom) : null,
      navBottom: navBar ? Math.round(navBar.getBoundingClientRect().bottom) : null,
      mansetTop: manset ? Math.round(manset.getBoundingClientRect().top) : null,
      viewport: { vw, vh, docW, docH, overflowX: docW > vw + 2 }
    };

    return {
      title: document.title, url: location.href, lang: document.documentElement.lang,
      layout, headings, landmarks, skip, firstFocusable: firstFocusable ? (firstFocusable.tagName + ' ' + (firstFocusable.innerText || firstFocusable.getAttribute('href') || '').slice(0, 80)) : null,
      imgs, iframes, smallTargets: targets, smallTargetCount: targets.length, contrastFails,
      typo, foldText, cerez: cerezBox ? { h: Math.round(cerezBox.height), bottom: Math.round(cerezBox.bottom), visible: cerezBox.height > 0 } : null,
      hatirlatma: hatirlatma ? { hidden: hatirlatma.hasAttribute('hidden'), text: (hatirlatma.innerText || '').trim().slice(0, 160) } : null,
      menuBox, tabs, hiddens, forms,
      videoCount: document.querySelectorAll('#videolar li, .video-liste li').length,
      videoPlayer: !!document.querySelector('#son-video iframe, .oynatici iframe'),
      bodyFont: getComputedStyle(document.body).fontFamily,
      govdeFont: (document.querySelector('.govde') && getComputedStyle(document.querySelector('.govde')).fontFamily) || null
    };
  });
}

async function performanceInfo(page) {
  return page.evaluate(() => {
    const nav = performance.getEntriesByType('navigation')[0];
    const res = performance.getEntriesByType('resource');
    const byType = {};
    let total = 0;
    for (const r of res) {
      const t = r.initiatorType || 'other';
      if (!byType[t]) byType[t] = { count: 0, transfer: 0, size: 0 };
      byType[t].count++;
      byType[t].transfer += r.transferSize || 0;
      byType[t].size += r.decodedBodySize || 0;
      total += r.transferSize || 0;
    }
    const fonts = res.filter((r) => /font|woff|googleapis|gstatic|css2\?family/i.test(r.name)).map((r) => ({
      name: r.name.slice(0, 160), transfer: r.transferSize, dur: Math.round(r.duration)
    }));
    const imgs = res.filter((r) => r.initiatorType === 'img' || /\.(jpg|jpeg|png|webp|gif|svg)/i.test(r.name)).map((r) => ({
      name: r.name.slice(0, 160), transfer: r.transferSize, size: r.decodedBodySize, dur: Math.round(r.duration)
    })).sort((a, b) => (b.transfer || 0) - (a.transfer || 0)).slice(0, 15);
    const lcp = performance.getEntriesByType('largest-contentful-paint').slice(-1)[0];
    return {
      ttfb: nav && Math.round(nav.responseStart),
      domContentLoaded: nav && Math.round(nav.domContentLoadedEventEnd),
      load: nav && Math.round(nav.loadEventEnd),
      transferTotal: total,
      byType,
      fonts,
      imgs,
      resourceCount: res.length,
      lcp: lcp ? { t: Math.round(lcp.startTime), size: lcp.size, url: (lcp.url || '').slice(0, 160) } : null
    };
  });
}

async function shotElement(page, sel, dest) {
  const el = await page.$(sel);
  if (!el) return false;
  try {
    await el.screenshot({ path: dest, type: 'png' });
    return true;
  } catch (e) {
    return false;
  }
}

async function runViewport(browser, width, height, tag, colorScheme) {
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: 2, isMobile: width < 700, hasTouch: width < 700 });
  await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: colorScheme }]);
  // fresh cookie banner
  const client = await page.target().createCDPSession();
  await client.send('Network.clearBrowserCookies');
  await page.evaluateOnNewDocument(() => { try { localStorage.clear(); } catch (e) {} });

  const results = {};
  for (const p of PAGES) {
    const prefix = `${p.id}-${tag}${colorScheme === 'dark' ? '-dark' : ''}`;
    const started = Date.now();
    let status = null;
    page.removeAllListeners('response');
    page.on('response', (res) => {
      if (res.url().replace(/\/$/, '') === p.url.replace(/\/$/, '') || res.url() === p.url) {
        status = res.status();
      }
    });
    await page.goto(p.url, { waitUntil: 'networkidle2', timeout: 45000 }).catch((e) => console.error('goto', p.url, e.message));
    await waitReady(page, p.waitExtra);
    const data = await collect(page);
    const perf = await performanceInfo(page);
    data.httpStatus = status;
    data.perf = perf;
    data.colorScheme = colorScheme;
    data.viewportTag = tag;
    data.elapsedMs = Date.now() - started;
    results[p.id] = data;

    // screenshots — above the fold
    await page.screenshot({ path: path.join(SHOTS, `${prefix}-ust.png`), type: 'png', clip: { x: 0, y: 0, width, height } });

    // full page (cap height to avoid insane files)
    const fullH = Math.min(data.layout.viewport.docH, 9000);
    await page.screenshot({
      path: path.join(SHOTS, `${prefix}-tam.png`),
      type: 'png',
      clip: { x: 0, y: 0, width, height: Math.min(fullH, await page.evaluate(() => document.documentElement.scrollHeight)) },
      captureBeyondViewport: true
    });

    if (p.id === 'ana') {
      await shotElement(page, '#youtube', path.join(SHOTS, `${prefix}-videolar.png`));
      await shotElement(page, '#haberler, .akis #haberler', path.join(SHOTS, `${prefix}-haberler.png`));
      await shotElement(page, '.manset, section.giris', path.join(SHOTS, `${prefix}-manset.png`));
      await shotElement(page, '#cerez-bandi', path.join(SHOTS, `${prefix}-cerez.png`));
      await shotElement(page, 'footer, .alt-bilgi', path.join(SHOTS, `${prefix}-altlik.png`));
      await shotElement(page, '.menu, .kunye-alt', path.join(SHOTS, `${prefix}-menu.png`));
      // scroll to form CTA
      await shotElement(page, '#sorun, #sorun-formu', path.join(SHOTS, `${prefix}-form.png`));
    }
    if (p.id === 'yazi') {
      await shotElement(page, '.yazi, article.yazi, main', path.join(SHOTS, `${prefix}-govde.png`));
    }
    if (p.id === 'arsiv') {
      await shotElement(page, 'main', path.join(SHOTS, `${prefix}-liste.png`));
    }
    console.log('done', prefix, 'status', status, 'overflow', data.layout.viewport.overflowX, 'smallTargets', data.smallTargetCount, 'contrast', data.contrastFails.length, 'videos', data.videoCount);
  }

  await page.close();
  return results;
}

(async () => {
  const browser = await puppeteer.launch({
    executablePath: '/usr/bin/google-chrome-stable',
    headless: 'new',
    args: ['--no-sandbox', '--disable-gpu', '--font-render-hinting=none', '--hide-scrollbars']
  });
  try {
    const light1280 = await runViewport(browser, 1280, 800, '1280', 'light');
    const light390 = await runViewport(browser, 390, 844, '390', 'light');
    const dark1280 = await runViewport(browser, 1280, 800, '1280', 'dark');
    const dark390 = await runViewport(browser, 390, 844, '390', 'dark');
    fs.writeFileSync(path.join(MEAS, process.env.OUTJSON||'metrikler.json'), JSON.stringify({ light1280, light390, dark1280, dark390, capturedAt: new Date().toISOString() }, null, 2));
    console.log('WROTE metrikler.json');
  } finally {
    await browser.close();
  }
})().catch((e) => { console.error(e); process.exit(1); });
