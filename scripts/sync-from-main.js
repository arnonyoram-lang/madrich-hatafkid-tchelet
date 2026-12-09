// מעתיק את התוכן מהאתר הקיים ("מדריך התפקיד") לגרסת התכלת, ומחיל את התיקונים של הגרסה הזו בראש כל עמוד.
// באתר הקיים רק קוראים — לא כותבים לשם שום דבר. מריצים רק כשיורם מבקש להעביר שינויי תוכן לגרסה הזו:
//   node scripts/sync-from-main.js
// מה לא מועתק: קובצי העיצוב (css/style.css, css/demo.css), תמונת השיתוף (images/og.png) וקובצי ההסבר — הם של הגרסה הזו.
const fs = require('fs');
const path = require('path');

const DST = path.resolve(__dirname, '..');
const SRC = path.resolve(DST, '..', 'מדריך התפקיד');
const MAIN = 'https://arnonyoram-lang.github.io/madrich-hatafkid/';
const SITE = 'https://arnonyoram-lang.github.io/madrich-hatafkid-tchelet/';
const CSS_V = 't1'; // גרסת המטמון של קובצי העיצוב של גרסת התכלת — להעלות אחרי כל שינוי ב-CSS

const PAGES = ['index.html', 'privacy.html', 'accessibility.html', 'demo.html'];
const FILES = ['js/main.js', 'js/demo.js'];
const KEEP_OURS = new Set(['og.png']);

if (!fs.existsSync(path.join(SRC, 'index.html'))) throw new Error('לא נמצא האתר הקיים ב-' + SRC);

// תיקון שחייב לחול בדיוק כך — אם הראש של העמוד במקור השתנה, עוצרים במקום לשבור בשקט
function must(html, re, to, page, what, optional) {
  const n = (html.match(new RegExp(re.source, re.flags.includes('g') ? re.flags : re.flags + 'g')) || []).length;
  if (!n && !optional) throw new Error(page + ': לא נמצא ' + what);
  return html.replace(re, to);
}

function patch(html, page) {
  html = must(html, /<meta charset="utf-8">/, '<meta charset="utf-8">\n<meta name="robots" content="noindex">', page, 'meta charset');
  html = must(html, /<meta name="theme-color" content="[^"]*">/, '<meta name="theme-color" content="#ffffff">', page, 'theme-color');
  html = must(html, /(<meta property="og:(?:url|image)" content=")https:\/\/arnonyoram-lang\.github\.io\/madrich-hatafkid\//g, '$1' + SITE, page, 'og', true);
  html = must(html, /css\/(style|demo)\.css\?v=[\w.]+/g, 'css/$1.css?v=' + CSS_V, page, 'קישור ל-CSS');
  if (html.includes('madrich-hatafkid-tchelet/') && !html.includes(MAIN)) throw new Error(page + ': הקישור הקנוני לאתר הקיים נעלם');
  return html;
}

const out = [];
for (const p of PAGES) {
  const html = fs.readFileSync(path.join(SRC, p), 'utf8');
  fs.writeFileSync(path.join(DST, p), patch(html, p));
  out.push(p);
}
for (const f of FILES) {
  fs.mkdirSync(path.dirname(path.join(DST, f)), { recursive: true });
  fs.copyFileSync(path.join(SRC, f), path.join(DST, f));
  out.push(f);
}
fs.mkdirSync(path.join(DST, 'images'), { recursive: true });
for (const f of fs.readdirSync(path.join(SRC, 'images'))) {
  if (KEEP_OURS.has(f)) continue;
  fs.copyFileSync(path.join(SRC, 'images', f), path.join(DST, 'images', f));
  out.push('images/' + f);
}
console.log('הועתקו ' + out.length + ' קבצים מהאתר הקיים:\n' + out.join('\n'));
