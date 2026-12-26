// Số liệu cân bằng. Muốn thêm nhân vật, vũ khí, kỹ năng hay đồ thì bắt đầu ở đây. Chữ hiện trong game là tiếng Anh.
const CFG = {
  waves: [25, 25, 30, 30, 35, 35, 40, 40],
  spawn: w => 1.5 + .36 * w, hp: w => 1 + .42 * w + .16 * Math.max(0, w - 3) + .25 * Math.max(0, w - 2), dmg: w => 1.1 + .155 * w + .07 * Math.max(0, w - 3), // từ wave 5 có bảo vật nên quái dày hơn
  baseHp: 60, heart: .009, heartHp: 5,       // máu gốc; tỉ lệ rơi tim và mỗi tim hồi bao nhiêu
  talentAt: [2, 5],                         // hết wave 2 và wave 5 thì chọn tài năng riêng, các wave khác chọn kỹ năng
  rest: .3, patch: .2, patchPrice: (w, n) => Math.round((10 + 4 * w) * (1 + .6 * n)), // nghỉ thay vì học kỹ năng; mua hồi máu trong shop
  R: 620, maxFoes: 95, bossHp: 41000,
  lvDmg: [1, 1.6, 2.5, 4, 6], lvCd: [1, .93, .86, .78, .69], lvPrice: [1, 2.1, 4.2, 8, 11],
};

// Độ khó: mỗi bậc thêm một thứ và giữ luôn các bậc dưới. Thắng bậc này thì mở bậc sau. Mỗi bậc +25% xu.
const DANGER = [['Normal', 'i_check'], ['Tougher monsters', 'timmau'], ['Monsters hit harder', 'i_dmg'], ['Bigger crowds', 'cuongthi'], ['Twice the champions, and bosses take an encore', 'nhannguu'], ['Two bosses at once', 'i_skull']];

// Điềm báo: vài wave có luật riêng, báo trước trong shop để còn tính. gem: hệ số ngọc.
const OMENS = {
  moon: { name: 'Blood Moon', s: 'Faster monsters, +50% gems', ic: 'o_moon', gem: 1.5 },
  toads: { name: 'Golden Toads', s: 'Catch them before they hop away', ic: 'toad' },
  wisps: { name: 'Small Fry', s: 'Only little ones, but so many', ic: 'matroi' },
  ogres: { name: 'Large Order', s: 'Few guests, all of them huge', ic: 'chantinh', gem: 1.4 },
  stars: { name: 'Falling Stars', s: 'Stars hurt everyone they hit', ic: 'o_star', gem: 1.2 },
  fog: { name: 'Thick Fog', s: 'You cannot see far, +40% gems', ic: 'o_fog', gem: 1.4 },
  feast: { name: 'Lantern Festival', s: 'Monsters drop a lot of hearts', ic: 'den' },
};

// st: chỉ số cộng sẵn. k: thông số của nội tại (tài năng sẽ sửa các số này).
const CHARS = {
  giong: { name: 'Sprout', s: 'Grows stronger every wave', ic: 'i_up', from: 'Vietnam', gun: 'tre', perk: 'Giant in the Making', desc: 'After every wave: +4% damage, +3 max HP and a bigger body.', bad: 'Starts with −16% damage.',
    st: { dmg: -.16, hp: 4 }, k: { grow: .04, growHp: 3, trail: 0 }, tal: [
      ['Seven Pots of Rice', 'Grow twice as fast', { k: { grow: .04, growHp: 3 } }, 'i_up'], ['Horse Power', 'Leave a trail of fire', { k: { trail: 1 } }, 'hoama'], ['Uprooted Bamboo', '+25% range, +10% damage', { st: { range: .25, dmg: .1 } }, 'tre']] },
  tam: { name: 'Rebloom', s: 'Comes back to life twice', ic: 'timmau', from: 'Vietnam', gun: 'nonla', perk: 'Reborn', desc: 'Revives twice per run with 40% HP. Each revival gives +10% damage.', bad: '−20 max HP.',
    st: { hp: -20, as: .15 }, k: { back: .4, lives: 2, revenge: .1, blast: 0 }, tal: [
      ['Another Life', '2 more revivals', { k: { lives: 2 } }, 'timmau'], ['Golden Apple', 'Regain 0.5 HP per second', { st: { regen: .5 } }, 'i_regen'], ['Vengeance', 'Explode on revival, hit harder', { k: { revenge: .25, blast: 1 } }, 'i_dmg']] },
  thachsanh: { name: 'Strumjack', s: 'His lute freezes enemies', ic: 'dan', from: 'Vietnam', gun: 'riu', perk: 'Chill Music', desc: 'Every 5 seconds he plays the lute and freezes nearby enemies. Frozen enemies take 50% more damage. Bosses cannot freeze, but take 25% more for 3 seconds.', bad: '−5% move speed.',
    st: { spd: -.05, hp: 20, dmg: .2 }, k: { song: 5, songR: 215, songT: 1.7, songHeal: 0 }, tal: [
      ['Restless Strings', 'Play much more often', { k: { song: -1.7 } }, 'dan'], ['Heard at the Palace', '50% wider song', { k: { songR: 115 } }, 'i_range'], ['Bottomless Rice Pot', 'Each song heals 2 HP', { k: { songHeal: 2 } }, 'pho']] },
  samurai: { name: 'Stillblade', s: 'Stand still, then strike ×3', ic: 'katana', from: 'Japan', gun: 'katana', perk: 'Quick Draw', desc: 'Stand still for 0.7 seconds, then attack: every hit in the next half second is a sure ×3 crit.', bad: '−5% move speed.',
    st: { spd: -.05, hp: 26, dmg: .13 }, k: { still: .7, iai: 3, calm: 0 }, tal: [
      ['Meditation', 'Charge twice as fast', { k: { still: -.35 } }, 'i_as'], ['One Cut', 'Charged hits deal ×5', { k: { iai: 2 } }, 'katana'], ['Still as a Mountain', 'Half damage while standing still', { k: { calm: 1 } }, 'i_armor']] },
  viking: { name: 'Grudgebeard', s: 'Attacks faster when hurt', ic: 'i_as', ex: [['i_regen', 'no regen']], from: 'Scandinavia', gun: 'riu', perk: 'Berserk', desc: 'The more HP he is missing, the faster he attacks, up to +90%.', bad: 'Cannot regenerate HP over time.',
    st: { hp: 14 }, k: { rage: .9, rageDmg: 0, wall: 0, noRegen: 1 }, tal: [
      ['Blood Drunk', 'Hit harder when hurt', { k: { rageDmg: .6 } }, 'i_dmg'], ['Honey Mead', '8% chance to heal on kill', { st: { leech: .08 } }, 'i_regen'], ['Never Step Back', '+5 armor below half HP', { k: { wall: 5 } }, 'i_armor']] },
  caoboi: { name: 'Sixshot', s: 'Every 6th shot deals ×2.5', ic: 'sung', ex: [['katana', '−30%']], from: 'Wild West', gun: 'sung', perk: 'Sixth Shot', desc: 'Every sixth shot deals ×2.5 damage.', bad: 'Melee weapons deal 30% less.',
    st: { dmg: .05 }, k: { six: 6, sixMul: 2.5, pierce: 0, melee: -.3 }, tal: [
      ['Custom Cylinder', 'Every 4th shot instead', { k: { six: -2 } }, 'sung'], ['Through the Apple', 'Shots pierce 1 more enemy', { k: { pierce: 1 } }, 'ten'], ['Bounty', '+35% gems', { st: { cash: .35 } }, 'ngoc']] },
  xacuop: { name: 'Swarmhotep', s: 'The dead become scarabs', ic: 'bohung', from: 'Egypt', gun: 'bohung', perk: 'Scarab Army', desc: 'Every kill has a 30% chance to become a scarab that hunts other enemies. Hitting a boss raises them too.', bad: '−8% move speed.',
    st: { spd: -.08, hp: 16 }, k: { swarm: .3, swarmDmg: 18, curse: 0 }, tal: [
      ['Swarm', 'Twice as many scarabs', { k: { swarm: .3 } }, 'bohung'], ['Solid Gold Scarabs', 'Scarabs bite ×2.5 harder', { k: { swarmDmg: 27 } }, 'i_dmg'], ['Curse', 'Your hits slow enemies', { k: { curse: 1 } }, 'xacuop']] },
  ngokhong: { name: 'Mobkey', s: 'Summons clones to fight', ic: 'ngokhong', from: 'China', gun: 'gay', perk: 'Clones', desc: 'Every 9 seconds he summons a clone with all your weapons for 4 seconds. Clones deal half damage.', bad: '−1 armor.',
    st: { armor: -1, spd: .05, hp: 32 }, k: { clone: 9, cloneT: 4, cloneN: 1 }, tal: [
      ['Handful of Hair', 'Summon 2 clones', { k: { cloneN: 1 } }, 'ngokhong'], ['72 Transformations', 'Clones stay 3 seconds longer', { k: { cloneT: 3 } }, 'i_as'], ['Fiery Eyes', '+20% crit chance', { st: { crit: .2 } }, 'i_crit']] },
  // ----- mua bằng xu, giá nằm trong meta.js -----
  lucha: { name: 'Luchadoom', s: 'Runs people over', ic: 'gang', from: 'Mexico', gun: 'banhmi', perk: 'Bulldozer', desc: 'Keep moving for 1 second to build momentum. Then he rams anyone in his way and small enemies cannot hurt him by touch.', bad: '−10% range.',
    st: { range: -.1, hp: 22 }, k: { ram: 1, ramDmg: 35, ramArm: 0 }, tal: [
      ['Warm-Up', 'Build momentum twice as fast', { k: { ram: -.5 } }, 'hia'], ['Flying Elbow', 'Ram 80% harder', { k: { ramDmg: 24 } }, 'gang'], ['Iron Mask', '+6 armor while charging', { k: { ramArm: 6 } }, 'i_armor']] },
  robin: { name: 'Robbin\' Hood', s: 'Gems become golden arrows', ic: 'ten', from: 'England', gun: 'no', perk: 'Finders Keepers', desc: 'Every 5 gems he picks up fire a golden arrow that pierces everything. He also picks the pockets of bosses.', bad: '−6 max HP.',
    st: { hp: -6, pick: .2, dmg: .2 }, k: { gold: 5, goldDmg: 64 }, tal: [
      ['Tax the Rich', 'An arrow every 3 gems', { k: { gold: -2 } }, 'ngoc'], ['Bullseye Champion', 'Golden arrows hit 80% harder', { k: { goldDmg: 50 } }, 'i_crit'], ['Merry Men', '+30% gems, +10% move speed', { st: { cash: .3, spd: .1 } }, 'hia']] },
  gorgon: { name: 'Gorgonna', s: 'Turns enemies to stone', ic: 'gaze', from: 'Greece', gun: 'dan', perk: 'Stone Gaze', desc: 'Every 5 seconds the 3 nearest enemies turn to stone. Break them and the shards hurt everyone nearby. Bosses do not freeze, but they crack.', bad: '−4 max HP.',
    st: { hp: -4, dmg: .18 }, k: { gaze: 5, gazeN: 3, gazeT: 2.5, shard: 42 }, tal: [
      ['Wide Eyes', 'Petrify 3 more enemies', { k: { gazeN: 3 } }, 'gaze'], ['Shrapnel', 'Shards hit twice as hard', { k: { shard: 42 } }, 'i_dmg'], ['Snake Hair', '20% chance to poison', { st: { poison: .2 } }, 'e_poison']] },
  dracula: { name: 'Count Snackula', s: 'Always hungry for blood', ic: 'k_vamp', from: 'Transylvania', gun: 'phitieu', perk: 'Midnight Snack', desc: 'Kills have an 18% chance to heal 1 HP. While above 80% HP he deals 25% more damage.', bad: 'Loses 1 HP every 3 seconds while above 30% HP.',
    st: { hp: 8 }, k: { thirst: 3, bite: .18, full: .25 }, tal: [
      ['Big Appetite', 'Heal twice as often', { k: { bite: .18 } }, 'k_vamp'], ['Well Fed', '+35% more damage above 80% HP', { k: { full: .35 } }, 'i_dmg'], ['Bat Form', '+12% speed, +12% attack speed', { st: { spd: .12, as: .12 } }, 'i_as']] },
  piper: { name: 'Paid Piper', s: 'His rats bite and fetch gems', ic: 'rat', from: 'Germany', gun: 'phao', perk: 'Rat Race', desc: 'Three loyal rats run around biting enemies. Every third rat would rather fetch gems.', bad: '−6% damage.',
    st: { dmg: -.06 }, k: { rats: 3, ratDmg: 9, ratSlow: 0 }, tal: [
      ['Plus Ones', '3 more rats', { k: { rats: 3 } }, 'rat'], ['Say Cheese', 'Rats bite twice as hard', { k: { ratDmg: 9 } }, 'i_dmg'], ['Earworm', 'Rat bites slow, +12% attack speed', { k: { ratSlow: 1 }, st: { as: .12 } }, 'flute']] },
  baba: { name: 'Baba Yoga', s: 'Throws bubbling brews', ic: 'brew', from: 'Slavic woods', gun: 'den', perk: 'Bubble Trouble', desc: 'Every 3 seconds she throws a brew at the biggest crowd. The puddle hurts, slows and poisons every enemy in it.', bad: '−6% move speed.',
    st: { spd: -.06, hp: 22 }, k: { brew: 3, brewN: 1, brewR: 98, brewDmg: 12.5, tea: 0 }, tal: [
      ['Double Batch', 'Throw 2 brews at once', { k: { brewN: 1 } }, 'brew'], ['Extra Spicy', 'Brews hurt twice as much', { k: { brewDmg: 11 } }, 'ot'], ['Herbal Tea', 'Stand in a puddle to heal', { k: { tea: 1.2 } }, 'i_regen']] },
  anansi: { name: 'Spin Doctor', s: 'Circle enemies to tie them up', ic: 'web', from: 'Ghana', gun: 'bola', perk: 'Web Design', desc: 'He leaves a silk thread as he walks. Close a loop and every enemy inside is tied up and hurt. The more enemies, the more it hurts.', bad: '−8% range.',
    st: { range: -.08, hp: 22, spd: .04 }, k: { silk: 1, silkT: 3.8, silkDmg: 45, silkHold: 1.1, silkHeal: 0 }, tal: [
      ['Silk Road', 'Thread lasts 2 seconds longer', { k: { silkT: 2 } }, 'web'], ['Tight Knot', 'Loops hurt 80% more', { k: { silkDmg: 27 } }, 'i_dmg'], ['Takeaway Dinner', 'Catch 4 or more to heal 2 HP', { k: { silkHeal: 2 } }, 'i_regen']] },
};

// Kỹ năng bị động ai cũng học được, tối đa cấp 3. v: số liệu từng cấp. t: câu mô tả theo số đó. st: chỉ số cộng thẳng.
const pc = v => Math.round(v * 1000) / 10 + '%';
const SKILLS = {
  regen: { name: 'Regeneration', ic: 'i_regen', kind: 'heal', st: 'regen', v: [.15, .3, .5], t: v => `Regain ${v} HP every second` },
  vamp: { name: 'Lifesteal', ic: 'k_vamp', kind: 'heal', v: [.02, .035, .05], t: v => `Hits have a ${pc(v)} chance to heal 1 HP` },
  wind: { name: 'Second Wind', ic: 'k_wind', kind: 'heal', v: [.2, .3, .45], t: v => `Once per wave, below 35% HP: heal ${pc(v)}` },
  medic: { name: 'Field Medic', ic: 'k_medic', kind: 'heal', v: [.08, .14, .2], t: v => `Heal ${pc(v)} after every wave` },
  feast: { name: 'Heart Hunter', ic: 'timmau', kind: 'heal', v: [.007, .012, .018], t: v => `+${pc(v)} chance for enemies to drop a heart` },
  guard: { name: 'Guardian', ic: 'k_guard', kind: 'def', v: [14, 10, 7], t: v => `A shield blocks one hit every ${v} seconds` },
  dodge: { name: 'Light Feet', ic: 'k_dodge', kind: 'def', v: [.1, .17, .25], t: v => `${pc(v)} chance to dodge a hit` },
  stone: { name: 'Stone Skin', ic: 'i_armor', kind: 'def', st: 'armor', v: [2, 4, 7], t: v => `+${v} armor` },
  thorn: { name: 'Thorns', ic: 'k_thorn', kind: 'def', v: [30, 60, 110], t: v => `When hit, deal ${v} damage around you` },
  wisp: { name: 'Fire Wisps', ic: 'hoama', kind: 'atk', v: [2, 3, 4], t: v => `${v} wisps circle you and burn enemies` },
  bolt: { name: 'Thunderstorm', ic: 'e_shock', kind: 'atk', v: [4.5, 3.3, 2.3], t: v => `Lightning strikes 3 enemies every ${v} seconds` },
  frenzy: { name: 'Frenzy', ic: 'k_frenzy', kind: 'atk', v: [.02, .03, .045], t: v => `Each kill: +${pc(v)} attack speed, up to 10 times` },
};

const SETS = {
  ben: { name: 'Blade', crit: ['Rend', 'e_bleed', 'Crits add 2 bleed'], stat: 'crit', v: [.08, .18, .32] }, nang: { name: 'Heavy', crit: ['Crush', 'e_stun', 'Crits stun'], stat: 'dmg', v: [.1, .22, .4] },
  ban: { name: 'Ranged', crit: ['Bullseye', 'i_crit', 'Crits deal ×2.75 instead of ×2'], stat: 'as', v: [.1, .22, .4] }, phep: { name: 'Magic', crit: ['Burst', 's_phep', 'Crits explode around the target'], stat: 'range', v: [.12, .25, .45] },
};
// Hiệu ứng xấu: [tên, biểu tượng, mô tả ngắn]. Cháy gặp Độc thì nổ.
const FXS = {
  burn: ['Burn', 'hoama', 'Loses HP fast for 3 seconds'], poison: ['Poison', 'e_poison', 'Loses HP slowly, stacks 6 times'], bleed: ['Bleed', 'e_bleed', 'At 4 stacks, takes a big hit'],
  stun: ['Stun', 'e_stun', 'Cannot move for a moment'], shock: ['Shock', 'e_shock', 'Takes 20% more damage'], slow: ['Slow', 'e_slow', 'Moves slower'],
};
// fx: [hiệu ứng, tỉ lệ]. up: tuyệt kỹ, mở ở cấp 3.
const WEAPONS = {
  katana: { name: 'Katana', s: 'Wide slash', set: 'ben', fx: ['bleed', 0.3], price: 22, dmg: 17, cd: .85, range: 125, crit: .15, melee: 1, desc: 'A very fast arc with extra crit chance.', up: 'Also throws a sword wave.' },
  nonla: { name: 'Conical Hat', s: 'Flies out and back', set: 'ben', fx: ['bleed', 0.2], price: 20, dmg: 13, cd: 1.15, range: 320, desc: 'Flies out, then returns. Hits both ways.', up: 'Throws two hats at once.' },
  phitieu: { name: 'Shuriken', s: 'Rapid throws', set: 'ben', fx: ['poison', 0.35], price: 18, dmg: 9, cd: .42, range: 290, desc: 'Thrown nonstop. Pierces 1 enemy.', up: 'Bounces to another enemy.' },
  riu: { name: 'Viking Axe', s: 'Pierces a line', set: 'nang', fx: ['bleed', 0.45], price: 22, dmg: 26, cd: 1.45, range: 280, desc: 'Spins through a whole line and knocks it back.', up: 'Explodes at the end of its flight.' },
  tre: { name: 'Ivory Bamboo', s: 'Full spin', set: 'nang', fx: ['stun', 0.15], price: 21, dmg: 20, cd: 1.55, range: 130, melee: 1, desc: 'Sweeps a full circle around you.', up: 'Burns everyone it hits.' },
  gay: { name: 'Golden Staff', s: 'Long thrust', set: 'nang', fx: ['stun', 0.25], price: 23, dmg: 28, cd: 1.15, range: 215, melee: 1, desc: 'Stretches out and pierces a straight line.', up: 'Twice as thick, also hits behind you.' },
  banhmi: { name: 'Battle Baguette', s: 'Whack and heal', set: 'nang', fx: ['stun', 0.2], price: 17, dmg: 25, cd: .9, range: 110, melee: 1, desc: 'Melee swing. Kills have a 10% chance to heal 2 HP.', up: 'The chance to heal rises to 25%.' },
  sung: { name: 'Revolver', s: 'Long shot', set: 'ban', price: 20, dmg: 25, cd: .75, range: 360, desc: 'Fast, straight, long range.', up: 'Bullets bounce to 2 more enemies.' },
  no: { name: 'Magic Crossbow', s: 'Fires 3 arrows', set: 'ban', fx: ['poison', 0.2], price: 24, dmg: 11, cd: 1.1, range: 340, desc: 'One shot, three arrows in a fan.', up: 'Five arrows, all piercing.' },
  phao: { name: 'Bamboo Firecracker', s: 'Area blast', set: 'ban', fx: ['burn', 0.4], price: 24, dmg: 28, cd: 2.0, range: 340, desc: 'Slow to throw, but hits a whole area.', up: 'Splits into three small blasts.' },
  dan: { name: 'Magic Lute', s: 'Sound wave', set: 'phep', fx: ['slow', 1], price: 22, dmg: 18, cd: 1.7, range: 165, desc: 'A sound wave around you that pushes enemies back.', up: 'The wave also freezes enemies.' },
  bohung: { name: 'Golden Scarab', s: 'Seeks enemies', set: 'phep', fx: ['poison', 0.45], price: 21, dmg: 19, cd: 1.0, range: 420, desc: 'Releases a scarab that finds its own target.', up: 'Scarabs explode when they bite.' },
  bua: { name: 'Thunder Hammer', s: 'Chains to 3', set: 'phep', fx: ['shock', 0.6], price: 26, dmg: 19, cd: 1.35, range: 300, desc: 'Lightning jumps between 3 enemies.', up: 'Lightning jumps between 7 enemies.' },
  den: { name: 'Paper Lantern', s: 'Pool of fire', set: 'phep', fx: ['burn', 0.3], price: 22, dmg: 6, cd: 2.2, range: 300, desc: 'Leaves a pool of fire for 3 seconds.', up: 'The pool is 50% wider and lasts 5 seconds.' },
  chakram: { name: 'Chakram', s: 'Hovers and saws', set: 'ben', fx: ['bleed', .18], price: 23, dmg: 8, cd: 1.6, range: 300, desc: 'Flies to an enemy, then saws there for a second.', up: 'Pulls enemies into the blade.' },
  durian: { name: 'Rolling Durian', s: 'Rolls and bounces', set: 'nang', fx: ['stun', .2], price: 22, dmg: 28, cd: 1.6, range: 320, desc: 'Rolls over everyone and bounces off the edge of the arena.', up: 'Bursts into 8 spikes at the end.' },
  dep: { name: "Mom's Flip-Flop", s: 'Never misses', set: 'ban', fx: ['stun', .12], price: 21, dmg: 17, cd: 1.05, range: 330, desc: 'Bounces between 4 enemies. You cannot run from Mom.', up: 'Bounces between 7 enemies.' },
  guong: { name: 'Sun Mirror', s: 'Burning beam', set: 'phep', fx: ['burn', .5], price: 25, dmg: 18, cd: 1.35, range: 400, desc: 'A beam of sunlight that burns a whole line.', up: 'Splits into three beams.' },
  bumer: { name: 'Boomerang', s: 'Loops around', set: 'ben', fx: ['bleed', .25], price: 21, dmg: 15, cd: 1.1, range: 270, desc: 'Flies a wide loop and hits everyone on it.', up: 'Throws two, one to each side.' },
  lao: { name: 'Harpoon', s: 'Pulls enemies in', set: 'nang', fx: ['bleed', .35], price: 23, dmg: 31, cd: 1.5, range: 380, desc: 'Pierces 2 enemies and drags them to you.', up: 'Pierces everyone.' },
  bola: { name: 'Bolas', s: 'Tangles legs', set: 'ban', fx: ['stun', .6], price: 21, dmg: 21, cd: 1.0, range: 330, desc: 'Wraps an enemy, then hurts and slows everyone next to it.', up: 'Throws three at once.' },
  dieu: { name: 'Thunder Kite', s: 'Hovers and zaps', set: 'phep', fx: ['shock', .35], price: 25, dmg: 16, cd: 2.4, range: 380, desc: 'Flies over the enemies and drops lightning for 2 seconds.', up: 'Every strike hits 2 enemies.' },
  pizza: { name: 'Pizza Disc', s: 'Breaks into slices', set: 'ben', fx: ['bleed', .2], price: 22, dmg: 22, cd: 1.3, range: 320, desc: 'A whole pizza. The first enemy it hits gets the crust, everyone around gets a slice.', up: '10 slices instead of 6.' },
  globe: { name: 'Snow Globe', s: 'Blast of snow', set: 'ban', fx: ['slow', 1], price: 23, dmg: 27, cd: 1.6, range: 330, desc: 'Shatters into a small blizzard that hurts and slows everyone in it.', up: 'The blizzard also freezes enemies.' },
  sauce: { name: 'Hot Sauce', s: 'Breathes fire', set: 'ban', fx: ['burn', .3], price: 23, dmg: 7, cd: .3, range: 170, desc: 'A constant spray of fire that hits everyone in front.', up: 'The flame is twice as wide.' },
  brolly: { name: 'Big Brolly', s: 'Swats shots away', set: 'nang', fx: ['stun', .25], price: 22, dmg: 27, cd: 1.0, range: 130, melee: 1, desc: 'A heavy swing that also knocks enemy shots out of the air.', up: 'Blocks all around and sends shots back.' },
  cards: { name: 'Lucky Cards', s: 'Deals 3 random cards', set: 'ben', fx: ['bleed', .15], price: 22, dmg: 8, cd: .95, range: 340, desc: '♠ hits twice as hard. ♥ kills may heal 2 HP. ♣ stuns. ♦ pierces everyone.', up: 'Deals 5 cards.' },
  voodoo: { name: 'Voodoo Doll', s: 'Pins the strongest', set: 'phep', fx: ['slow', .5], price: 25, dmg: 30, cd: 1.25, range: 400, desc: 'Never misses. Hurts the enemy with the most HP, and 2 of its neighbors for half.', up: 'Hurts 6 neighbors.' },
  // ----- hợp thể: ghép hai món khác nhau (từ cấp 2), không bán trong shop, tính vào cả hai hệ -----
  slashlight: { name: 'Slashlight', s: 'Slashes set the ground on fire', fuse: ['katana', 'den'], set: 'ben', set2: 'phep', fx: ['burn', .6], price: 50, dmg: 30, cd: .85, range: 140, crit: .15, melee: 1, desc: 'A burning slash that leaves fire on the ground.', up: 'Also throws a wave of fire.' },
  hatnarok: { name: 'Hatnarok', s: 'A giant hat orbits you', fuse: ['nonla', 'riu'], set: 'ben', set2: 'nang', fx: ['bleed', .4], price: 48, dmg: 17, cd: 1.6, range: 300, desc: 'A giant bladed hat circles you. Hits big enemies 3 times harder.', up: 'Throws two hats at once.' },
  scaraken: { name: 'Scaraken', s: 'Homing blades', fuse: ['phitieu', 'bohung'], set: 'ben', set2: 'phep', fx: ['poison', .5], price: 45, dmg: 16, cd: .5, range: 420, desc: 'Golden blades that hunt enemies and bite 3 times.', up: 'Throws two at a time.' },
  bamboom: { name: 'Bamboom', s: 'Spin and lightning', fuse: ['tre', 'bua'], set: 'nang', set2: 'phep', fx: ['shock', .5], price: 52, dmg: 34, cd: 1.5, range: 155, melee: 1, desc: 'A full spin that calls lightning on 3 enemies far away.', up: 'Lightning strikes 6 enemies.' },
  monkey: { name: 'Monkey Business', s: 'Bolts across the arena', fuse: ['gay', 'no'], set: 'nang', set2: 'ban', fx: ['stun', .25], price: 52, dmg: 50, cd: 1.1, range: 480, desc: 'Fires a giant staff through everything in its way.', up: 'Fires three staffs.' },
  zeppelin: { name: 'Bread Zeppelin', s: 'Rock that feeds you', fuse: ['banhmi', 'dan'], set: 'nang', set2: 'phep', fx: ['stun', .15], price: 46, dmg: 29, cd: 1.1, range: 170, desc: 'A loud solo all around you. Kills have an 8% chance to heal 2 HP.', up: 'Every solo hits twice.' },
  newyear: { name: 'New Year Revolver', s: 'Bullets explode', fuse: ['sung', 'phao'], set: 'ban', set2: 'ban', fx: ['burn', .3], price: 50, dmg: 26, cd: .8, range: 370, desc: 'Every bullet ends in fireworks.', up: 'Fireworks split into three more.' },
  duriangray: { name: 'Durian Gray', s: 'A saw that never grows old', fuse: ['chakram', 'durian'], set: 'ben', set2: 'nang', fx: ['poison', .4], price: 50, dmg: 24, cd: 2, range: 340, desc: 'A spiked saw that rolls and bounces around the arena for 4 seconds.', up: 'Rolls two at once.' },
  soleflare: { name: 'Sole Flare', s: 'Every slap shoots a beam', fuse: ['dep', 'guong'], set: 'ban', set2: 'phep', fx: ['burn', .4], price: 52, dmg: 24, cd: 1.05, range: 360, desc: 'Bounces between 4 enemies. Each hit fires a beam of sunlight.', up: 'Bounces between 7 enemies.' },
};
Object.assign(WEAPONS, {
  sticky: { name: 'Rice to Meet You', s: 'Lays traps', set: 'ban', fx: ['slow', .3], price: 21, dmg: 46, cd: 1.1, range: 430, desc: 'Tosses a rice cake in the way of the nearest enemy. It blows up when stepped on and slows everyone near.', up: 'Tosses two, and the blast also stuns.' },
  tiki: { name: 'Tiki Turret', s: 'Stands and shoots', set: 'phep', fx: ['burn', .35], price: 24, dmg: 15, cd: 3.2, range: 320, desc: 'Plants a grumpy statue that spits fire for 6 seconds.', up: 'The statue spits at 2 enemies.' },
  anvil: { name: 'Cartoon Anvil', s: 'Falls from the sky', set: 'nang', fx: ['stun', .4], price: 24, dmg: 36, cd: 1.9, range: 380, desc: 'Drops on the biggest crowd nearby.', up: 'Drops three.' },
  yoyo: { name: 'Yo-Yo', s: 'Swings on a string', set: 'ben', fx: ['bleed', .12], price: 22, dmg: 20, cd: 1.3, range: 260, desc: 'Flies out on a string, sweeps an arc and comes back.', up: 'Sweeps a full circle.' },
  acme: { name: 'Acme Delivery', s: 'An anvil full of traps', fuse: ['anvil', 'sticky'], set: 'nang', set2: 'ban', fx: ['stun', .4], price: 52, dmg: 52, cd: 2, range: 400, desc: 'A huge anvil lands on the crowd and spills 5 rice cake traps.', up: 'Spills 8 traps.' },
  tikitaka: { name: 'Tiki-Taka', s: 'A statue with yo-yos', fuse: ['tiki', 'yoyo'], set: 'phep', set2: 'ben', fx: ['burn', .3], price: 52, dmg: 8, cd: 3.2, range: 330, desc: 'Plants a statue that throws 3 yo-yos at a time for 6 seconds.', up: 'Throws 5 yo-yos.' },
  reel: { name: 'Reel Deal', s: 'Swings an enemy around', set: 'nang', fx: ['stun', .15], price: 23, dmg: 24, cd: 1.9, range: 290, desc: 'Hooks an enemy, whirls it into the others and lets go.', up: 'Hooks two, and swings them longer.' },
  stack: { name: 'Stack Overflow', s: 'Dolls inside dolls', set: 'ban', fx: ['burn', .15], price: 24, dmg: 18, cd: 1.7, range: 390, desc: 'Lobs a nesting doll. It bursts into 2 smaller ones, and those burst again.', up: 'The first doll holds 3 instead of 2.' },
  ink: { name: 'Ink Big', s: 'Paints a wall', set: 'phep', fx: ['poison', .2], price: 22, dmg: 10, cd: 1.7, range: 300, desc: 'Paints a stroke of ink on the ground that slows and hurts whoever walks through.', up: 'Paints a big X.' },
  snip: { name: 'Snip Happens', s: 'Finishes off the weak', set: 'ben', fx: ['bleed', .25], price: 22, dmg: 22, cd: .8, range: 130, melee: 1, desc: 'Cuts right in front of you. Enemies under 20% HP are gone at once.', up: 'Works on enemies under 35% HP.' },
  squid: { name: 'Squid Pro Quo', s: 'A squid that slaps back', fuse: ['reel', 'ink'], set: 'nang', set2: 'phep', fx: ['slow', .5], price: 52, dmg: 10, cd: 3.2, range: 400, desc: 'A squid pops up in the crowd, pulls everyone in and slaps them for 3 seconds.', up: 'Stays 2 seconds longer, with one more arm.' },
  paperjam: { name: 'Paper Jam', s: 'Paper dolls on the march', fuse: ['stack', 'snip'], set: 'ban', set2: 'ben', fx: ['bleed', .4], price: 52, dmg: 40, cd: 1.9, range: 380, desc: 'A long chain of paper dolls marches across the arena, pushes everyone and snips the weak.', up: 'A second chain marches the other way.' },
  poppers: { name: 'Mary Poppers', s: 'Practically fireproof', fuse: ['brolly', 'sauce'], set: 'nang', set2: 'ban', fx: ['burn', .5], price: 52, dmg: 38, cd: 1.15, range: 170, desc: 'Opens with a burst of fire all around you and sends enemy shots back.', up: 'Leaves a ring of fire.' },
  deadhand: { name: "Dead Man's Hand", s: 'Cards that hunt', fuse: ['cards', 'voodoo'], set: 'ben', set2: 'phep', fx: ['slow', .4], price: 52, dmg: 10, cd: 1.2, range: 420, desc: 'Deals 5 cards that chase enemies and bite twice.', up: 'Deals 8 cards.' },
  downunder: { name: 'Thunder Down Under', s: 'A loop of lightning', fuse: ['bumer', 'dieu'], set: 'ben', set2: 'phep', fx: ['shock', .45], price: 50, dmg: 21, cd: 1.3, range: 330, desc: 'A boomerang that drops lightning all along its loop.', up: 'Throws two, one to each side.' },
  harpoonado: { name: 'Harpoonado', s: 'A storm that pulls', fuse: ['lao', 'bola'], set: 'nang', set2: 'ban', fx: ['stun', .15], price: 52, dmg: 17, cd: 2, range: 380, desc: 'A whirl of harpoons sucks enemies in and grinds them.', up: 'The storm is 50% wider.' },
  frozenpizza: { name: 'Frozen Pizza', s: 'Best served cold', fuse: ['pizza', 'globe'], set: 'ben', set2: 'ban', fx: ['slow', .6], price: 50, dmg: 28, cd: 1.35, range: 360, desc: 'Bursts into a blizzard and 8 frozen slices.', up: 'Every slice ends in a small blizzard of its own.' },
  // Đợt 141: bốn món gốc, hai món hợp thể, rồi bốn món ghép ba (tri: một món hợp thể ghép tiếp với một món gốc mới; set3 là hệ thứ ba nếu có)
  whip: { name: 'Whiplash', s: 'The tip always crits', set: 'ben', fx: ['bleed', .25], price: 22, dmg: 16, cd: 1.05, range: 235, desc: 'Cracks across a long arc. Whoever stands at the far tip always takes a crit.', up: 'The tip lands with a shockwave.' },
  chop: { name: 'Chop Shtick', s: 'Grabs and slams', set: 'nang', fx: ['stun', .25], price: 24, dmg: 40, cd: 1.75, range: 270, desc: 'Giant chopsticks pick up a monster and slam it on its friends. Big ones just get a hard pinch.', up: 'Picks up two monsters at once.' },
  top: { name: 'Top Gun', s: 'Ricochets on its own', set: 'ban', fx: ['shock', .15], price: 23, dmg: 11, cd: 2.6, range: 330, desc: 'A spinning top that bounces from monster to monster for 4 seconds.', up: 'Spins 2 seconds longer and speeds up with every hit.' },
  gourd: { name: 'Oh My Gourd', s: 'Swallows, then spits', set: 'phep', fx: ['slow', .4], price: 24, dmg: 13, cd: 2.2, range: 250, desc: 'Sucks monsters in and swallows the weak ones. Then it spits out two shots, plus one for each it swallowed.', up: 'Swallows tougher monsters and spits twice as much.' },
  spin: { name: 'Spin Class', s: 'A giant top that never stops', fuse: ['whip', 'top'], set: 'ban', set2: 'ben', fx: ['shock', .35], price: 52, dmg: 22, cd: 1.3, range: 400, desc: 'A giant top that never stops. Every crack of the whip sends it through the biggest crowd.', up: 'Every crack also sets off two small tops.' },
  takeout: { name: 'Take-Out', s: 'Monsters to go', fuse: ['chop', 'gourd'], set: 'nang', set2: 'phep', fx: ['burn', .4], price: 52, dmg: 42, cd: 2.2, range: 340, desc: 'Packs up to 3 monsters in a box and hurls it at the crowd. A fuller box makes a bigger blast.', up: 'Packs up to 5 and spills hot soup.' },
  lash: { name: 'Lash Resort', s: 'A whip made of fire', fuse: ['slashlight', 'whip'], tri: 1, set: 'ben', set2: 'phep', fx: ['burn', .7], price: 82, dmg: 22, cd: 1, range: 255, desc: 'A burning whip that sweeps a half circle. The tip always crits and leaves fire behind. The flame bites the toughest one 3 times harder.', up: 'Cracks a second time behind you.' },
  overtop: { name: 'Over the Top', s: 'A giant hat on the loose', fuse: ['hatnarok', 'top'], tri: 1, set: 'ben', set2: 'nang', set3: 'ban', fx: ['bleed', .4], price: 82, dmg: 28, cd: 2.4, range: 400, desc: 'A giant bladed hat spins through the crowd for 4 seconds and flings small hats all around.', up: 'Flings two hats at a time.' },
  scones: { name: 'Sticks and Scones', s: 'Drum roll, then dessert', fuse: ['zeppelin', 'chop'], tri: 1, set: 'nang', set2: 'phep', fx: ['stun', .2], price: 82, dmg: 34, cd: 1.7, range: 200, desc: 'Four drum beats push everyone back, and each beat drops a scone on someone. Kills have a 10% chance to heal 2 HP.', up: 'Each beat drops two scones.' },
  bugout: { name: 'Bug-Out Bag', s: 'Open it and run', fuse: ['scaraken', 'gourd'], tri: 1, set: 'ben', set2: 'phep', fx: ['poison', .5], price: 82, dmg: 30, cd: 1.5, range: 300, desc: 'Sucks everyone in, then lets out 5 golden bugs that bite 3 times each. Every monster it swallows adds a bug.', up: 'Two more bugs, and they bite 4 times.' },
  shoulderpole: { name: 'Pole Position', s: 'Strikes with both ends', set: 'nang', melee: 1, price: 21, dmg: 23, cd: 1.06, range: 184, desc: 'A carrying pole swings across the lane in both directions.', up: 'Both tips strike harder.' },
  baskettrap: { name: 'Basket Case', s: 'Traps a small monster', set: 'nang', price: 22, dmg: 26, cd: 1.48, range: 224, desc: 'Drops a woven basket over a small monster, then crushes it. Large monsters only take the impact.', up: 'The basket slams down harder.' },
  skewer: { name: 'Stick Shift', s: 'Skewers a line of monsters', set: 'ben', price: 22, dmg: 16, cd: 1.18, range: 222, desc: 'Lines up to 3 small monsters on one skewer before knocking them loose.', up: 'Skewers up to 4 monsters.' },
  coal_fan: { name: 'Grill Power', s: 'Fans out hot embers', set: 'ban', fx: ['burn', .28], price: 22, dmg: 12, cd: 1.18, range: 232, desc: 'Sends a fan of 3 hot embers across the crowd.', up: 'Sends 5 embers instead.' },
  handlecare: { name: 'Handle with Care', s: 'Catches and throws across the lane', fuse: ['shoulderpole', 'baskettrap'], set: 'nang', set2: 'phep', price: 52, dmg: 34, cd: 1.65, range: 260, desc: 'Weaves between two baskets. Each basket catches a small monster and throws it to the other side of the lane.', up: 'The landing hits a wider area.' },
  steamcart: { name: 'Full Steam Ahead', s: 'Skewers crowds and brakes in flames', fuse: ['skewer', 'coal_fan'], set: 'ben', set2: 'ban', fx: ['burn', .38], price: 53, dmg: 30, cd: 1.8, range: 280, desc: 'A hot food cart charges through the lane. Every monster skewered widens the burst of fire when it brakes.', up: 'Carries up to 5 monsters and burns farther.' },
  cymbal: { name: 'Cymbal Crash', s: 'Claps crowds and stuns', set: 'nang', fx: ['stun', .35], price: 22, dmg: 25, cd: 1.38, range: 205, desc: 'Twin brass cymbals clap shut around a crowd, stunning nearby monsters.', up: 'Claps wider and echoes a second shockwave.' },
  pfan: { name: 'Paper Fan', s: 'Sweeps foes and reflects shots', set: 'ban', price: 21, dmg: 18, cd: 1.05, range: 255, desc: 'Sweeps a sharp gust that slices monsters and knocks enemy shots right back at them.', up: 'Sweeps wider and throws extra wind blades.' },
  spindle: { name: 'Spindle', s: 'Cross your thread to snap it', set: 'ben', fx: ['bleed', .3], price: 22, dmg: 19, cd: 1.24, range: 250, desc: 'Fires a shuttle that leaves a taut thread. Walk across your thread to snap it along the whole line.', up: 'Snaps wider and bleeds every monster on the line.' },
  lamp: { name: 'Oil Lamp', s: 'Smoke pulls foes then burns', set: 'phep', fx: ['burn', .35], price: 22, dmg: 18, cd: 1.35, range: 265, desc: 'Tosses a smoke cloud that pulls monsters inward before bursting into flames.', up: 'Pulls farther and erupts in a bigger blaze.' },
  clashfan: { name: 'Clash of Fans', s: 'Wind clap reflects shots and stuns', fuse: ['cymbal', 'pfan'], set: 'nang', set2: 'ban', fx: ['stun', .4], price: 52, dmg: 35, cd: 1.45, range: 270, desc: 'Sweeps enemy shots back and slams twin gilded fans shut on the crowd.', up: 'Echoes a second wind-clap with bonus blades.' },
  smokemir: { name: 'Smoke & Mirrors', s: 'Fiery thread pulls and erupts', fuse: ['spindle', 'lamp'], set: 'ben', set2: 'phep', fx: ['burn', .42], price: 53, dmg: 32, cd: 1.5, range: 285, desc: 'Fires a burning shuttle whose thread pulls monsters in. Cross it to ignite the whole corridor.', up: 'Ignites wider and sparks homing embers.' },
  // Đợt 158: bốn món ghép ba mới (Triple Threat)
  thunderclap: { name: 'Thunderclap', s: 'Spin and twin lightning claps', fuse: ['bamboom', 'cymbal'], tri: 1, set: 'nang', set2: 'phep', fx: ['shock', .55], price: 82, dmg: 38, cd: 1.4, range: 195, melee: 1, desc: 'Sweeps a brass ring around you, then calls down twin lightning cymbal claps on distant crowds.', up: 'Calls four lightning claps that arc farther.' },
  fanfare: { name: 'Fanfare', s: 'Reflects shots with firework rockets', fuse: ['newyear', 'pfan'], tri: 1, set: 'ban', set2: 'nang', fx: ['burn', .5], price: 82, dmg: 28, cd: 1.05, range: 360, desc: 'Sweeps enemy shots back and fires a spread of exploding firework rockets.', up: 'Fires five rockets that split into sparks.' },
  loomdoom: { name: 'Loom & Doom', s: 'Bouncing sun-slaps stitch fiery threads', fuse: ['soleflare', 'spindle'], tri: 1, set: 'ban', set2: 'phep', set3: 'ben', fx: ['burn', .5], price: 82, dmg: 26, cd: 1.15, range: 340, desc: 'Bounces between monsters with sunbeams while stitching burning threads across their path.', up: 'Bounces to 6 foes and lays a second thread.' },
  geniepot: { name: 'Genie in a Pot', s: 'Smoke cauldron pulls and erupts', fuse: ['takeout', 'lamp'], tri: 1, set: 'nang', set2: 'phep', fx: ['burn', .55], price: 82, dmg: 38, cd: 1.85, range: 330, desc: 'Drops a sizzling smoke cauldron that sucks monsters in before bursting into homing embers.', up: 'Wider vortex that bursts into five blazing embers.' },
  runmill: { name: 'Run of the Mill', s: 'Keep moving to pierce', set: 'ban', tune: 1, price: 22, dmg: 23, cd: 1, range: 300, desc: 'Run for half a second to turn single shots into piercing shots. Stopping resets the wind-up.', up: 'Winds up in a quarter of a second and pierces a wider lane.' },
  backpay: { name: 'Back Pay', s: 'Fires at foes behind you', set: 'ban', tune: 1, price: 23, dmg: 24, cd: 1.05, range: 315, desc: 'Fires at the nearest foe and takes a second shot at one on the opposite side of you.', up: 'Can shoot two different foes on the opposite side.' },
  rubberstamp: { name: 'Rubber Stamp', s: 'Stamp, then burst', set: 'ban', tune: 1, price: 23, dmg: 21, cd: .9, range: 300, desc: 'Tags a foe for 2 seconds. A second stamp on the same foe bursts and hits the crowd.', up: 'Tags last 3 seconds and burst across a wider area.' },
});
const BASE_GUNS = Object.keys(WEAPONS).filter(k => !WEAPONS[k].fuse), FUSED = Object.keys(WEAPONS).filter(k => WEAPONS[k].fuse);
const tuneOnly = id => !!WEAPONS[id]?.tune;
const gunMaxLv = id => tuneOnly(id) ? 5 : 4;
const goodGunLv = w => !!w && Object.hasOwn(WEAPONS, w.id) && Number.isInteger(w.lv) && w.lv >= 1 && w.lv <= gunMaxLv(w.id);
const fusionOf = (a, b) => a !== b && !tuneOnly(a) && !tuneOnly(b) ? FUSED.find(k => WEAPONS[k].fuse.includes(a) && WEAPONS[k].fuse.includes(b)) : undefined;
const PAIRS = FUSED.filter(k => !WEAPONS[k].tri), TRIPLES = FUSED.filter(k => WEAPONS[k].tri);
const fusionWith = a => PAIRS.find(k => WEAPONS[k].fuse.includes(a)); // mỗi vũ khí thường có đúng một món hợp thể; bốn món gốc của đợt 141 còn thêm một món ghép ba
const setsOf = id => { const w = WEAPONS[id]; return [w.set, w.set2, w.set3].filter(Boolean); };
const partsOf = id => (WEAPONS[id].fuse || []).flatMap(k => [k, ...partsOf(k)]); // mọi nguyên liệu, kể cả nguyên liệu của nguyên liệu

const ITEMS = {
  cafe: { name: 'Iced Milk Coffee', price: 17, desc: '+12% attack speed, −3 max HP.', st: { as: .12, hp: -3 } },
  ta: { name: 'Dumbbell', price: 17, desc: '+10% damage.', st: { dmg: .1 } },
  pho: { name: 'Noodle Soup', price: 16, desc: '+8 max HP (heals 8 HP too), regain 0.1 HP per second.', st: { hp: 8, regen: .1 } },
  khien: { name: 'Wooden Shield', price: 18, desc: '+2 armor, −3% move speed.', st: { armor: 2, spd: -.03 } },
  hia: { name: 'Winged Boots', price: 15, desc: '+9% move speed.', st: { spd: .09 } },
  veso: { name: 'Lottery Ticket', price: 17, desc: '+8% crit chance.', st: { crit: .08 } },
  namcham: { name: 'Magnet', price: 13, desc: '+50% pickup range, +8% gems.', st: { pick: .5, cash: .08 } },
  cobonla: { name: 'Four-Leaf Clover', s: 'Better shop luck', price: 18, desc: 'Higher-level weapons show up more often, +3% crit chance.', st: { luck: 1, crit: .03 } },
  ot: { name: 'Fiery Chili', s: 'Burns enemies', price: 20, desc: 'Every hit has a 12% chance to burn.', st: { burn: .12 } },
  nocran: { name: 'Snake Venom', s: 'Poisons enemies', price: 20, desc: 'Every hit has a 14% chance to poison.', st: { poison: .14 } },
  gang: { name: 'Boxing Glove', s: 'Stuns enemies', price: 21, desc: 'Every hit has a 6% chance to stun.', st: { stun: .06 } },
  mong: { name: 'Tiger Claw', s: 'Harder crits', price: 22, desc: '+35% crit damage.', st: { critD: .35 } },
  matkinh: { name: 'Magnifying Glass', price: 16, desc: '+12% range.', st: { range: .12 } },
  daruma: { name: 'Wobbly Doll', s: 'Below half HP', price: 24, desc: '+25% damage while below half HP.', st: { low: .25 } },
  hai: { name: 'Glass Slipper', price: 21, desc: '+22% damage, −8 max HP.', st: { dmg: .22, hp: -8 } },
  banhchung: { name: 'Sticky Rice Cake', price: 19, desc: '+12 max HP, +1 armor, −5% attack speed.', st: { hp: 12, armor: 1, as: -.05 } },
  canoc: { name: 'Pufferfish', s: 'Pops when you get hurt', price: 22, desc: 'Taking a hit hurts every enemy around you.', st: { puff: 1 } },
  heo: { name: 'Piggy Bank', s: 'Saved gems grow', price: 20, desc: 'After each wave, gain 12% of the gems you kept, up to 20.', st: { pig: .12 }, max: 3 },
  matxanh: { name: 'Evil Eye', s: 'Blocks 1 hit each wave', price: 26, desc: 'The first hit of every wave does nothing.', st: { eye: 1 }, max: 3 },
  meo: { name: 'Lucky Cat', s: '1 free reroll per shop', price: 18, desc: 'The first reroll in every shop is free.', st: { free: 1 }, max: 2 },
  matna: { name: 'Lone Wolf Mask', s: 'Damage for empty slots', price: 24, desc: '+9% damage for every empty weapon slot.', st: { lone: .09 }, max: 3 },
  mamtom: { name: 'Shrimp Paste', s: 'Poisons anyone close', price: 22, desc: 'The smell poisons enemies near you. More jars reach further.', st: { stink: 1 }, max: 4 },
  banxoay: { name: 'Pottery Wheel', s: 'More jars to break', price: 20, desc: 'Jars show up 50% more often.', st: { potter: .5 }, max: 3 },
  chuoihat: { name: 'Prayer Beads', s: 'Stronger on a streak', price: 24, desc: '+2% damage for every 5 monsters in your streak, up to +20%.', st: { bead: .02 }, max: 3 },
  denroi: { name: 'Spotlight', s: 'Ultimate charges faster', price: 23, desc: 'Your ultimate charges 25% faster.', st: { star: .25 }, max: 4 },
  banhquy: { name: 'Fortune Cookie', s: 'A small gift every wave', price: 25, desc: 'After each wave, gain a small random bonus for the rest of the run.', st: { cookie: 1 }, max: 3 },
  keodeo: { name: 'Marshmallow', s: 'Heals while you stand still', price: 19, desc: 'Regain 1.5 HP per second while you stand still.', st: { rest: 1.5 }, max: 3 },
  beaker: { name: 'Bubbling Beaker', s: 'Stronger reactions', price: 23, desc: 'Reactions hit 60% harder.', st: { rx: .6 }, max: 4 },
  spritz: { name: 'Happy Hour', s: 'A fast start every wave', price: 20, desc: '+35% attack speed for the first 10 seconds of every wave.', st: { happy: .35 }, max: 3 },
  popcorn: { name: 'Movie Popcorn', s: 'Enemy shots in slow motion', price: 21, desc: 'Enemy shots fly 20% slower.', st: { slowmo: .2 }, max: 3 },
  lunch: { name: 'Lunchbox', s: 'More hearts', price: 21, desc: 'Monsters drop hearts more often.', st: { lunch: .012 }, max: 3 },
  domino: { name: 'Domino Set', s: 'Extra damage jumps on', price: 25, desc: 'When a hit is more than enough to beat an enemy, the rest jumps to the next one.', st: { domino: 1 }, max: 1 },
  lixi: { name: 'Red Envelope', s: 'Gems for every 30 kills', price: 20, desc: 'Every 30th enemy you beat drops an envelope of 6 gems.', st: { lixi: 6 }, max: 3 },
  dream: { name: 'Dreamcatcher', s: 'Your ultimate heals you', price: 22, desc: 'Using your ultimate heals 12% of your max HP.', st: { dream: .12 }, max: 3 },
  medal: { name: 'Marathon Medal', s: 'Stronger while you run', price: 23, desc: '+4% damage for each second you keep moving, up to +20%. Standing still resets it.', st: { trot: .04 }, max: 3 },
  dough: { name: 'Sourdough Starter', s: 'Grows every wave', price: 21, desc: '+3 max HP after every wave you clear.', st: { dough: 3 }, max: 3 },
  sumo: { name: 'Sumo Belt', s: 'Pushes harder', price: 18, desc: 'Your hits push enemies 60% further, +1 armor.', st: { shove: .6, armor: 1 }, max: 3 },
  bupbe: { name: 'Nesting Doll', s: 'Cheats death once', price: 38, desc: 'Revives you once with 50% HP, then breaks.', st: {}, max: 1 },
};

const FOES = {
  cuongthi: { name: 'Hopping Zombie', s: 'Hops at you, step by step', hp: 12, spd: 76, dmg: 5, r: 19, size: 58, cash: 1 },
  matroi: { name: 'Will-o\'-wisp', s: 'Weak but very quick', hp: 7, spd: 132, dmg: 4, r: 15, size: 46, cash: 1 },
  duyeu: { name: 'Umbrella Ghost', s: 'Keeps away and shoots', hp: 16, spd: 60, dmg: 5, r: 19, size: 58, cash: 2, shoot: 2.8 },
  bingo: { name: 'Jack-o\'-lantern', s: 'Bursts into sparks when it falls', hp: 24, spd: 92, dmg: 7, r: 21, size: 58, cash: 2 },
  wolf: { name: 'Frost Wolf', s: 'Stops, then leaps in a line', hp: 15, spd: 104, dmg: 6, r: 19, size: 58, cash: 2, dash: [210, .5, 430, .42, 1.6], k: 1.1 },
  mummy: { name: 'Mummy', s: 'Gets up once after falling', hp: 15, spd: 62, dmg: 6, r: 19, size: 62, cash: 2, again: 1 },
  imp: { name: 'Lava Imp', s: 'Blows up when it dies', hp: 11, spd: 112, dmg: 5, r: 18, size: 56, cash: 2 },
  kappa: { name: 'Kappa', s: 'Spits two water shots', hp: 14, spd: 88, dmg: 6, r: 19, size: 60, cash: 2, spit: 3.4, k: 1.1 },
  alebrije: { name: 'Alebrije', s: 'Circles around you, then dives', hp: 12, spd: 122, dmg: 5, r: 19, size: 62, cash: 2, orbit: 1, dash: [330, .55, 440, .5, 3.6], k: 1.1 },
  chantinh: { name: 'Ogre', s: 'Slow to fall, hits hard', hp: 85, spd: 82, dmg: 10, r: 29, size: 88, cash: 6, elite: 1, k: 1.1 },
  nhannguu: { name: 'Minotaur', s: 'Charges in a long line', hp: 210, spd: 74, dmg: 13, r: 40, size: 126, cash: 26, elite: 1, champ: 1, dash: [420, .75, 520, .7, 1], k: 1.1 },
  rider: { name: 'Headless Horseman', s: 'Three charges, then a ring of pumpkins', hp: 180, spd: 96, dmg: 11, r: 38, size: 130, cash: 26, elite: 1, champ: 1, dash: [520, .7, 600, .6, 1.9], burst: 9, k: 1.1 },
  golem: { name: 'Jade Golem', s: 'Punches three cracks into the ground', hp: 290, spd: 50, dmg: 14, r: 42, size: 132, cash: 26, elite: 1, champ: 1, slam: 3.2, k: 1.1 },
  tho: { name: 'Moon Rabbit', s: 'Heals other monsters', hp: 20, spd: 84, dmg: 4, r: 18, size: 58, cash: 3, heals: 3, k: 1.1 },
  terra: { name: 'Clay Soldier', s: 'His shield blocks 3 hits', hp: 24, spd: 72, dmg: 8, r: 20, size: 66, cash: 3, guard: 3, k: 1.1 },
  terra0: { name: 'Clay Soldier', hp: 24, spd: 96, dmg: 8, r: 20, size: 66, cash: 3, k: 1.1 },
  toad: { name: 'Golden Toad', s: 'Runs from you. Full of gems', hp: 34, spd: 185, dmg: 1, r: 20, size: 54, cash: 15, prize: 1 },
  holy: { name: 'Nine-Tailed Fox', s: 'Fans of fox fire and little helpers', hp: 1, spd: 96, dmg: 13, r: 56, size: 190, cash: 0, boss: true },
  jotun: { name: 'Frost Giant', s: 'Ice spikes and rolling snow', hp: 1, spd: 78, dmg: 15, r: 60, size: 190, cash: 0, boss: true },
  anubis: { name: 'Anubis', s: 'Rays of light and rising mummies', hp: 1, spd: 84, dmg: 13, r: 48, size: 190, cash: 0, boss: true },
  dragon: { name: 'Lava Dragon', s: 'Breathes fire and calls down meteors', hp: 1, spd: 90, dmg: 15, r: 62, size: 190, cash: 0, boss: true },
  quetz: { name: 'Feathered Serpent', s: 'Sends whirlwinds after you', hp: 1, spd: 94, dmg: 15, r: 58, size: 196, cash: 0, boss: true },
  tide: { name: 'Water King', s: 'Sends waves that push you around', hp: 1, spd: 86, dmg: 15, r: 56, size: 190, cash: 0, boss: true },
};

// Vũ khí khởi đầu: món đầu có sẵn, hai món sau mở khi đã vượt đủ số wave bằng chính tướng đó
const START_AT = [0, 8, 24];
const STARTERS = {
  giong: ['tre', 'katana', 'bua'], tam: ['nonla', 'dep', 'den'], thachsanh: ['riu', 'no', 'dan'], samurai: ['katana', 'phitieu', 'tre'], viking: ['riu', 'bua', 'banhmi'], caoboi: ['sung', 'chakram', 'phao'], xacuop: ['bohung', 'guong', 'chakram'],
  ngokhong: ['gay', 'den', 'durian'], lucha: ['banhmi', 'durian', 'bua'], robin: ['no', 'phitieu', 'nonla'], gorgon: ['dan', 'guong', 'chakram'], dracula: ['phitieu', 'katana', 'guong'], piper: ['phao', 'dan', 'no'], baba: ['den', 'durian', 'riu'], anansi: ['bola', 'chakram', 'dieu'],
};

// Chỉ số hiện bằng hình: [biểu tượng, tên, kiểu số]
const STAT = {
  hp: ['timmau', 'Max HP', 'n'], dmg: ['i_dmg', 'Damage', '%'], as: ['i_as', 'Attack speed', '%'], crit: ['i_crit', 'Crit chance', '%'], armor: ['i_armor', 'Armor', 'n'], range: ['i_range', 'Range', '%'],
  spd: ['hia', 'Move speed', '%'], regen: ['i_regen', 'HP per second', 'n'], pick: ['namcham', 'Pickup range', '%'], cash: ['ngoc', 'Gems', '%'], burn: ['hoama', 'Burn chance', '%'], poison: ['e_poison', 'Poison chance', '%'], stun: ['e_stun', 'Stun chance', '%'], critD: ['i_crit', 'Crit damage', '%'], low: ['i_dmg', 'Damage below half HP', '%'], leech: ['i_regen', 'Heal on kill', '%'],
};
