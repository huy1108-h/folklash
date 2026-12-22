// Số liệu cân bằng. Muốn thêm nhân vật, vũ khí, kỹ năng hay đồ thì bắt đầu ở đây. Chữ hiện trong game là tiếng Anh.
const CFG = {
  waves: [25, 25, 30, 30, 35, 35, 40, 40],
  spawn: w => 1.5 + .36 * w, hp: w => 1 + .42 * w, dmg: w => 1.1 + .155 * w,
  baseHp: 60, heart: .009, heartHp: 5,       // máu gốc; tỉ lệ rơi tim và mỗi tim hồi bao nhiêu
  talentAt: [2, 5],                         // hết wave 2 và wave 5 thì chọn tài năng riêng, các wave khác chọn kỹ năng
  rest: .3, patch: .2, patchPrice: (w, n) => Math.round((10 + 4 * w) * (1 + .6 * n)), // nghỉ thay vì học kỹ năng; mua hồi máu trong shop
  R: 620, maxFoes: 95, bossHp: 18500,
  lvDmg: [1, 1.6, 2.5, 4], lvCd: [1, .93, .86, .78], lvPrice: [1, 2.1, 4.2, 8],
};

// st: chỉ số cộng sẵn. k: thông số của nội tại (tài năng sẽ sửa các số này).
const CHARS = {
  giong: { name: 'Sprout', s: 'Grows stronger every wave', ic: 'i_up', from: 'Vietnam', gun: 'tre', perk: 'Giant in the Making', desc: 'After every wave: +4% damage, +3 max HP and a bigger body.', bad: 'Starts with −16% damage.',
    st: { dmg: -.16, hp: 4 }, k: { grow: .04, growHp: 3, trail: 0 }, tal: [
      ['Seven Pots of Rice', 'Grow twice as fast', { k: { grow: .04, growHp: 3 } }, 'i_up'], ['Iron Horse', 'Leave a trail of fire', { k: { trail: 1 } }, 'hoama'], ['Uprooted Bamboo', '+25% range, +10% damage', { st: { range: .25, dmg: .1 } }, 'tre']] },
  tam: { name: 'Rebloom', s: 'Comes back to life twice', ic: 'timmau', from: 'Vietnam', gun: 'nonla', perk: 'Reborn', desc: 'Revives twice per run with 40% HP. Each revival gives +10% damage.', bad: '−20 max HP.',
    st: { hp: -20, as: .15 }, k: { back: .4, lives: 2, revenge: .1, blast: 0 }, tal: [
      ['Another Life', '2 more revivals', { k: { lives: 2 } }, 'timmau'], ['Golden Apple', 'Regain 0.5 HP per second', { st: { regen: .5 } }, 'i_regen'], ['Vengeance', 'Explode on revival, hit harder', { k: { revenge: .25, blast: 1 } }, 'i_dmg']] },
  thachsanh: { name: 'Strumjack', s: 'His lute freezes enemies', ic: 'dan', from: 'Vietnam', gun: 'riu', perk: 'Magic Lute', desc: 'Every 5 seconds he plays the lute and freezes nearby enemies. Frozen enemies take 50% more damage.', bad: '−5% move speed.',
    st: { spd: -.05, hp: 20, dmg: .16 }, k: { song: 5, songR: 215, songT: 1.7, songHeal: 0 }, tal: [
      ['Restless Strings', 'Play much more often', { k: { song: -1.7 } }, 'dan'], ['Heard at the Palace', '60% wider song', { k: { songR: 115 } }, 'i_range'], ['Bottomless Rice Pot', 'Each song heals 2 HP', { k: { songHeal: 2 } }, 'pho']] },
  samurai: { name: 'Stillblade', s: 'Stand still, then strike ×3', ic: 'katana', from: 'Japan', gun: 'katana', perk: 'Quick Draw', desc: 'Stand still for 0.7 seconds, then attack: every hit in the next half second is a sure ×3 crit.', bad: '−5% move speed.',
    st: { spd: -.05, hp: 20 }, k: { still: .7, iai: 3, calm: 0 }, tal: [
      ['Meditation', 'Charge twice as fast', { k: { still: -.35 } }, 'i_as'], ['One Cut', 'Charged hits deal ×5', { k: { iai: 2 } }, 'katana'], ['Still as a Mountain', 'Half damage while standing still', { k: { calm: 1 } }, 'i_armor']] },
  viking: { name: 'Grudgebeard', s: 'Attacks faster when hurt', ic: 'i_as', ex: [['i_regen', 'no regen']], from: 'Scandinavia', gun: 'riu', perk: 'Berserk', desc: 'The more HP he is missing, the faster he attacks, up to +90%.', bad: 'Cannot regenerate HP over time.',
    st: { hp: 14 }, k: { rage: .9, rageDmg: 0, wall: 0, noRegen: 1 }, tal: [
      ['Blood Drunk', 'Hit harder when hurt', { k: { rageDmg: .6 } }, 'i_dmg'], ['Honey Mead', '8% chance to heal on kill', { st: { leech: .08 } }, 'i_regen'], ['Never Step Back', '+5 armor below half HP', { k: { wall: 5 } }, 'i_armor']] },
  caoboi: { name: 'Sixshot', s: 'Every 6th shot deals ×2.5', ic: 'sung', ex: [['katana', '−30%']], from: 'Wild West', gun: 'sung', perk: 'Sixth Shot', desc: 'Every sixth shot deals ×2.5 damage.', bad: 'Melee weapons deal 30% less.',
    st: { hp: -6 }, k: { six: 6, sixMul: 2.5, pierce: 0, melee: -.3 }, tal: [
      ['Custom Cylinder', 'Every 4th shot instead', { k: { six: -2 } }, 'sung'], ['Through the Apple', 'Shots pierce 1 more enemy', { k: { pierce: 1 } }, 'ten'], ['Bounty', '+35% gems', { st: { cash: .35 } }, 'ngoc']] },
  xacuop: { name: 'Swarmhotep', s: 'The dead become scarabs', ic: 'bohung', from: 'Egypt', gun: 'bohung', perk: 'Scarab Army', desc: 'Every kill has a 30% chance to become a scarab that hunts other enemies.', bad: '−8% move speed.',
    st: { spd: -.08, hp: 6 }, k: { swarm: .3, swarmDmg: 18, curse: 0 }, tal: [
      ['Swarm', 'Twice as many scarabs', { k: { swarm: .3 } }, 'bohung'], ['Solid Gold Scarabs', 'Scarabs bite ×2.5 harder', { k: { swarmDmg: 27 } }, 'i_dmg'], ['Curse', 'Your hits slow enemies', { k: { curse: 1 } }, 'xacuop']] },
  ngokhong: { name: 'Mobkey', s: 'Summons clones to fight', ic: 'ngokhong', from: 'China', gun: 'gay', perk: 'Clones', desc: 'Every 9 seconds he summons a clone with all your weapons for 4 seconds. Clones deal half damage.', bad: '−1 armor.',
    st: { armor: -1, spd: .05, hp: 32 }, k: { clone: 9, cloneT: 4, cloneN: 1 }, tal: [
      ['Handful of Hair', 'Summon 2 clones', { k: { cloneN: 1 } }, 'ngokhong'], ['72 Transformations', 'Clones stay 3 seconds longer', { k: { cloneT: 3 } }, 'i_as'], ['Fiery Eyes', '+20% crit chance', { st: { crit: .2 } }, 'i_crit']] },
  // ----- mua bằng xu, giá nằm trong meta.js -----
  lucha: { name: 'Luchadoom', s: 'Runs people over', ic: 'gang', from: 'Mexico', gun: 'banhmi', perk: 'Bulldozer', desc: 'Keep moving for 1 second to build momentum. Then he rams anyone in his way and small enemies cannot hurt him by touch.', bad: '−10% range.',
    st: { range: -.1, hp: 14 }, k: { ram: 1, ramDmg: 24, ramArm: 0 }, tal: [
      ['Warm-Up', 'Build momentum twice as fast', { k: { ram: -.5 } }, 'hia'], ['Flying Elbow', 'Ram twice as hard', { k: { ramDmg: 24 } }, 'gang'], ['Iron Mask', '+6 armor while charging', { k: { ramArm: 6 } }, 'i_armor']] },
  robin: { name: 'Robbin\' Hood', s: 'Gems become golden arrows', ic: 'ten', from: 'England', gun: 'no', perk: 'Finders Keepers', desc: 'Every 6 gems he picks up fire a golden arrow that pierces everything.', bad: '−6 max HP.',
    st: { hp: -6, pick: .2 }, k: { gold: 6, goldDmg: 34 }, tal: [
      ['Tax the Rich', 'An arrow every 4 gems', { k: { gold: -2 } }, 'ngoc'], ['Bullseye Champion', 'Golden arrows hit 80% harder', { k: { goldDmg: 27 } }, 'i_crit'], ['Merry Men', '+30% gems, +10% move speed', { st: { cash: .3, spd: .1 } }, 'hia']] },
  gorgon: { name: 'Gorgonna', s: 'Turns enemies to stone', ic: 'gaze', from: 'Greece', gun: 'dan', perk: 'Stone Gaze', desc: 'Every 5 seconds the 3 nearest enemies turn to stone. Break them and the shards hurt everyone nearby. Bosses do not freeze, but they crack.', bad: '−4 max HP.',
    st: { hp: -4 }, k: { gaze: 5, gazeN: 3, gazeT: 2.5, shard: 26 }, tal: [
      ['Wide Eyes', 'Petrify 3 more enemies', { k: { gazeN: 3 } }, 'gaze'], ['Shrapnel', 'Shards hit twice as hard', { k: { shard: 26 } }, 'i_dmg'], ['Snake Hair', '20% chance to poison', { st: { poison: .2 } }, 'e_poison']] },
  dracula: { name: 'Count Snackula', s: 'Always hungry for blood', ic: 'k_vamp', from: 'Transylvania', gun: 'phitieu', perk: 'Midnight Snack', desc: 'Kills have an 18% chance to heal 1 HP. While above 80% HP he deals 25% more damage.', bad: 'Loses 1 HP every 3 seconds while above 30% HP.',
    st: { hp: 8 }, k: { thirst: 3, bite: .18, full: .25 }, tal: [
      ['Big Appetite', 'Heal twice as often', { k: { bite: .18 } }, 'k_vamp'], ['Well Fed', '+35% more damage above 80% HP', { k: { full: .35 } }, 'i_dmg'], ['Bat Form', '+12% speed, +12% attack speed', { st: { spd: .12, as: .12 } }, 'i_as']] },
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
};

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
  bupbe: { name: 'Nesting Doll', s: 'Cheats death once', price: 38, desc: 'Revives you once with 50% HP, then breaks.', st: {}, max: 1 },
};

const FOES = {
  cuongthi: { name: 'Hopping Zombie', hp: 12, spd: 76, dmg: 5, r: 19, size: 58, cash: 1 },
  matroi: { name: 'Will-o\'-wisp', hp: 7, spd: 132, dmg: 4, r: 15, size: 46, cash: 1 },
  duyeu: { name: 'Umbrella Ghost', hp: 16, spd: 60, dmg: 5, r: 19, size: 58, cash: 2, shoot: 2.8 },
  bingo: { name: 'Jack-o\'-lantern', hp: 24, spd: 92, dmg: 7, r: 21, size: 58, cash: 2 },
  wolf: { name: 'Frost Wolf', hp: 15, spd: 104, dmg: 6, r: 19, size: 58, cash: 2, dash: [210, .5, 430, .42, 1.6], k: 1.1 },
  mummy: { name: 'Mummy', hp: 15, spd: 62, dmg: 6, r: 19, size: 62, cash: 2, again: 1 },
  imp: { name: 'Lava Imp', hp: 11, spd: 112, dmg: 5, r: 18, size: 56, cash: 2 },
  chantinh: { name: 'Ogre', hp: 85, spd: 82, dmg: 10, r: 29, size: 88, cash: 6, elite: 1, k: 1.1 },
  nhannguu: { name: 'Minotaur', hp: 210, spd: 74, dmg: 13, r: 40, size: 126, cash: 26, elite: 1, dash: [420, .75, 520, .7, 1], k: 1.1 },
  holy: { name: 'Nine-Tailed Fox', hp: 1, spd: 96, dmg: 13, r: 56, size: 190, cash: 0, boss: true },
  jotun: { name: 'Frost Giant', hp: 1, spd: 78, dmg: 15, r: 60, size: 190, cash: 0, boss: true },
  anubis: { name: 'Anubis', hp: 1, spd: 84, dmg: 13, r: 48, size: 190, cash: 0, boss: true },
  dragon: { name: 'Lava Dragon', hp: 1, spd: 90, dmg: 15, r: 62, size: 190, cash: 0, boss: true },
};

// Chỉ số hiện bằng hình: [biểu tượng, tên, kiểu số]
const STAT = {
  hp: ['timmau', 'Max HP', 'n'], dmg: ['i_dmg', 'Damage', '%'], as: ['i_as', 'Attack speed', '%'], crit: ['i_crit', 'Crit chance', '%'], armor: ['i_armor', 'Armor', 'n'], range: ['i_range', 'Range', '%'],
  spd: ['hia', 'Move speed', '%'], regen: ['i_regen', 'HP per second', 'n'], pick: ['namcham', 'Pickup range', '%'], cash: ['ngoc', 'Gems', '%'], burn: ['hoama', 'Burn chance', '%'], poison: ['e_poison', 'Poison chance', '%'], stun: ['e_stun', 'Stun chance', '%'], critD: ['i_crit', 'Crit damage', '%'], low: ['i_dmg', 'Damage below half HP', '%'], leech: ['i_regen', 'Heal on kill', '%'],
};
