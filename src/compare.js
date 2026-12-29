/* VATRA — „atunci și acum”: două fotografii suprapuse, cu glisor. Totul rămâne pe telefon. Apache-2.0 — Alexio. */
'use strict';
globalThis.VatraCompare = (() => {
  // old = adresa fotografiei vechi (sau null: o alege utilizatorul); t = textele aplicației
  function panel(old, t) {
    const el = (tag, cls) => { const e = document.createElement(tag); if (cls) e.className = cls; return e; };
    const box = el('div', 'cmp'), frame = el('div', 'frame'), now = el('img'), then = el('img', 'then'), range = el('input');
    frame.hidden = range.hidden = true; now.alt = t('c_new'); then.alt = t('c_old');
    frame.append(now, then);
    range.type = 'range'; range.min = 0; range.max = 100; range.value = 50; range.setAttribute('aria-label', t('c_slide'));
    range.oninput = () => { then.style.clipPath = `inset(0 ${100 - range.value}% 0 0)`; };
    range.oninput();
    const ready = () => { if (now.getAttribute('src') && then.getAttribute('src')) frame.hidden = range.hidden = false; };
    const pick = (label, img) => {
      const l = el('label', 'pick'), i = el('input');
      i.type = 'file'; i.accept = 'image/*';
      i.onchange = () => { const f = i.files[0]; if (!f) return; if (img.src.startsWith('blob:')) URL.revokeObjectURL(img.src); img.src = URL.createObjectURL(f); ready(); };
      l.append(label, i); return l;
    };
    if (old) then.src = old; else box.append(pick(t('c_old'), then));
    box.append(pick(t('c_new'), now), frame, range);
    return box;
  }
  return { panel };
})();
