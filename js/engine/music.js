/* ---------- nhạc nền: tự chơi bằng WebAudio, không cần tệp nhạc ----------
   Mỗi bài có đoạn A và B, 8 ô nhịp. Giai điệu viết bằng bậc âm trong gam: 0 là chủ âm, 7 là quãng tám (a = 10 ... e = 14), "-" là ngân, "." là nghỉ.
   Cứ chơi A, A, B rồi một đoạn 8 ô chỉ có nền cho tai nghỉ. */
const GAM = { major: [0, 2, 4, 5, 7, 9, 11], minor: [0, 2, 3, 5, 7, 8, 10], dorian: [0, 2, 3, 5, 7, 9, 10], mixo: [0, 2, 4, 5, 7, 9, 10], phryg: [0, 1, 4, 5, 7, 8, 10], harm: [0, 2, 3, 5, 7, 8, 11], hira: [0, 2, 3, 3, 7, 8, 8], oan: [0, 2, 4, 5, 7, 9, 9] };
const SONGS = {
  menu: { bpm: 84, key: 60, gam: 'major', type: 'triangle', v: .1, arp: '0.2.4.2.', bass: '0...4...', k: 'x...............', s: '................', h: '........x.......',
    A: [[0, 5, 3, 4, 0, 5, 3, 4], '4-5-4-2- 5-4-2--- 5-7-5-4- 4-2-1--- 4-5-7-9- 9-8-7-5- 5-4-5-7- 8-------'], B: [[5, 3, 0, 4, 5, 3, 4, 0], '9---7-5- 7---5--- 4-5-7-4- 4---1--- 9-b-9-7- a-9-7-5- 8-9-8-6- 7-------'] },
  shop: { bpm: 108, key: 65, gam: 'major', type: 'triangle', v: .085, arp: '.2.4.2.4', bass: '0..04.0.', k: 'x.......x.......', s: '....x.......x...', h: '..x...x...x...x.',
    A: [[0, 3, 0, 4, 0, 3, 4, 0], '0.2.4.2. 5.3.5... 4.2.0.2. 1.4.6... 7.4.2.4. 5.7.5.3. 4.6.8.6. 7...7...'], B: [[5, 5, 3, 3, 1, 4, 0, 0], '9.7.5.7. 9...7... a.9.7.5. 5...7... 8.5.3.5. 6.8.b... 9.7.4.2. 0...7...'] },
  drum: { bpm: 132, key: 57, gam: 'minor', type: 'square', v: .036, arp: '0.4.7.4.', bass: '0..00.7.', k: 'x..x..x...x.....', s: '....x.......x..x', h: 'x.x.x.x.x.x.x.x.',
    A: [[0, 0, 6, 6, 0, 0, 5, 6], '7..7b.97 b.9.7... 8..8a.86 8.a.6... 7..7b.9b e.b.9.7. 9..7c.97 a.8.6.8.'], B: [[3, 3, 0, 0, 5, 6, 0, 0], 'a..ac.a7 a.7.5... 9..9b.97 b.9.7... c..c9.7. a.8.d... e..b9.7. 7...7.7.'] },
  fjord: { bpm: 120, key: 62, gam: 'dorian', type: 'square', v: .034, arp: '0.2.4.2.', bass: '0...0.4.', k: 'x.......x.x.....', s: '....x.......x...', h: 'x...x...x...x.x.',
    A: [[0, 0, 6, 6, 3, 3, 0, 4], '0-2-4--- 4-3-2-0- 6---8--- 8-6-3-1- 7---5-3- 5-7-a--- 9-7-4-2- 4---1---'], B: [[0, 6, 3, 4, 0, 6, 3, 0], 'b---9-7- a---8-6- a-9-7-5- 8---b--- e---b-9- d-c-a-8- c-a-7-5- 7-------'] },
  sands: { bpm: 124, key: 62, gam: 'phryg', type: 'square', v: .034, arp: '0..4..7.', bass: '0..0.04.', k: 'x.....x.x.......', s: '....x.....x.x...', h: 'x.xxx.x.x.xxx.x.',
    A: [[0, 0, 1, 1, 0, 0, 6, 0], '4.54.3.2 0.12.1.0 5.65.4.3 1.23.2.1 7.89.8.7 4.54.2.0 6.87.6.5 4...0...'], B: [[3, 3, 0, 0, 1, 1, 0, 0], '7.65.3.5 a.97.5.3 9.87.4.2 4.54.2.1 8.a9.8.5 8.75.3.1 0.12.4.7 7...7...'] },
  crater: { bpm: 140, key: 55, gam: 'minor', type: 'sawtooth', v: .034, arp: '0.7.4.7.', bass: '00.000.7', k: 'x...x...x...x...', s: '....x.......x...', h: '..x...x...x...x.',
    A: [[0, 0, 5, 6, 0, 0, 3, 4], '0.030.43 2.220.2. 5.559.7. 8.886.4. 7.7b7.97 9.772.4. a.7.5.7. 8.6.4.8.'], B: [[5, 6, 0, 0, 5, 6, 3, 4], 'c...9.7. d...a.8. e.d.b.9. b...7... 9.7.c.9. a.8.d.a. a.c.e.c. d...b...'] },
  lagoon: { bpm: 118, key: 62, gam: 'mixo', type: 'square', v: .032, arp: '0247.742', bass: '0...4.0.', k: 'x.......x.......', s: '......x.......x.', h: 'x..x..x.x..x..x.',
    A: [[0, 6, 3, 0, 0, 6, 3, 4], '4-2-4-5- 6-5-3-1- 3-5-7-5- 4---2--- 4-2-4-7- 8-7-6-3- 5-3-5-7- 8---4---'], B: [[5, 3, 0, 4, 5, 3, 6, 0], '9-9-7-5- a-9-7-5- 9-7-4-2- 4-6-8--- 9-b-c-9- a---7--- 8-a-d-a- 7-------'] },
  sky: { bpm: 126, key: 60, gam: 'dorian', type: 'square', v: .032, arp: '0.4.7.42', bass: '0.0.4.0.', k: 'x..x....x..x....', s: '....x..x....x.xx', h: 'x.xxx.x.x.xxx.x.',
    A: [[0, 0, 3, 3, 0, 0, 6, 0], '4.4.7-6. 4.2.0-2. 3.5.7-5. 3.5.7-a. b.9.7-9. 7.4.2-4. 6.8.a-8. 7---4---'], B: [[5, 3, 0, 4, 5, 3, 6, 0], 'c-9-7-9- a-7-5-7- 9.b.9.7. 8-6-4-6- c.c.9-7. a.a.c-a. 8-a-d-a- b---7---'] },
  vault: { bpm: 122, key: 59, gam: 'harm', type: 'square', v: .032, arp: '0.24.4.2', bass: '0..0..4.', k: 'x..x..x.x..x..x.', s: '....x.....x.x...', h: 'x.xxx.xxx.xxx.x.',
    A: [[0, 0, 5, 4, 0, 0, 4, 0], '0.123.2. 4.543.1. 5.6.5.4. 4-3-4--- 7.876.5. 4.543.2. 4.6.8.6. 7---4---'], B: [[3, 3, 0, 0, 5, 4, 4, 0], 'a.9.a.c. a-9-7--- 7.8.9.b. 9-8-7--- c.b.a.9. b-a-9-8- 8.6.4.6. 7---0---'] },
  woods: { bpm: 128, key: 57, gam: 'minor', type: 'square', v: .032, arp: '0.4.2.4.', bass: '0...4...', k: 'x...x...x...x...', s: '..x...x...x...x.', h: '....x.......x.xx',
    A: [[0, 0, 4, 0, 3, 0, 4, 0], '4.4.2.4. 5.4.2--- 3.3.1.3. 4.2.0--- 5.5.3.5. 7.5.4.2. 3.4.1.b. 0---0...'], B: [[3, 3, 0, 0, 6, 6, 4, 0], 'a.a.9.a. c.a.7--- 9.9.7.9. b.9.7--- 8.a.d.c. b.a.8.6. 8.7.6.4. 7---7...'] },
  torii: { bpm: 112, key: 62, gam: 'hira', type: 'triangle', v: .085, arp: '0.4.2.4.', bass: '0.....4.', k: 'x.....x.........', s: '........x.....x.', h: 'x...x...x...x.x.',
    A: [[0, 0, 4, 0, 5, 4, 0, 0], '4---5-4- 2-1-0--- 4-5-7--- 5-4-2--- 9---8-7- 5-4-5--- 2-4-2-1- 0-------'], B: [[5, 5, 4, 4, 0, 0, 4, 0], '7-9-b--- 9-8-7--- 8---7-5- 4---5--- 7-5-4-2- 1-2-4--- 5-4-2-1- 0-------'] },
  court: { bpm: 130, key: 57, gam: 'harm', type: 'triangle', v: .085, arp: '0.4.2.4.', bass: '0..4.0.4', k: 'x.....x.x.....x.', s: '....x.......x...', h: 'x.x.xxx.x.x.xxx.',
    A: [[0, 0, 3, 4, 0, 5, 4, 0], '4-7-6-7- 4-2-0--- 3-5-7-5- 4-6-8--- 7-9-b-9- 7-5-3--- 4-3-2-1- 0-------'], B: [[3, 3, 0, 0, 5, 3, 4, 4], 'a-9-a-c- a-7-5--- 9-8-9-b- 9-7-4--- 7-9-c-9- 8-7-5--- 6-8-b-8- 4-------'] },
  splash: { bpm: 126, key: 62, gam: 'oan', type: 'square', v: .034, arp: '0.4.2.4.', bass: '0..0.04.', k: 'x..x..x.x..x....', s: '....x..x....x.xx', h: 'x.x.x.x.x.x.x.x.',
    A: [[0, 0, 3, 0, 4, 4, 0, 0], '4.45.4.2 0-2-4--- 5.57.5.3 4-2-0--- 1.24.2.1 4-5-8--- 7.75.4.2 4---0---'], B: [[3, 3, 0, 0, 4, 3, 4, 0], 'a.ac.a.7 9-7-5--- 7.79.7.4 5-4-2--- 8.8b.8.6 a-9-7--- 5.42.1.4 7---7...'] },
  loa: { bpm: 118, key: 55, gam: 'oan', type: 'triangle', v: .082, arp: '0.4.2.4.', bass: '0.0.4.0.', k: 'x..x..x...x.x...', s: '....x.....x.x...', h: 'x...x.x.x...x.x.',
    A: [[0, 0, 4, 3, 0, 4, 3, 0], '0-2-4--- 7-5-4-2- 4.45.7-- 5-3-2--- 7-9-b--- 8-7-5-4- 3.35.4.2 0-------'], B: [[3, 4, 0, 0, 3, 4, 0, 0], 'a-9-7-a- b-9-8--- 7.79.b-- 9-7-4--- a-c-a-9- 8-b-9-8- 7-5-4-2- 0---4---'] },
  market: { bpm: 116, key: 60, gam: 'oan', type: 'triangle', v: .08, arp: '0.2.4.2.', bass: '0..03.0.', k: 'x.....x.x.......', s: '....x.......x..x', h: 'x.x.x.x.x.x.x.xx',
    A: [[0, 0, 3, 0, 4, 0, 3, 4], '4.5.4.2. 3-2-0--- 2.3.5.6. 5-3-4--- 7.6.5.4. 5-4-2--- 3.4.2.1. 0---2---'], B: [[3, 3, 0, 0, 4, 4, 0, 0], '7.8.7.5. 8-7-5--- 6.7.5.4. 5-4-2--- 9.8.7.8. 9-7-5--- 7.5.4.2. 0---4---'] },
  boss: { bpm: 152, key: 57, gam: 'harm', type: 'sawtooth', v: .036, arp: '04740474', bass: '0000.007', k: 'x..xx...x..xx...', s: '....x.......x.xx', h: 'x.x.x.x.x.x.x.x.',
    A: [[0, 0, 5, 4, 0, 3, 4, 0], '7.7.b.97 7.6.7.4. c.c.9.7. b.d.b.86 e.e.b.9b a.c.a.75 8.6.b.8. 7...e...'], B: [[3, 3, 0, 0, 4, 4, 0, 4], 'c...a... 7.a.c.a. b...9... 4.7.9.7. d...b... 8.6.4.6. 7.9.b.e. d...8...'] },
};
const noteHz = (s, d) => 440 * 2 ** ((s.key + GAM[s.gam][(d % 7 + 7) % 7] + 12 * Math.floor(d / 7) - 69) / 12);
// Chơi một nốt móc kép thứ i của bài vào đúng lúc t, ra cổng to
function playStep(c, to, s, i, t) {
  const L = 60 / s.bpm / 4, bar = Math.floor(i / 16), pos = i % 16, sec = Math.floor(bar / 8) % 4, P = sec === 2 ? s.B : s.A, b = bar % 8, ch = P[0][b], line = (P.n ||= P[1].split(' '))[b], e = pos >> 1;
  const note = (type, f, at, len, v, cut) => { const o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.value = f; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(v, at + .008); g.gain.exponentialRampToValueAtTime(Math.max(.0004, v * .35), at + len * .7); g.gain.linearRampToValueAtTime(0, at + len); if (cut) { const q = c.createBiquadFilter(); q.type = 'lowpass'; q.frequency.value = cut; o.connect(q).connect(g); } else o.connect(g); g.connect(to); o.start(at); o.stop(at + len + .02); };
  const hit = (f, q, len, v) => { const n = c.createBufferSource(), p = c.createBiquadFilter(), g = c.createGain(); n.buffer = hiss; p.type = 'bandpass'; p.frequency.value = f; p.Q.value = q; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0005, t + len); n.connect(p).connect(g).connect(to); n.start(t, i * .37 % .8); n.stop(t + len); };
  if (pos % 2 === 0) {
    if (sec !== 3 && /[0-9a-e]/.test(line[e])) { let n = 1; while (line[e + n] === '-') n++; const f = noteHz(s, parseInt(line[e], 16)), len = L * 2 * n * .95; note(s.type, f, t, len, s.v, 2600); note(s.type, f, t + L * 3, len * .8, s.v * .28, 1500); } // nốt sau là tiếng vọng
    if (s.bass[e] !== '.') note('triangle', noteHz(s, ch + +s.bass[e] - 14), t, L * 1.8, .16);
    if (s.arp[e] !== '.') note('triangle', noteHz(s, ch + +s.arp[e]), t, L * 1.6, sec === 3 ? .06 : .034);
  }
  if (s.k[pos] === 'x') { const o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(130, t); o.frequency.exponentialRampToValueAtTime(42, t + .11); g.gain.setValueAtTime(.26, t); g.gain.exponentialRampToValueAtTime(.001, t + .14); o.connect(g).connect(to); o.start(t); o.stop(t + .15); }
  if (s.s[pos] === 'x') hit(1700, .7, .11, .13); if (s.h[pos] === 'x') hit(7500, 1.4, .035, pos % 4 ? .05 : .08);
}
// Người chơi nhạc: xếp trước 0,3 giây, đổi bài thì bài cũ nhỏ dần
const DJ = { id: '', i: 0, at: 0, bus: null };
const songNow = () => { if (G.mute || G.quietMusic || G.manual || document.hidden) return ''; if (G.phase === 'fight') return W.lost || W.won ? '' : W.boss ? 'boss' : SONGS[G.run.map] ? G.run.map : 'drum'; return G.phase === 'shop' || G.phase === 'talent' ? 'shop' : 'menu'; };
function spinMusic() {
  if (!ac || ac.state !== 'running') return; const id = songNow(), n = ac.currentTime;
  if (id !== DJ.id) { if (DJ.bus) { const b = DJ.bus; b.gain.cancelScheduledValues(n); b.gain.setTargetAtTime(0, n, .12); setTimeout(() => b.disconnect(), 900); } DJ.id = id; DJ.bus = null; DJ.i = 0; if (id) { DJ.bus = ac.createGain(); DJ.bus.connect(out); DJ.bus.gain.value = 0; DJ.at = n + .12; } }
  if (!DJ.bus) return; DJ.bus.gain.setTargetAtTime((G.phase === 'fight' && G.paused ? .14 : G.phase === 'fight' ? .46 : .6) * musicVol(), n, .15); const s = SONGS[id], L = 60 / s.bpm / 4;
  if (DJ.at < n - .1) DJ.at = n + .05; while (DJ.at < n + .3) playStep(ac, DJ.bus, s, DJ.i++, DJ.at), DJ.at += L;
}
setInterval(spinMusic, 90);
