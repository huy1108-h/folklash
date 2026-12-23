// Trang phục: đổi màu áo quần tướng ngay lúc vẽ, giữ nguyên màu da và khuôn mặt. Mở bằng cách chơi tướng đó.
const SKINS = [{ name: 'Classic', at: 0 }, { name: 'Remix', at: 15 }, { name: 'Midnight', at: 40 }, { name: 'Golden', gold: 3 }];
const skinOpen = (id, i) => SKINS[i].gold ? !!META.st.gold?.[id] : heroWaves(id) >= SKINS[i].at;
function skinNow(id) { try { const i = store.get().skin?.[id] || 0; return SKINS[i] && ownsHero(id) && skinOpen(id, i) ? i : 0; } catch { return 0; } }
const toHsl = ([r, g, b]) => { r /= 255; g /= 255; b /= 255; const a = Math.max(r, g, b), z = Math.min(r, g, b), d = a - z, l = (a + z) / 2; return [d ? 60 * (a === r ? ((g - b) / d + 6) % 6 : a === g ? (b - r) / d + 2 : (r - g) / d + 4) : 0, d ? d / (1 - Math.abs(2 * l - 1)) : 0, l]; };
const fromHsl = (h, s, l) => { const f = n => { const k = (n + h / 30) % 12, v = l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1)); return Math.round(255 * clamp(v, 0, 1)).toString(16).padStart(2, '0'); }; return '#' + f(0) + f(8) + f(4); };
const tintMemo = {};
function tintOf(id, i) {
  if (!i) return null; const [H, S0, L] = toHsl(h2r(SKIN[id]));
  return c => tintMemo[id + i + c] ||= (() => {
    const [h, s, l] = toHsl(h2r(c)), dh = Math.abs((h - H + 540) % 360 - 180); if (dh < 9 && Math.abs(l - L) < .2 && Math.abs(s - S0) < .3) return c; if (h > 12 && h < 34 && l > .68 && s > .35) return c; // da thì giữ nguyên
    if (i === 1) return s < .12 ? c : fromHsl((h + 155) % 360, s, l);
    if (i === 2) return s > .55 && l > .5 ? fromHsl(186, .8, .66) : l > .8 ? fromHsl(228, .35, .78) : fromHsl(236 + (h % 60) * .5, .34, .13 + l * .42);
    return l < .2 ? fromHsl(28, .5, .2) : fromHsl(38 + l * 14, .88, .26 + l * .56);
  })();
}
function skinChanged(id) { for (const box of [heroCache, urls]) for (const k in box) if (k.startsWith(id)) delete box[k]; for (const k in cache) if (k.startsWith(id)) unshelve(k); }
const skinURL = (id, i) => urls[id + 'skin' + i] ||= heroPix(`${id}@@${i}`).toDataURL();
function openFits() { openPets(drawFits); }
function drawFits() {
  const id = chosen, now = skinNow(id), n = heroWaves(id);
  $('pets').innerHTML = `<div class="card fits"><button class="x" data-act="unpets" aria-label="Close">${XX}</button><h2>Outfits</h2><p>${CHARS[id].name}</p><div class="fitl">${SKINS.map((q, i) => { const on = ownsHero(id) && skinOpen(id, i); return `<button data-fit="${i}" aria-pressed="${i === now}" class="${on ? '' : 'shut'}" ${on ? '' : 'aria-disabled="true"'}><img src="${skinURL(id, i)}" alt=""><b>${q.name}</b>${on ? i === now ? ic('i_check', 'Wearing') : '' : `<span>${ic('i_lock')}${q.gold ? `Win Danger ${q.gold}` : `${Math.min(n, q.at)}/${q.at} waves`}</span>`}</button>`; }).join('')}</div></div>`;
}
function takeFit(i) { const id = chosen; if (!ownsHero(id) || !skinOpen(id, i) || i === skinNow(id)) return; store.set({ skin: { ...store.get().skin, [id]: i } }); skinChanged(id); S.buy(); setStage('pick', id); drawFits(); $('pets').querySelector(`[data-fit="${i}"]`).focus({ preventScroll: true }); }
function stepSkin(dt) { const p = W.p; if (calm || G.manual || (W.glint = (W.glint || 0) - dt) > 0) return; W.glint = .16; if (skinNow(G.run.char) === 3) W.fx.push({ k: 'dot', x: p.x + rnd(-20, 20), y: p.y + rnd(-26, 26), vx: 0, vy: -24, r: rnd(1.5, 3.4), t: .5, c: '#fff2a8' }); }
