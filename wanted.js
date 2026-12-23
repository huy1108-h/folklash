// Wanted: giữa wave có một con quái thường bị truy nã. Nó trâu hơn và bỏ chạy; hạ kịp giờ thì rơi nhiều ngọc và thêm xu.
// Mọi thứ nằm trên chính con quái (want, want0), nên lưu giữa trận không cần gì thêm.
const WANT_T = 13;
function stepWanted(dt) {
  if (W.boss || W.over) return; const wave = G.run.wave;
  if (!W.wantN && wave >= 1 && !isElite(wave) && !omenIs('toads')) { // mỗi wave tối đa một lần, vào lúc nào thì bốc từ đầu wave
    W.wantAt ??= Math.random() < .6 ? rnd(8, Math.max(9, W.t * .5)) : 999;
    if (W.time > W.wantAt && W.t > WANT_T + 2) {
      const p = W.p, L = W.foes.filter(e => !e.dead && !(e.down > 0) && !e.f.elite && !e.f.boss && !e.f.prize && !e.f.steal && !e.f.split && e.id !== 'mochi0' && !e.st && hyp(e.x - p.x, e.y - p.y) > 130).sort((a, b) => hyp(a.x - p.x, a.y - p.y) - hyp(b.x - p.x, b.y - p.y)), e = L[0];
      if (e) { W.wantN = 1; e.want = WANT_T; e.hp = e.hp0 = e.hp0 * 3; e.hp0 = e.hp; toast('Wanted!'); ring(e.x, e.y, 90, '#ffd23f', .5); if (!G.manual) [392, 523, 392, 659].forEach((f, i) => tone(f, f, .12, 'square', .035, i * .1)); }
    }
  }
  for (const e of W.foes) if (e.want && !e.dead && (e.want -= dt) <= 0) { e.dead = true; puff(e.x, e.y, '#e8d0a0', 12); say(e.x, e.y - 34, 'Got away!', '#fff', 1); }
}
// Hướng chạy trốn: tránh người chơi, gần rìa thì men theo rìa
function wantFlee(e, d, ux, uy) {
  const l = hyp(e.x, e.y) || 1, rim = clamp((l - R * .55) / (R * .35), 0, 1), turn = Math.sign(e.x * uy - e.y * ux) || 1;
  e.face = Math.sign(-ux) || 1; return [-ux * (1 - rim) + (e.y / l * turn) * rim - e.x / l * rim * .5, -uy * (1 - rim) + (-e.x / l * turn) * rim - e.y / l * rim * .5, d > 420 ? 45 : 135];
}
function wantFall(e) {
  if (!e.want) return; tally('wanted'); earn(3); S.up(); jolt(6); ring(e.x, e.y, 100, '#ffd23f', .4); say(e.x, e.y - 44, 'Bounty!', '#ffd23f', 1); const n = 6, v = (9 + 3 * G.run.wave) / n;
  for (let i = 0; i < n; i++) W.drops.push({ id: 'ngoc', x: e.x, y: e.y, v, vx: Math.cos(i / n * TAU) * 190, vy: Math.sin(i / n * TAU) * 190, t: 0 });
}
function drawWanted() {
  const e = W.foes.find(e => e.want && !e.dead); if (!e) return; const p = W.p, up = calm ? 0 : Math.sin(W.time * 5) * 3, y = e.y - e.f.size * .62 - 24 + up, q = clamp(e.want / WANT_T, 0, 1), late = e.want < 4;
  cx.save(); cx.lineWidth = 7; cx.strokeStyle = INK; cx.beginPath(); cx.arc(e.x, y, 18, 0, TAU); cx.stroke(); cx.lineWidth = 4; cx.strokeStyle = late ? '#ff5a3c' : '#ffd23f'; cx.beginPath(); cx.arc(e.x, y, 18, -TAU / 4, -TAU / 4 + TAU * q); cx.stroke(); cx.restore(); put('wanted', 32, e.x, y);
  const dx = e.x - p.x, dy = e.y - p.y, d = hyp(dx, dy); if (d < 230) return; // ở xa thì có mũi tên cạnh người chơi
  cx.save(); cx.translate(p.x + dx / d * 74, p.y + dy / d * 74); cx.rotate(Math.atan2(dy, dx)); cx.beginPath(); cx.moveTo(15, 0); cx.lineTo(-9, -12); cx.lineTo(-3, 0); cx.lineTo(-9, 12); cx.closePath(); cx.lineJoin = 'round'; cx.lineWidth = 6; cx.strokeStyle = INK; cx.stroke(); cx.fillStyle = late ? '#ff5a3c' : '#ffd23f'; cx.fill(); cx.restore();
}
ART.wanted = [['#f0dca8', 'M-32 -44L34 -42L32 44L-34 42Z', 7], ['#c8a868', 'M-34 42L-32 26L-18 43ZM34 -42L33 -28L20 -42Z', 0], [INK, 'M-22 -32H22V-23H-22Z', 0], ['#c8321e', el(0, 3, 17), 4], ['#fff3da', el(-6, 1, 5), 0], ['#fff3da', el(6, 1, 5), 0], [INK, el(-5, 2, 2.5), 0], [INK, el(5, 2, 2.5), 0], [INK, 'M-20 28H20V34H-20Z', 0]];
ACH.push({ id: 'wanted', name: 'Bounty Hunter', s: 'Catch 10 wanted monsters', ic: 'wanted', need: 10, val: s => s.wanted, coin: 80 });

/* ---------- trang Records trong Book ---------- */
const favHero = () => { const h = Object.entries(META.st.hw || {}).filter(([k, n]) => CHARS[k] && n > 0).sort((a, b) => b[1] - a[1])[0]; return h ? h[0] : ''; };
function drawRecords() {
  const s = META.st, fav = favHero(), row = (i, name, v) => `<article class="ach rec">${img(i, 80)}<b>${name}</b><em>${v}</em></article>`, n = v => (v || 0).toLocaleString('en-US');
  $('ach').innerHTML = `${bookTop()}${passHTML()}<section class="achs recs">${fav ? `<article class="ach favh">${img(fav, 130)}<div><p>Favorite hero</p><b>${CHARS[fav].name}</b></div><em>${n(s.hw[fav])} waves</em></article>` : ''}${[['riu', 'Runs', n(s.runs)], ['cup', 'Wins', n(s.wins)], ['i_skull', 'Highest Danger won', s.wins ? s.dwin || 0 : '–'], ['k_wind', 'Best endless wave', s.deep ? s.deep : '–'], ['i_as', 'Best Boss Rush', rushBest() ? clock(rushBest()) : s.rushN ? `${s.rushN}/${RUSH.length}` : '–'], ['hia', 'Waves cleared', n(s.waves)], ['i_dmg', 'Monsters defeated', n(s.kills)], ['nhannguu', 'Champions defeated', n(s.minos)], ['wanted', 'Bounties caught', n(s.wanted)], ['toad', 'Golden Toads caught', n(s.toads)], ['past0', 'Own ghosts defeated', n(s.ghosts)], ['jar', 'Clay jars broken', n(s.jars)], ['e_shock', 'Ultimates used', n(s.ults)]].map(a => row(...a)).join('')}</section>`;
}
