# Folklash: hướng dẫn cho AI (hoặc người) tiếp nhận dự án

Đọc hết file này trước khi sửa code. Mọi thứ dưới đây mô tả code ở nhánh `main` lúc viết; nếu code nói khác thì tin code, rồi sửa lại file này.

## 1. Game là gì

Roguelike trên trình duyệt kiểu Brotato: nhân vật đi lại, vũ khí tự đánh, hết wave thì chọn kỹ năng và vào shop. Nhân vật, vũ khí và quái trộn văn hoá Việt Nam với thế giới. Làm chơi cho vui, không bán.

Một ván thường có 8 wave (`CFG.waves`) rồi tới trùm: ngã ba trước wave 3, 6, 8, tinh anh ở wave 4 và 7. Trong code, `run.wave` đếm từ 0, nên trùm thường là `run.wave === 8`, còn `LAST === 8` là số wave trước trùm.

Đang có: 26 tướng, 12 map, 36 vũ khí gốc và 18 món hợp thể, 42 món đồ (4 món nguyền rủa), 7 bộ giáp (mỗi bộ mũ, áo, giày), 12 sticker dán vũ khí, 20 bảo vật, 8 thú cưng. Chế độ: Danger 1–5, Endless, Daily Tale, Boss Rush, 18 Tall Tales, Practice.

## 2. Ý muốn của chủ dự án

- Trả lời chủ dự án bằng tiếng Việt, ngắn, thân mật (xưng "tui", gọi "bạn").
- **Mọi chữ trong game là tiếng Anh**: tên game, tướng, vũ khí, mô tả. Tên thích chơi chữ (Pinocchi-Oh-No, Reel Deal). Chú thích trong code là tiếng Việt.
- **Ít chữ trên màn hình.** Hình và con số trước, một câu thật ngắn, bấm vào mới hiện mô tả đầy đủ.
- Giữ bản web. Đừng đổi sang engine, framework hay công cụ build nếu chủ dự án không yêu cầu.
- Máu giữ nguyên từ wave này sang wave sau. Đây là chủ ý, không phải lỗi.
- Thoát giữa trận rồi Continue thì vào lại đúng chỗ đang đánh, không được đánh lại wave từ đầu.
- Làm trên `main`, không cần pull request. Hỏi trước khi push nếu chủ dự án chưa bảo push.

## 3. Chạy game

JavaScript, HTML, CSS thuần; Canvas 2D và WebAudio. Game không cần npm, không có bước build.

```sh
python3 -m http.server 8000
# mở http://localhost:8000
```

Nên chạy qua server, vì `fx.js` là module và trình duyệt thường chặn module khi mở thẳng file. Thiếu nó thì game vẫn chạy, chỉ mất hiệu ứng nền menu. Font lấy từ Google Fonts.

Game cũng được đặt trên một trang riêng tư ở claude.ai của chủ dự án. Push GitHub **không** tự cập nhật trang đó, và ngược lại. `window.claude` chỉ có ở đó, dùng để lưu tiến trình lên kho của người chơi; ở nơi khác game tự lưu bằng `localStorage`.

## 4. Cấu trúc

Các file trong `js/` là `<script>` thường (trừ `fx.js`), dùng chung một không gian tên toàn cục. **Thứ tự trong `index.html` có ý nghĩa.**

Mọi thứ của game nằm trong `js/`, đúng sáu thư mục con. **Đừng thêm thư mục, và đừng tạo file mới cho từng món nhỏ**: tìm file cùng loại mà viết tiếp. Chỉ map mới và tướng có lối chơi riêng mới đáng một file.

| Thư mục, file | Trong đó có |
|---|---|
| `js/engine/` | Máy chạy game |
| `pix.js` | Bộ vẽ pixel, hình tướng (`HERO`) |
| `shelf.js` | **Kho hình trong trận** (`sprite`, `cache`): cất, giới hạn dung lượng, tự vẽ lại khi hình bị trống |
| `game.js` | Mô phỏng, đánh nhau, âm thanh, vẽ trận, vòng lặp |
| `music.js`, `fx.js` | Nhạc nền; hiệu ứng nền menu (module duy nhất) |
| `js/art/` | Hình vẽ |
| `beasts.js`, `icons.js`, `scenes.js` | Quái và trùm (`BEAST`); vũ khí, đồ, biểu tượng (`ART`); cảnh nền từng tướng (`LANDS`) |
| `js/play/` | Luật chơi và nội dung |
| `data.js` | **Số liệu**: `CFG`, `CHARS`, `WEAPONS`, `ITEMS`, `SKILLS`, `FOES`, `OMENS`, `DANGER` |
| `weapons.js` | Vũ khí thêm (`MORE`, `CRAFT`, `W.toys`) |
| `foes.js` | Quái thêm, cách nghĩ của chúng (`PACK`), biến dị (`MUTS`) |
| `ult.js` | Tuyệt chiêu (`ULTS`), chiêu trùm lúc nổi giận (`WRATH`), phản ứng (`REACT`) |
| `folk.js`, `troupe.js` | Người lạ (`MEETS`), bảo vật (`RELICS`) |
| `pets.js` | Thú cưng, trang phục, Campfire |
| `events.js` | Quests, Wanted, miếu, bình gốm, Dares |
| `past.js` | Bóng ma ván trước, quái cầm vũ khí đã bán, đồ nguyền rủa |
| `roads.js` | Ngã ba trước wave 3, 6, 8 (Crossroads) và bốn việc trên đường (`JOBS`, `W.job`) |
| `gear.js` | Giáp: hình (`SUIT_ART`), số liệu và tên (`ARMOR`), mua, mặc, chiêu của bộ |
| `stickers.js` | Sticker: hình (`STICK_ART`), chỉ số và chữ (`STICKS`), gói trong shop, dán và lột, sức mạnh |
| `modes.js`, `gym.js` | Daily Tale, Boss Rush, Tall Tales, luật lạ (`TWISTS`); Practice |
| `js/heroes/` | Tướng có lối chơi riêng, mỗi tướng (hoặc cặp) một file |
| `js/maps/` | `maps.js` (4 map đầu, luật vẽ sân), mỗi map sau một file; `locals.js`: quái địa phương thứ hai |
| `js/ui/` | Giao diện |
| `meta.js` | Xu, giá tướng, thành tựu, lưu tiến trình, kiểm tra ván lưu, Passport |
| `panels.js` | Lửa trại và câu nói, Settings, tay cầm |
| `ui.js` | Menu, shop, HUD, điều khiển, `localStorage`, khởi động. Nạp cuối cùng |
| `style.css` | Toàn bộ kiểu dáng |
| `pixelfx/` | Thư viện hiệu ứng ngoài, giấy phép MIT, đừng sửa và giữ `LICENSE.txt` |

### Trạng thái chính

- `G`: trạng thái chung (`phase`, `paused`, `run`, `manual`, `mute`).
- `G.run`: ván đang chơi, chỉ chứa dữ liệu thuần nên lưu được bằng JSON.
- `W`: trận đang đánh. `W.p` người chơi, `W.foes` quái, `W.s` chỉ số đã tính, `W.k` thông số nội tại đã cộng tài năng, `W.guns`, `W.shots`, `W.bad` (đạn quái), `W.ult`.
- `META`: tiến trình giữ mãi. Lưu ở `localStorage.tuxu` (tên cũ của game). **Đừng đổi khoá này**, đổi là mất tiến trình người chơi.

Mỗi khung hình: `frame()` gọi `turn()` (trong đó có `step(dt)`, mô phỏng), `tendShelf()` (chăm kho hình), `draw()`, rồi `hud()`. Tâm sân là `(0,0)`, bán kính sân `R = CFG.R`.

## 5. Chỗ dễ sai

1. **Trùng tên toàn cục là hỏng cả file.** Lệnh này phải không in ra gì:
   ```sh
   cat js/*/*.js | grep -oP "^(const|let|function|class) \K\w+" | sort | uniq -d
   ```
2. `$` được khai báo trong `ui.js`, nạp gần cuối. File nạp trước chỉ được dùng `$` bên trong hàm, không dùng ngay lúc nạp.
3. **Trạng thái mới trong `W` phải sống sót qua lưu/tiếp tục.** Thêm tên khoá vào `FROZEN` (hoặc `FROZEN_LISTS` nếu là mảng) trong `game.js`. Giá trị phải chuyển được sang JSON: không để hàm, `Set`, hay tham chiếu tới một con quái.
4. **Thêm trường vào `G.run`** thì xem `goodRun()` trong `meta.js`: ván lưu cũ thiếu trường đó vẫn phải mở được.
5. `META` gộp từ hai máy bằng cách lấy số lớn hơn, nên bộ đếm chỉ được tăng. Xu không lưu thẳng mà tính ra ở `coins()`.
6. Mọi `ic` phải có hình trong `ART` hoặc `BEAST` (món giáp như `metal_hat` thì `GEARS` tự vẽ). Biểu tượng máu là `timmau`, tốc độ là `hia` (không có `i_hp`, `i_spd`).
7. Trình duyệt có thể không mở được âm thanh. Dùng `tone()`, `noise()`, `sfx()` có sẵn, đừng gọi thẳng `ac`.
8. `G.manual = true` tắt vòng lặp tự chạy, tiếng và việc lưu ván. Chỉ dùng khi test.
9. Tôn trọng `calm` (người chơi tắt chuyển động) khi thêm rung hay chớp.
10. **Hồi máu phải đi qua `heal(n)` (trong trận) hoặc `mend(run, q)` (ngoài trận)**, và nút hồi máu hỏi `canHeal(run)`. Cộng thẳng vào `hp` là Heavy Crown mất tác dụng.
11. `META.past` (bóng ma đang đợi) là ngoại lệ của luật gộp hai máy: bản có `t` mới hơn thắng, xem `newerPast()`.
12. **Đừng tự giữ canvas chứa hình.** Điện thoại thiếu bộ nhớ có thể xoá trắng canvas mà không báo (đợt 93: tướng và quái biến mất, sân vẫn còn). Hình trong trận luôn lấy qua `put()` hoặc `sprite()` mỗi lần vẽ, đừng cất kết quả lại, vì kho có thể vừa vẽ lại.
13. `frame()` bắt lỗi từng khung hình nên game không đứng, nhưng mỗi lỗi vẫn hiện một lần ở console và vẫn làm hỏng test.
14. Màn chọn giữa wave (tài năng, kỹ năng, bảo vật, người lạ) luôn phải có nút Skip: chèn `SKIP` vào trong `.passes`, `skipPick()` lo phần còn lại. Riêng ngã ba thì Quiet Road chính là "không chọn".
15. `modes.js` lấy danh sách map ngay lúc nạp, nên map nạp sau nó phải tự nối thêm vào `RUSH`, `RUSH_HP` và `RUSH_DMG`; xem `market.js`, `torii.js`, `court.js`, `splash.js`. Ba mảng phải dài bằng nhau.
16. Sổ quái (`PAGES`) được lập ở đầu `ui.js`, lúc mọi map đã nạp. Đừng lập sớm hơn, quái của map nạp sau sẽ bị sót.

## 6. Thêm nội dung

**Tướng mới.** Lấy `boulder.js` hoặc `peak.js` làm mẫu, vì gần như mọi thứ của hai tướng nằm trong đó:
- Trong file của tướng: `CHARS` (thêm **cuối cùng** để giữ thứ tự), `HERO`, `LANDS`, `SKIN`, `STARTERS` (3 vũ khí), `ULTS`, hình mới trong `ART`.
- `panels.js`: 2 câu trong `QUIPS`. `meta.js`: `HERO_PRICE` và nên có một thành tựu trong `ACH`.
- `game.js`: gọi hàm `step…` cạnh `if (k.rock) stepRock(dt)`, gọi hàm vẽ trong `draw()`, thêm khoá vào `FROZEN`.
- `ui.js`: dòng trạng thái nội tại trong `perkState()`.
- `style.css`: số cột của `.chars` và `.faces`. Nạp file mới trong `index.html`.
- Dữ liệu riêng của tuyệt chiêu nằm trong `W.ult`; đừng đặt tên `L` cho mảng khác loại, vì Sisyphew vẽ đá từ `W.ult.L`.
- Con quái Rule of Thumb đang cưỡi (`W.ride.e`) đã rời `W.foes`; `freezeFight` tự trả nó về sân khi lưu.

**Vũ khí mới.** Viết tiếp vào `weapons.js`, lấy phần cuối file (Reel Deal trở đi) làm mẫu: `ART`, `WEAPONS`, `POSE`, `FIRE`, `MORE[id]`; thêm id vào hàng `case` dài trong `stepGun()` (`game.js`). Món để lại trên sân thì vào `W.toys` và có hàm trong `CRAFT`. Hợp thể khai báo `fuse: ['a', 'b']`; mỗi vũ khí gốc chỉ thuộc một công thức.

**Map mới.** Lấy `court.js` hoặc `splash.js` làm mẫu: `MAPS`, `BOSS`, `BEAST`, `FOES`, `LANDS`, `FLOOR`, ba mảng `RUSH…`, và nhạc trong `music.js`. Luật riêng của map có hàm `step…` gọi trong `step()`, hàm vẽ gọi trong `draw()`, trạng thái thêm vào `FROZEN`. Quái có `dip: 1` thì lúc `e.down > 0` là đang lặn (chỉ thấy gợn nước), xem `goUnder()`.

**Bảo vật, thú cưng, người lạ.** Lấy `troupe.js` làm mẫu, đủ cả ba. Hình người lạ (`m_…`) nằm trong `HERO`, hình thú cưng (`pet_…`) nằm trong `BEAST`. Biến đếm trong trận của bảo vật thì thêm khoá vào `FROZEN`.

**Đồ, kỹ năng.** Thường chỉ cần thêm một dòng trong `data.js` và hình trong `icons.js`. Đồ có `curse: 1` là đồ nguyền rủa: chỉ vào shop qua `dealCurse()`, không bao giờ được tặng (`freeItem`).

**Bộ giáp.** Thêm một mục cùng tên vào `SUIT_ART` (ba hàm vẽ `hat`, `top`, `boot`, theo khung của tướng trong `pix.js`, đừng che mắt) và `ARMOR` (tên, chỉ số ba món, `two` cho hai món, `s`/`pow` cho ba món), rồi viết chiêu trong `stepGear`/`gearKill`. `run.gear` chỉ ghi tên bộ cho từng ô. Món bày trong shop có `gear: 1`; tra món bất kỳ trên kệ bằng `goods(o)`. Hình tướng đang mặc đồ: `dress(gait(...))` trong trận, `meKey(run)` ngoài giao diện.

**Sticker.** Mỗi miếng có một chỉ số cho riêng vũ khí mang nó và một sức mạnh. Thêm một mục cùng tên vào `STICKS` và `STICK_ART`; bản lấp lánh (id thêm `2`, gấp đôi chỉ số) tự sinh ra. Sức mạnh viết trong `stickFire` (lúc ra đòn), `stickHit` (trúng), `stickKill` (hạ gục) hoặc `stickMul` (nhân sát thương). Vũ khí mang sticker ở `w.st`, miếng chưa dán ở `run.stk`, gói đang mở ở `run.pack`. Đòn mang dấu sticker nhờ `op.st`/`op.sd`: vũ khí mới phải truyền `op` (hoặc `{ ...op }`) vào mọi viên đạn, vũng lửa và lần gọi `hurtFoe`, nếu không sticker trên nó sẽ chết; bài `stickers` kiểm cả 54 vũ khí. Sát thương phụ do sticker gây ra luôn là `dot: 1` để không tự gọi lại mình.

**Quest, Tall Tale, luật lạ.** Quest nằm trong `QUESTS` (`events.js`), thêm **cuối hàng**. Tall Tale thêm vào cuối `TALL` (`modes.js`), nhớ sửa số trong thành tựu `tall2`; vũ khí có sticker viết dạng `'katana3+hot2'`. Luật lạ nằm trong `TWISTS`; có `tall: 1` thì không ra trong Daily Tale.

**Việc ở ngã ba.** Thêm một mục trong `JOBS` (`roads.js`): `start` trả về dữ liệu thuần, `step` gọi `jobDone`/`jobLost`, `pay` trao thưởng. Việc cũng là một điềm (`run.omens[wave]`) nhưng giấu khỏi danh sách, nên lưu ván và shop không cần sửa.

**Quái cầm vũ khí.** Gán `e.guns = armOf([{ id, lv }])` cho một con quái là nó tự đánh bằng món đó (`stepArm` trong `past.js`). Vũ khí mới mặc định thành đạn bắn thẳng; muốn khác thì thêm id vào `FANS`, `LOBS` hoặc `ROUND`.

Hình tướng, quái quay mặt sang phải; vũ khí chĩa sang phải. Hình `ART` nằm trong khung −50..50.

## 7. Kiểm tra trước khi push

Bộ test nằm trong `tests/`, chạy game thật trong Chromium, tự mở server riêng. Chỉ `tests/` mới cần cài thêm, game thì không:

```sh
npm i --no-save playwright && npx playwright install chromium   # lần đầu
node tests/run.js                    # chạy hết, khoảng 4 phút
node tests/run.js hero map-torii     # chỉ những bài có tên chứa các chữ này
node tests/run.js fuzz 60            # chơi ngẫu nhiên 60 giây, bắt lỗi, NaN và ván lưu hỏng
node tests/run.js monkey 60          # bấm loạn mọi nút trên 4 cỡ màn hình, bắt lỗi, kẹt màn hình, chữ tràn nút
PICS=1 node tests/run.js map-court   # chụp thêm ảnh soi hình, bài nào có hỗ trợ
node tests/run.js bot giong 10 drum 0   # bot đánh 10 ván, in tỉ lệ thắng (tướng, số ván, map, Danger)
MODE=rush node tests/run.js bot giong 10       # bot chạy Boss Rush; MODE=endless thì chơi tiếp sau khi thắng, MODE=tall thì thay tên tướng bằng số thứ tự truyện (0–17)
```

- `HỎNG` là lỗi thật. `chập chờn` là sai lúc chạy chung nhưng chạy riêng thì qua, thường do máy bận.
- Mỗi bài trong `tests/cases/` là một file độc lập; sai thì in `SAI` kèm dữ liệu. Ảnh chụp màn hình rơi vào `tests/out/` (không commit).
- Thêm nội dung mới thì thêm một bài. Lấy `heroes-son-thumb.js` làm mẫu.
- Bot chơi vụng hơn người, nên chỉ dùng số của nó để so trước với sau, ít nhất 10 ván mỗi lần. Ở Danger 0, mức đang nhắm là khoảng 50–90% tuỳ map.

Sửa giao diện thì xem lại ở 1280×720, 390×844, 360×640 và 844×390. Nút trên điện thoại nên rộng từ 44px. Sửa số liệu thì nhớ là đổi một vũ khí ảnh hưởng tới mọi tướng.

## 8. Chưa làm, chưa kiểm

- Chủ dự án chơi thử trên điện thoại thật. Lỗi mất hình ở đợt 93 chỉ tái hiện được bằng cách xoá kho hình, chưa thấy tận mắt trên máy thật. Tay cầm thật thì chưa thử.
- Nhạc và tiếng chưa được chỉnh theo tai người nghe.
- Độ khó được đo bằng bot, chưa phải bằng người chơi. Khó nhất là Storm Lagoon, Torii Story, Checkmate Court và Splash Hit.
- Ý tưởng còn để dành: mã lưu (chép tiến trình qua máy khác bằng một đoạn mã); tướng, trang phục, vũ khí và luật Tall Tales mới.
