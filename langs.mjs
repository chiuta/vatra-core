// Limbile familiei (cele 30 de pe chiuta.ro, restul limbilor UE și araba) și încărcarea traducerilor. Apache-2.0 — Alexio.
import { existsSync, readFileSync } from 'node:fs';
export const LANGS = { ro: 'Română', en: 'English', fr: 'Français', it: 'Italiano', es: 'Español', pt: 'Português', de: 'Deutsch', hu: 'Magyar', uk: 'Українська', ru: 'Русский', bg: 'Български', sr: 'Српски', mk: 'Македонски', pl: 'Polski', cs: 'Čeština', sk: 'Slovenčina', hr: 'Hrvatski', sq: 'Shqip', el: 'Ελληνικά', hy: 'Հայերեն', tr: 'Türkçe', crh: 'Qırımtatarca', rmy: 'Romani', rue: 'Русиньскый', yi: 'ייִדיש', eo: 'Esperanto', la: 'Latina', ja: '日本語', ko: '한국어', zh: '中文', da: 'Dansk', nl: 'Nederlands', et: 'Eesti', fi: 'Suomi', ga: 'Gaeilge', lv: 'Latviešu', lt: 'Lietuvių', mt: 'Malti', sl: 'Slovenščina', sv: 'Svenska', ar: 'العربية', id: 'Bahasa Indonesia', hi: 'हिन्दी', fa: 'فارسی', ur: 'اردو', he: 'עברית', sw: 'Kiswahili', bn: 'বাংলা', vi: 'Tiếng Việt', th: 'ไทย', ms: 'Bahasa Melayu', ta: 'தமிழ்', ca: 'Català', nb: 'Norsk', tl: 'Filipino', mr: 'मराठी', te: 'తెలుగు', ne: 'नेपाली', si: 'සිංහල', pa: 'ਪੰਜਾਬੀ', uz: 'Oʻzbekcha', is: 'Íslenska', bs: 'Bosanski', eu: 'Euskara', gl: 'Galego', cy: 'Cymraeg', lb: 'Lëtzebuergesch', ka: 'ქართული', az: 'Azərbaycanca', kk: 'Қазақша', ku: 'Kurdî', ps: 'پښتو', gu: 'ગુજરાતી', kn: 'ಕನ್ನಡ', ml: 'മലയാളം', my: 'မြန်မာ', km: 'ខ្មែរ', am: 'አማርኛ', ha: 'Hausa', yo: 'Yorùbá', zu: 'isiZulu', so: 'Soomaali' };
// <dir>/i18n/<limbă>.json, dacă există
export const extra = (dir, l) => existsSync(`${dir}/i18n/${l}.json`) ? JSON.parse(readFileSync(`${dir}/i18n/${l}.json`, 'utf8')) : null;
export function mergeApp(c, dir) {
  for (const l of Object.keys(LANGS)) {
    const x = extra(dir, l);
    if (!x) continue;
    const { landing, ...own } = x;
    (c.i18n ??= {})[l] = own;
    if (landing) (c.landing ??= {})[l] = landing;
  }
  return c;
}
