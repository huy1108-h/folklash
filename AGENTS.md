# Folklash: hướng dẫn cho AI (hoặc người) tiếp nhận dự án

Đọc hết file này trước khi sửa code. Mọi thứ dưới đây mô tả code ở nhánh `main` lúc viết; nếu code nói khác thì tin code, rồi sửa lại file này.

## 1. Game là gì

Roguelike trên trình duyệt kiểu Brotato: nhân vật đi lại, vũ khí tự đánh, hết wave thì chọn kỹ năng và vào shop. Nhân vật, vũ khí và quái trộn văn hoá Việt Nam với thế giới. Làm chơi cho vui, không bán.

Một ván thường có 8 wave (`CFG.waves`): tinh anh ở wave 4 và 7, trùm ở wave 8. Trong code, `run.wave` đếm từ 0, nên trùm thường là `run.wave === 8`, còn `LAST === 8` là số wave trước trùm.

Đang có: 24 tướng, 10 map, 36 vũ khí gốc và 18 món hợp thể, 38 món đồ, 17 bảo vật, 7 thú cưng. Chế độ: Danger 1–5, Endless, Daily Tale, Boss Rush, 10 Tall Tales, Practice.

## 2. Ý muốn của chủ dự án

- Trả lời chủ dự án bằng tiếng Việt, ngắn, thân mật (xưng "tui", gọi "bạn").
- **Mọi chữ trong game là tiếng Anh**: tên game, tướng, vũ khí, mô tả. Tên thích chơi chữ (Pinocchi-Oh-No, Reel Deal). Chú thích trong code là tiếng Việt.
- **Ít chữ trên màn hình.** Hình và con số trước, một câu thật ngắn, bấm vào mới hiện mô tả đầy đủ.
- Giữ bản web. Đừng đổi sang engine, framework hay công cụ build nếu chủ dự án không yêu cầu.
- Máu giữ nguyên từ wave này sang wave sau. Đây là chủ ý, không phải lỗi.
- Thoát giữa trận rồi Continue thì vào lại đúng chỗ đang đánh, không được đánh lại wave từ đầu.
- Làm trên `main`, không cần pull request. Hỏi trước khi push nếu chủ dự án chưa bảo push.

## 3. Chạy game

JavaScript, HTML, CSS thuần; Canvas 2D và WebAudio. Không có npm, không có bước build.

```sh
python3 -m http.server 8000
# mở http://localhost:8000
```

Nên chạy qua server, vì `fx.js` là module và trình duyệt thường chặn module khi mở thẳng file. Thiếu nó thì game vẫn chạy, chỉ mất hiệu ứng nền menu. Font lấy từ Google Fonts.

Game cũng được đặt trên một trang riêng tư ở claude.ai của chủ dự án. Push GitHub **không** tự cập nhật trang đó, và ngược lại. `window.claude` chỉ có ở đó, dùng để lưu tiến trình lên kho của người chơi; ở nơi khác game tự lưu bằng `localStorage`.

## 4. Cấu trúc

Các file `.js` là `<script>` thường (trừ `fx.js`), dùng chung một không gian tên toàn cục. **Thứ tự trong `index.html` có ý nghĩa.**

| Việc | File |
|---|---|
| Bộ vẽ pixel, hình tướng (`HERO`) | `pix.js` |
| Hình quái và trùm (`BEAST`) | `beasts.js` |
| Hình vũ khí, đồ, biểu tượng (`ART`) | `art.js` |
| **Số liệu**: `CFG`, `CHARS`, `WEAPONS`, `ITEMS`, `SKILLS`, `FOES`, `OMENS`, `DANGER` | `data.js` |
| Mô phỏng, đánh nhau, âm thanh, vẽ trận, vòng lặp | `game.js` |
| Vũ khí thêm (`MORE`, `CRAFT`) | `arms.js`, `toys.js`, `craft.js` |
| Quái thêm và cách nghĩ của chúng (`PACK`) | `pack.js`, `crew.js`, `local.js`, `wild.js` |
| Cảnh nền từng tướng (`LANDS`) | `scenes.js` |
| Map (`MAPS`, `BOSS`) | `maps.js`, `sky.js`, `vault.js`, `woods.js`, `market.js`, `torii.js` |
| Tướng có lối chơi riêng | `spider`, `banyan`, `rewilder`, `charmer`, `seoul`, `zade`, `dozer`, `boulder` (`.js`) |
| Tuyệt chiêu (`ULTS`), chiêu trùm khi nổi giận (`WRATH`) | `ult.js`, `wrath.js` |
| Xu, giá tướng, thành tựu, lưu tiến trình, kiểm tra ván lưu | `meta.js` |
| Chế độ chơi | `daily.js`, `rush.js`, `tall.js`, `gym.js` |
| Người lạ giữa wave | `folk.js`, `guests.js` |
| Bảo vật, thú cưng, trang phục, Campfire | `relics.js`, `pets.js`, `skins.js`, `camp.js` |
| Việc phụ trong ván | `quests.js`, `wanted.js`, `shrine.js`, `jars.js`, `dares.js`, `react.js`, `mutant.js` |
| Nhạc, tay cầm, lửa trại và câu nói, Settings, Passport | `music.js`, `pad.js`, `cozy.js`, `sets.js`, `passport.js` |
| Menu, shop, HUD, điều khiển, `localStorage`, khởi động | `ui.js` |
| Giao diện | `style.css` |
| Thư viện hiệu ứng ngoài, giấy phép MIT, đừng sửa và giữ `LICENSE.txt` | `pixelfx/` |

### Trạng thái chính

- `G`: trạng thái chung (`phase`, `paused`, `run`, `manual`, `mute`).
- `G.run`: ván đang chơi, chỉ chứa dữ liệu thuần nên lưu được bằng JSON.
- `W`: trận đang đánh. `W.p` người chơi, `W.foes` quái, `W.s` chỉ số đã tính, `W.k` thông số nội tại đã cộng tài năng, `W.guns`, `W.shots`, `W.bad` (đạn quái), `W.ult`.
- `META`: tiến trình giữ mãi. Lưu ở `localStorage.tuxu` (tên cũ của game). **Đừng đổi khoá này**, đổi là mất tiến trình người chơi.

Mỗi khung hình: `frame()` gọi `step(dt)` (mô phỏng), `draw()`, rồi `hud()`. Tâm sân là `(0,0)`, bán kính sân `R = CFG.R`.

## 5. Chỗ dễ sai

1. **Trùng tên toàn cục là hỏng cả file.** Lệnh này phải không in ra gì:
   ```sh
   cat *.js | grep -oP "^(const|let|function|class) \K\w+" | sort | uniq -d
   ```
2. `$` được khai báo trong `ui.js`, nạp gần cuối. File nạp trước chỉ được dùng `$` bên trong hàm, không dùng ngay lúc nạp.
3. **Trạng thái mới trong `W` phải sống sót qua lưu/tiếp tục.** Thêm tên khoá vào `FROZEN` (hoặc `FROZEN_LISTS` nếu là mảng) trong `game.js`. Giá trị phải chuyển được sang JSON: không để hàm, `Set`, hay tham chiếu tới một con quái.
4. **Thêm trường vào `G.run`** thì xem `goodRun()` trong `meta.js`: ván lưu cũ thiếu trường đó vẫn phải mở được.
5. `META` gộp từ hai máy bằng cách lấy số lớn hơn, nên bộ đếm chỉ được tăng. Xu không lưu thẳng mà tính ra ở `coins()`.
6. Mọi `ic` phải có hình trong `ART` hoặc `BEAST`. Biểu tượng máu là `timmau`, tốc độ là `hia` (không có `i_hp`, `i_spd`).
7. Trình duyệt có thể không mở được âm thanh. Dùng `tone()`, `noise()`, `sfx()` có sẵn, đừng gọi thẳng `ac`.
8. `G.manual = true` tắt vòng lặp tự chạy, tiếng và việc lưu ván. Chỉ dùng khi test.
9. Tôn trọng `calm` (người chơi tắt chuyển động) khi thêm rung hay chớp.
10. `rush.js` lấy danh sách map ngay lúc nạp, nên map nạp sau nó phải tự nối thêm vào `RUSH`, `RUSH_HP` và `RUSH_DMG`; xem `market.js`, `torii.js`. Ba mảng phải dài bằng nhau.

## 6. Thêm nội dung

**Tướng mới.** Lấy `boulder.js` làm mẫu, vì gần như mọi thứ của hai tướng nằm trong đó:
- Trong file của tướng: `CHARS` (thêm **cuối cùng** để giữ thứ tự), `HERO`, `LANDS`, `SKIN`, `STARTERS` (3 vũ khí), `ULTS`, hình mới trong `ART`.
- `cozy.js`: 2 câu trong `QUIPS`. `meta.js`: `HERO_PRICE` và nên có một thành tựu trong `ACH`.
- `game.js`: gọi hàm `step…` cạnh `if (k.rock) stepRock(dt)`, gọi hàm vẽ trong `draw()`, thêm khoá vào `FROZEN`.
- `ui.js`: dòng trạng thái nội tại trong `perkState()`.
- `style.css`: số cột của `.chars` và `.faces`. Nạp file mới trong `index.html`.

**Vũ khí mới.** Lấy `craft.js` làm mẫu: `ART`, `WEAPONS`, `POSE`, `FIRE`, `MORE[id]`; thêm id vào hàng `case` dài trong `stepGun()` (`game.js`). Món để lại trên sân thì vào `W.toys` và có hàm trong `CRAFT`. Hợp thể khai báo `fuse: ['a', 'b']`; mỗi vũ khí gốc chỉ thuộc một công thức.

**Map mới.** Lấy `torii.js` làm mẫu: `MAPS`, `BOSS`, `BEAST`, `FOES`, `LANDS`, và nhạc trong `music.js`.

**Đồ, kỹ năng.** Thường chỉ cần thêm một dòng trong `data.js` và hình trong `art.js`.

Hình tướng, quái quay mặt sang phải; vũ khí chĩa sang phải. Hình `ART` nằm trong khung −50..50.

## 7. Kiểm tra trước khi push

Repo chưa có bộ test tự động. Tối thiểu hãy chạy đoạn dưới (cần Playwright và server ở cổng 8000). Mỗi tướng đánh 2 trận, rải đủ mọi map, có tung tuyệt chiêu và lưu/mở lại giữa trận:

```js
// smoke.js  ->  node smoke.js
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(), p = await b.newPage(), errs = [];
  p.on('pageerror', e => errs.push(e.message));
  await p.goto('http://localhost:8000/'); await p.waitForTimeout(500);
  const n = await p.evaluate(() => {
    G.manual = true; let n = 0; const maps = Object.keys(MAPS);
    for (const [i, h] of Object.keys(CHARS).entries()) for (const wave of [2, LAST]) {
      newRun(h, maps[(i + wave) % maps.length]); G.run.omens = {}; G.run.wave = wave; rollOffers(G.run); startFight();
      for (let t = 0; t < 400 && G.phase === 'fight'; t++) {
        W.p.inv = 1; input.x = Math.cos(t / 40); input.y = Math.sin(t / 40);
        if (t === 100) { W.juice = 99; castUlt(); }
        if (t === 200) { const z = JSON.parse(JSON.stringify(freezeFight())); startFight(); thawFight(z); }
        step(1 / 40); if (t % 50 === 0) draw();
        if (!isFinite(W.p.x + W.p.hp)) throw Error('NaN: ' + h);
      }
      n++;
    }
    return n;
  });
  console.log(n, 'fights', errs.length ? errs : 'OK'); await b.close();
})();
```

Sửa giao diện thì xem lại ở 1280×720, 390×844, 360×640 và 844×390. Nút trên điện thoại nên rộng từ 44px. Sửa số liệu thì nhớ là đổi một vũ khí ảnh hưởng tới mọi tướng.

## 8. Chưa làm, chưa kiểm

- Chưa thử trên điện thoại thật và tay cầm thật, mới giả lập trong trình duyệt.
- Nhạc và tiếng chưa được chỉnh theo tai người nghe.
- Độ khó được đo bằng bot, chưa phải bằng người chơi. Khó nhất là Storm Lagoon và Torii Story.
- Ý tưởng còn để dành: thêm bảo vật, thú cưng, trang phục, người lạ giữa wave, map mới; đo lại Danger, Boss Rush và Endless với hai tướng mới nhất.
