'use strict';
/* ================= save transfer: move a journey between copies of the game =================
   COPY CODE turns the journey into a text code; PASTE CODE in another copy loads it.
   Inside Claude only copying and pasting work; elsewhere the code can also be saved as a file. */
const XFER_TAG = 'LW1:';
const inClaude = () => !!(window.claude && window.claude.use);

function saveCode(o) {
  const b = new TextEncoder().encode(JSON.stringify(o)); let bin = '';
  for (let i = 0; i < b.length; i += 0x8000) bin += String.fromCharCode(...b.subarray(i, i + 0x8000));
  return XFER_TAG + btoa(bin);
}
function readCode(txt) {
  let t = String(txt || '').trim(), o;
  if (!t) throw new Error('empty');
  if (t[0] === '{') o = JSON.parse(t);
  else {
    t = t.replace(/^LW1:/i, '').replace(/\s+/g, '');
    const bin = atob(t), b = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) b[i] = bin.charCodeAt(i);
    o = JSON.parse(new TextDecoder().decode(b));
  }
  if (!o || typeof o !== 'object' || !Array.isArray(o.party) || typeof o.map !== 'string' || typeof o.name !== 'string') throw new Error('not a save');
  return o;
}
function saveSummary(o) {
  const place = MAPS[o.map] ? MAPS[o.map].name : 'somewhere', n = o.party.length, best = o.party.reduce((a, m) => Math.max(a, m.lvl || 0), 0);
  return { name: o.name, place, n, best, line: `${o.name} · ${place} · ${n} wildling${n === 1 ? '' : 's'}${best ? ', best Lv' + best : ''}` };
}

/* ---------- the panel (plain page elements over the console, so the code can be selected and pasted) ---------- */
let xferCss = false;
function xferStyle() {
  if (xferCss) return; xferCss = true;
  const s = document.createElement('style');
  s.textContent = `
#xfer{position:fixed;inset:0;z-index:50;display:flex;align-items:center;justify-content:center;padding:16px;background:#0d211dd9;-webkit-user-select:text;user-select:text;-webkit-touch-callout:default}
#xfer .xp{width:min(100%,420px);max-height:100%;overflow:auto;background:#fbf3df;color:#2b2338;border:3px solid #2b2338;border-radius:10px;padding:16px;box-shadow:0 6px 0 #0006;font:15px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif}
#xfer h2{margin:0 0 10px;font:14px/1.3 "Press Start 2P",monospace}
#xfer p{margin:0 0 10px}
#xfer .xs{font-weight:700}
#xfer textarea{display:block;width:100%;height:118px;margin:0 0 8px;resize:vertical;font:16px/1.3 ui-monospace,Menlo,Consolas,monospace;color:#2b2338;background:#fff;border:2px solid #8c8299;border-radius:6px;padding:8px;word-break:break-all}
#xfer .xm{min-height:1.45em;font-weight:600;color:#a0402a}
#xfer .xm.ok{color:#2f7a3a}
#xfer .xb{display:flex;flex-wrap:wrap;gap:8px}
#xfer button{flex:1 1 auto;min-height:44px;padding:0 14px;border:0;border-radius:22px;background:#8c8299;color:#fff6e6;font:10px/1 "Press Start 2P",monospace;box-shadow:0 3px 0 #0004;cursor:pointer}
#xfer button.go{background:#e8693a}
#xfer button:focus-visible,#xfer textarea:focus-visible{outline:3px solid #ffd58a;outline-offset:2px}`;
  document.head.appendChild(s);
}
// mode 'out': show a code to copy. mode 'in': resolves with the save the player pasted, or null
function xferPanel(mode, code, summary) {
  xferStyle();
  return new Promise(done => {
    const wrap = document.createElement('div'); wrap.id = 'xfer'; wrap.setAttribute('role', 'dialog'); wrap.setAttribute('aria-modal', 'true');
    const box = document.createElement('div'); box.className = 'xp'; wrap.appendChild(box);
    const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; box.appendChild(e); return e; };
    el('h2', null, mode === 'out' ? 'Save code' : 'Paste a save code');
    if (mode === 'out') {
      el('p', 'xs', summary);
      el('p', null, 'Copy this code. Then, in the other copy of Lantern Wilds, choose TRANSFER and PASTE CODE.');
    } else el('p', null, 'Paste the code you copied from another copy of Lantern Wilds' + (inClaude() ? '.' : ', or open a saved code file.'));
    const ta = el('textarea'); ta.spellcheck = false; ta.autocapitalize = 'off'; ta.setAttribute('autocorrect', 'off'); ta.setAttribute('aria-label', 'Save code');
    if (mode === 'out') { ta.readOnly = true; ta.value = code; } else ta.placeholder = 'LW1:...';
    const msg = el('p', 'xm'); msg.setAttribute('aria-live', 'polite');
    const say2 = (t, ok) => { msg.textContent = t; msg.className = 'xm' + (ok ? ' ok' : ''); };
    const row = el('div', 'xb');
    const btn = (label, go, fn) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = label; if (go) b.className = 'go'; b.addEventListener('click', fn); row.appendChild(b); return b; };
    const close = v => { wrap.remove(); removeEventListener('keydown', esc, true); scr.focus({ preventScroll: true }); done(v); };
    const esc = e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(null); } };
    addEventListener('keydown', esc, true);
    if (mode === 'out') {
      btn('Copy', true, async () => {
        try { await navigator.clipboard.writeText(code); say2('Copied!', true); return; } catch (e) {}
        ta.focus(); ta.select(); ta.setSelectionRange(0, code.length);
        let ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
        say2(ok ? 'Copied!' : 'Select all of the code above and copy it.', ok);
      });
      if (!inClaude()) btn('Save file', false, () => {
        const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([code], { type: 'text/plain' }));
        a.download = 'LanternWilds-' + String(summary).split(' ')[0].replace(/[^A-Za-z-]/g, '') + '-save.txt';
        document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); say2('Saved the code as a file.', true);
      });
      btn('Done', false, () => close(null));
      ta.addEventListener('focus', () => ta.select());
    } else {
      let parsed = null;
      const check = () => { parsed = null; if (!ta.value.trim()) { say2(''); return; } try { parsed = readCode(ta.value); say2('Found ' + saveSummary(parsed).line + '.', true); } catch (e) { say2("That isn't a whole save code yet. Make sure you copied all of it."); } };
      ta.addEventListener('input', check);
      if (!inClaude() && navigator.clipboard && navigator.clipboard.readText) btn('Paste', false, async () => { try { ta.value = await navigator.clipboard.readText(); check(); } catch (e) { say2('Press and hold in the box, then choose Paste.'); } });
      const fi = document.createElement('input'); fi.type = 'file'; fi.accept = '.txt,.json,text/plain,application/json'; fi.hidden = true; box.appendChild(fi);
      fi.addEventListener('change', async () => { const f = fi.files && fi.files[0]; if (!f) return; try { ta.value = (await f.text()).trim(); check(); } catch (e) { say2("That file couldn't be read."); } fi.value = ''; });
      btn('Open file', false, () => fi.click());
      btn('Load', true, () => { check(); if (parsed) close(parsed); else if (!ta.value.trim()) say2('Paste a code first.'); });
      btn('Cancel', false, () => close(null));
    }
    document.body.appendChild(wrap);
    if (mode === 'in') ta.focus({ preventScroll: true }); else box.querySelector('button').focus({ preventScroll: true });
  });
}

/* ---------- the flow, from the title screen or the pause menu ---------- */
async function transferMenu(from) {
  const have = from === 'pause' ? !!S : !!Store.best();
  const ch = have ? ['COPY CODE', 'PASTE CODE', 'BACK'] : ['PASTE CODE', 'BACK'];
  const r = await ask('Move your journey to another copy of the game. Copy a code here, then paste it there.', ch);
  const pick = ch[r];
  if (pick === 'COPY CODE') {
    let o;
    if (from === 'pause') { saveGame(); o = capture(); } else o = Store.best();
    await xferPanel('out', saveCode(o), saveSummary(o).line);
    if (from === 'pause') await say('{P} saved the journey too, so both copies match.');
    return;
  }
  if (pick !== 'PASTE CODE') return;
  const o = await xferPanel('in');
  if (!o) return;
  const m = saveSummary(o);
  const yes = await ask(`Load ${m.name}'s journey? ${m.place}, ${m.n} wildling${m.n === 1 ? '' : 's'}. It replaces the journey on this device.`, ['YES', 'NO']);
  if (yes !== 0) return;
  o.t = Date.now(); Store.write(o);
  Snd.jingle('heal');
  await fade(1, 400);
  while (G.scenes.length) pop(topS());
  S = loadSave(Store.local); enterWorld();
  await fade(0, 400);
  await say(`Welcome back, ${S.name}! Your journey has been loaded.`);
}
