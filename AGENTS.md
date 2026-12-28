# Folklash: bàn giao cho AI (hoặc người) tiếp nhận

Đọc hết file này trước khi sửa code. Nếu code nói khác file này thì tin code, rồi sửa lại file này.

Các file tài liệu, mỗi file một việc:
- **AGENTS.md** (file này): hiểu game, hiểu ý chủ dự án, cách làm việc, chỗ dễ hỏng, cách thêm nội dung.
- **[STRUCTURE.md](STRUCTURE.md)**: cây thư mục, muốn sửa gì thì mở file nào.
- **[CHANGELOG.md](CHANGELOG.md)**: nhật ký cập nhật từ đầu.
- **[IDEAS.md](IDEAS.md)**: nơi lưu các đề xuất từ đợt 164.

## 1. Game là gì

Roguelike trên trình duyệt kiểu Brotato: nhân vật đi lại, vũ khí tự đánh, hết wave thì chọn kỹ năng và vào shop. Nhân vật, vũ khí và quái trộn văn hoá Việt Nam với thế giới, tên thích chơi chữ. Làm chơi cho vui, không bán.

### Một ván diễn ra thế nào

1. Chọn tướng, vũ khí khởi đầu, map, độ khó.
2. Đánh wave 25–40 giây. Quái rơi ngọc (tiền trong ván) và tim (hồi máu). Hạ quái làm đầy thanh tuyệt chiêu.
3. Hết wave: chọn kỹ năng (wave 2 và 5 là tài năng riêng của tướng), đôi khi gặp người lạ. Sau tinh anh thì chọn bảo vật.
4. Trước wave 3, 6, 8 có ngã ba: một đường có điềm lạ, một đường có việc phải làm, một đường yên ổn.
5. Vào shop: vũ khí, đồ, giáp, gói sticker. Hai món cùng loại cùng cấp thì ghép lên cấp, hai món đúng công thức thì hợp thể.
6. Tinh anh ở wave 4 và 7. Sau 8 wave là trùm của map, còn nửa máu thì trùm nổi giận. Thắng rồi có thể đánh tiếp Endless.

Giữa các ván, xu dùng để mở tướng, map, thú cưng, Campfire. Trong code, `run.wave` đếm từ 0, nên trùm thường là `run.wave === 8`, còn `LAST === 8` là số wave trước trùm.

### Đang có

32 tướng, 13 map, mỗi map một đội 6 tới 9 loại quái riêng (48 loại chỉ có từ đợt 133), 51 vũ khí gốc, 8 vũ khí Forbidden, 24 món hợp thể và 8 món ghép ba (Triple Threat), 66 món đồ (4 món nguyền rủa, 14 chiến lợi phẩm trùm, 4 món của CEO, 4 kỷ vật Cryptid), 17 món ăn, 6 kiểu thời tiết, kẻ thù riêng (Nothing Personal, 4 chức), 5 lớp tướng, 12 kỹ năng chung và 15 kỹ năng riêng theo lớp, 15 bộ giáp và 6 tổ hợp Mix & Match (3 mảnh khác bộ), 12 sticker (mỗi miếng bốn bản: thường, Shiny, Holo, Misprint), bốn bậc độ hiếm (Rumor, Tale, Legend, Myth), 12 tật và 20 vũ khí Myth, mỗi tướng có hạng tự cày và tài năng thứ tư, 20 bảo vật, 19 người lạ, 8 thú cưng mua bằng xu và 3 con là quà của Book, 15 trang phục (11 bộ là quà của Book), 8 dạng tiến hoá, 32 vũ khí có hai kiểu đánh ở cấp 4, 5 đội quái, 13 màn Encore, 22 tuyệt chiêu đôi, 8 dịp lễ (mỗi dịp một trò và một cái mũ), 182 huy hiệu (123 cái có ba bậc đồng, bạc, vàng), 15 phản ứng đủ mọi cặp hiệu ứng cộng một cú nổ lớn, mỗi cái ba cấp, ghim được ba cái lên tướng, Book 15 trang (có Pets và Limited), 8 sinh vật bí ẩn (Cryptid Currency) và quầy Blurry Mart trong Market, 20 thành tựu bí mật và 13 cánh cửa giấu (trả bằng Hush Money), 8 nghề tay trái (mua bằng Hush Money). Chế độ: Danger 1–5, Endless, Daily Tale, Boss Rush, 18 Tall Tales, truyện 12 chương và chương kết (The Missing Pages), 13 trang kể lại từ phía trùm (The Other Side, mua bằng Hush Money), Home and Away (lưu diễn năm chặng, mỗi tướng có 4 map hợp và 4 map kỵ), Practice.

## 2. Đang ở đâu, làm gì tiếp

Chủ dự án đã gọi một lượt từ đợt 135 tới 143, rồi thêm 144 và 145 (24/12/2026), mỗi đợt một commit ở máy, xong hết mới báo cáo và xin duyệt push:

- 135 Class Act (xong): năm lớp tướng, nút lọc, 15 kỹ năng riêng theo lớp.
- 136 Let's Be Frank (xong): tướng 28, mỗi wave khâu thêm một bộ phận quái.
- 137 Too Many Cooks (xong): nấu ba món đồ thành một món ăn.
- 138 Shell Shocked (xong): map 13, thành ốc Cổ Loa có tường xoay.
- 139 Under the Weather (xong): sáu kiểu trời, shop báo trước, cóc đổi trời.
- 140 hai tướng (xong): Stupid Cupid ghép đôi quái, Hyde and Seek hai mặt sáu vũ khí.
- 141 Duct Tales (xong; chủ dự án đổi, bỏ The Sequel Nobody Asked For): 3 bộ giáp, 10 vũ khí, ghép ba, băng keo dán hai món vào một ô.
- 142 Cryptid Currency (xong): tám sinh vật bí ẩn băng qua sân, bắt được thì có xu trả thay một món trong shop.
- 143 Spring Cleaning (xong): chỉ sửa lỗi, cân bằng, gọn giao diện.
- 144 Dressed to Impress (xong): mỗi trang phục có hạt bay riêng và một tính năng nhỏ.
- 145 Old Flame (xong): Campfire lớn dần, món ăn mang theo, cân bằng toàn game.
- 146 Fusion Confusion — Blind Date giữ đòn gốc, thêm chuỗi đạn theo nguyên liệu, tối đa bốn món phụ. Năm đột biến, 1% Abomination và bốn công thức bí mật. Kiểm tra bằng wild-fusion.
- 147 The Black Bazaar — Black Pearl mua tám món Forbidden ở màn chính. Ô riêng trong ván thường và Endless. Awakening I–IV theo nhiệm vụ, ba lần đạt IV mở nhánh Gilded vĩnh viễn.
- 148 Forbidden Fusion — Món Forbidden cấp IV hấp thụ một vũ khí trong shop tới hết ván, có năm cặp đặc biệt. Giữ lại sticker và món dán. Bài wild-fusion kiểm cả trạng thái đã ghép.
- 149 Weapons of Mass Discussion — Vũ khí có linh hồn sau hai lần Fuse hoặc đạt Forbidden IV. Tám tính cách, bốn mức Bond, bốn cặp đặc biệt. Tắt lời thoại ở Settings → Weapon talk.
- 150 The Big Fix — Cân bằng, bảo toàn thuộc tính khi Merge, thu gọn bảng hấp thụ và Settings, thử lưu và Continue.

Đợt nào đã xong thì xem `CHANGELOG.md`. Đã được gọi làm đến đợt 163 (Lucky Draw). Đừng tự thêm tướng, map hay chế độ mới nếu chưa được gọi.

Các đợt gần đây: 128 hoạt ảnh trùm dịch chuyển, 129 nút Night job hiện cả ở tướng đang khóa, 130 tủ huy hiệu và Book mới, 131 độ hiếm, 132 Bad Chemistry, 133 đội quái riêng của từng map, 134 kẻ thù riêng.

Muốn biết phần nào đã lên GitHub thì so `git log origin/main..main`.

Ngày 25/12/2026, chủ dự án cho biết hầu hết lỗi cũ đã được sửa. Riêng lỗi mất hình từ khoảng wave 6 vẫn cần xác nhận cụ thể trên điện thoại thật.

### Các đợt sau 150 (25/12/2026)

Chủ dự án đã duyệt các ý tưởng dưới đây và gọi làm tới hết đợt 156. Các chiêu thường tận dụng cách di chuyển sẵn có để chơi được bằng một ngón tay.

- **151 · Joint Venture (xong)** — Tướng lấy cảm hứng từ Cây tre trăm đốt. Đi thẳng thì từng đốt tre nối sau lưng thành cây sào, càng dài càng quét được xa. Bẻ ngoặt thì sào quét theo góc rẽ rồi rã thành từng đốt. Quay lại nhặt để ráp nhanh hoặc chạy tiếp lấy đốt mới. Tuyệt chiêu **Roll Call** gọi toàn bộ đốt còn trên sân bay xuyên quái về tay, ráp thành cây tre trăm đốt quét một vòng.
- **152 · Stall Tactics (xong)** — Bốn vũ khí hàng rong và hai món hợp thể. Đòn gánh đánh hai đầu, thúng úp giữ quái nhỏ. Ghép thành **Handle with Care**, hai thúng thay phiên bắt quái rồi ném sang phía đối diện. Xiên nướng xâu quái thành hàng, quạt than thổi tàn lửa thành hình quạt. Ghép thành **Full Steam Ahead**, xe hàng lao xuyên đám đông, càng xâu được nhiều quái càng phun lửa rộng khi phanh.
- **153 · Hem and Haw (xong)** — Tướng thợ may trong truyện Chú thợ may dũng cảm. Kim tự đánh dấu từng con khác nhau, tối đa bảy con. Dừng chân một nhịp để rút chỉ, kéo chúng về cùng một điểm. Rút sớm để thoát vây, đủ bảy thì cả cụm nổ bung thành cúc áo. Trùm đứng nguyên và chịu sát thương theo số quái bị kéo vào nó.
- **154 · One Good Turn (xong)** — Thêm hai kiểu đánh cấp 4 cho mỗi món Yo-Yo, Tiki Turret, Hot Sauce và Voodoo Doll. Ví dụ Yo-Yo có thể quay lì ở đầu dây để người chơi kéo nó cắt ngang đàn quái, hoặc quấn lấy một con rồi quăng nó vào mục tiêu kế tiếp. Thẻ chọn diễn cả hai cảnh để nhìn là hiểu.
- **155 · Dye Another Day (xong)** — Ba bộ giáp lấy cảm hứng từ nghề thủ công. Giáp nhuộm để lại dấu chân màu, giẫm lại dấu cũ thì màu bắn ra hai bên. Giáp gốm rạn từng mảng khi trúng đòn, nhặt mảnh vỡ để vá và hồi giáp. Giáp tranh Đông Hồ in bóng con quái vừa hạ xuống sàn, con tiếp theo giẫm lên sẽ bị bản in bật dậy đánh.
- **156 · Soát lỗi và cân bằng (xong)** — Đã đo lại bằng bot, thử lưu giữa chiêu, quái bị bắt khi hết wave, vũ khí dán băng keo và sân đông. Đã giả lập mất hình ở wave 6 trên Chromium. Còn cần chơi trên điện thoại thật để xác nhận. Bổ sung **Blurry Mart** (tab Cryptids trong nút Market gom 3 quầy ngoài ván).
- **157 · Tools of the Trade (xong)** — 4 vũ khí gốc mới (*Cymbal Crash*, *Paper Fan*, *Spindle*, *Oil Lamp*), 2 hợp thể (*Clash of Fans*, *Smoke & Mirrors*) và 2 bộ giáp mới (*Mirror Mail*, *Clockwork Coat*, nâng tổng giáp lên 15 bộ).
- **158 · Three's a Charm (xong)** — 4 cặp Split Decision mới (*Big Brolly*, *Lucky Cards*, *Cartoon Anvil*, *Reel Deal*, tổng 32) và 4 món ghép ba Triple Threat mới (*Thunderclap*, *Fanfare*, *Loom & Doom*, *Genie in a Pot*, tổng 8).
- **159 · Mix & Match + Myth II (xong)** — 6 tổ hợp giáp Mix & Match khi mặc 3 món từ 3 bộ khác nhau (*Jet Pack*, *Kintsugi*, *Craft Fair*, *Bramble Coat*, *Timepiece*, *Thrift Shop*) và 8 vũ khí Myth II mới (*Star Treatment*, *Extra Cheesy*, *Axe to Grind*, *Ton of Fun*, *Bang for Your Buck*, *Wild Card*, *Wish Fulfilled*, *Pin Cushion*, nâng tổng Myth lên 20).
- **160 · The Big 160 (xong)** — Cân bằng quái và map bằng bot qua toàn bộ 13 map (hãm *Dokkaebi*, *All Cracked Up*, *Blew Its Top* + dung nham Crater, *Sphinx Twice*, *Oni Joking*, *Goose Bumps*, và Checkmate Court), kiểm tra chéo các hệ thống 157–159 + lưu/Continue + chạy trọn bộ kiểm tra, `fuzz`, `monkey` và soi 5 cỡ khung.

Chủ dự án từng hỏi về database. Câu trả lời lúc đó: chưa cần. Trang claude.ai đã có kho nhỏ cho từng tài khoản; chỉ cần database riêng khi đưa game lên mạng cho nhiều người chơi.

## 3. Ý muốn của chủ dự án

- Trả lời chủ dự án bằng tiếng Việt, ngắn, thân mật (xưng "tui", gọi "bạn"). Nói kết quả, đừng kể chi tiết code trừ khi được hỏi.
- **Làm xong và kiểm tra sạch thì tự commit rồi push thẳng lên `origin/main`** (chủ dự án yêu cầu từ 26/12/2026). Làm trên `main`, không cần pull request.
- **Ý tưởng phải chỉnh chu mới đưa vào game.** Không làm sơ sài rồi cập nhật đại. Mỗi thứ mới phải có hình riêng, lối chơi khác những thứ đang có, lưu được giữa trận, đã đo bằng bot, và có bài kiểm tra.
- **Mọi chữ trong game là tiếng Anh**: tên game, tướng, vũ khí, mô tả. Tên thích chơi chữ (Pinocchi-Oh-No, Reel Deal). Chú thích trong code là tiếng Việt.
- **Ít chữ trên màn hình.** Hình và con số trước, một câu thật ngắn, bấm vào mới hiện mô tả đầy đủ.
- **Cập nhật Book trong cùng đợt với game.** Khi thêm hoặc đổi vũ khí, công thức, giáp, thú cưng hay nội dung khác có chỗ trong Book, cập nhật trang và mục tương ứng ngay. Nếu mục tự hiện từ dữ liệu game, vẫn mở Book để kiểm hình, mô tả, cách mở khóa và tiến độ hoặc quà nếu có liên quan.
- **Thư mục gọn.** Không thêm thư mục, không tạo file lẻ cho từng món nhỏ.
- Giữ bản web. Đừng đổi sang engine, framework hay công cụ build nếu chủ dự án không yêu cầu.
- Máu giữ nguyên từ wave này sang wave sau. Đây là chủ ý, không phải lỗi.
- Thoát giữa trận rồi Continue thì vào lại đúng chỗ đang đánh, không được đánh lại wave từ đầu.
- Hạ trùm xong ván vẫn được giữ (`run.won`, kèm trận vừa đóng băng): Continue ở màn chính thì đi tiếp như nút Keep going, không thưởng lại. Boss Rush, Tall Tales, truyện và chuyến Home and Away thì hết là hết.
- Màn chọn nào cũng phải có cách bỏ qua để đi tiếp.
- Khi có lỗi khó, đưa giải pháp cho chủ dự án duyệt trước rồi mới làm.

Đã thử và bỏ: "Con Nợ" (mua chịu trong shop, máu trùm bằng số nợ), vì chủ đề chán. Chủ dự án thích phần nhân vật và vũ khí hơn là một cơ chế lạ trong shop.

## 4. Cách làm một đợt

"Đợt" là một lần làm xong trọn một việc. Thường theo thứ tự này:

1. Chọn một việc, viết ra nó khác gì những thứ đang có.
2. Code, tìm file cùng loại mà viết tiếp ([STRUCTURE.md](STRUCTURE.md)).
3. Chụp màn hình ở năm cỡ khung (mục 9) và nhìn tận mắt. Nhiều lỗi giao diện chỉ thấy bằng mắt.
4. Đo bằng bot, so trước với sau. Viết một bài trong `tests/cases/`.
5. Chạy hết bộ kiểm tra, thêm `fuzz` và `monkey`.
6. Viết thêm vào cuối `CHANGELOG.md`; đổi file hay hệ thống thì sửa `STRUCTURE.md` và file này.
7. Commit rồi push lên `origin/main` sau khi mọi bài kiểm tra đều qua. Cập nhật trang chơi của chủ dự án nếu bạn có quyền.

Cứ khoảng năm đợt thêm nội dung thì nên có một đợt chỉ đọc lại code và sửa lỗi. Phần lớn lỗi nằm ở chỗ hai hệ thống gặp nhau: vừa cưỡi quái vừa chui cổng dịch chuyển, vừa tung tuyệt chiêu vừa hết wave.

## 5. Chạy game

JavaScript, HTML, CSS thuần; Canvas 2D và WebAudio. Game không cần npm, không có bước build.

```sh
python3 -m http.server 8000
# mở http://localhost:8000
```

Nên chạy qua server, vì `fx.js` là module và trình duyệt thường chặn module khi mở thẳng file. Thiếu nó thì game vẫn chạy, chỉ mất hiệu ứng nền menu. Font lấy từ Google Fonts.

Game cũng được đặt trên một trang riêng tư ở claude.ai của chủ dự án. Push GitHub **không** tự cập nhật trang đó, và ngược lại. `window.claude` chỉ có ở đó, dùng để lưu tiến trình lên kho của người chơi; ở nơi khác game tự lưu bằng `localStorage`.

## 6. Code chạy ra sao

Các file trong `js/` là `<script>` thường (trừ `fx.js`), dùng chung một không gian tên toàn cục. **Thứ tự trong `index.html` có ý nghĩa.** File nào làm gì thì xem [STRUCTURE.md](STRUCTURE.md); nhớ nhất là `js/play/data.js` (số liệu), `js/engine/game.js` (trận đấu), `js/ui/ui.js` (giao diện), `js/ui/meta.js` (lưu tiến trình).

Mọi thứ nằm trong đúng sáu thư mục con của `js/`. **Đừng thêm thư mục, và đừng tạo file mới cho từng món nhỏ.** Chỉ map mới và tướng có lối chơi riêng mới đáng một file.

- `G`: trạng thái chung (`phase`, `paused`, `run`, `manual`, `mute`).
- `G.run`: ván đang chơi, chỉ chứa dữ liệu thuần nên lưu được bằng JSON.
- `W`: trận đang đánh. `W.p` người chơi, `W.foes` quái, `W.s` chỉ số đã tính, `W.k` thông số nội tại đã cộng tài năng, `W.guns`, `W.shots`, `W.bad` (đạn quái), `W.ult`.
- `META`: tiến trình giữ mãi. Lưu ở `localStorage.tuxu` (tên cũ của game). **Đừng đổi khoá này**, đổi là mất tiến trình người chơi.

Mỗi khung hình: `frame()` gọi `turn()` (trong đó có `step(dt)`, mô phỏng), `tendShelf()` (chăm kho hình), `draw()`, rồi `hud()`. Tâm sân là `(0,0)`, bán kính sân `R = CFG.R`.

**Lưu tiến trình.** `localStorage.tuxu` giữ `meta` (tiến trình) và `run` (ván đang dở). Trên claude.ai còn có kho của từng người chơi, ghi qua `metaCell` và `runCell` trong `meta.js`: đổi gì thì khoảng một giây sau mới ghi, riêng lúc rời trang thì ghi ngay (`leaving()` trong `ui.js`). Hai máy gặp nhau thì `META` lấy số lớn hơn, ván đang dở lấy bản mới hơn. Hai tab cùng máy thì gộp qua sự kiện `storage`.

## 7. Chỗ dễ sai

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
11. `META.past` (bóng ma đang đợi) là ngoại lệ của luật gộp hai máy: bản có `t` mới hơn thắng, xem `newerPast()`. `META.nem` (kẻ thù riêng) cũng vậy nhưng tính theo từng con, xem `joinNem()`: đổi gì trong một con thì đặt lại `t` rồi gọi `nemSave()`.
12. **Đừng tự giữ canvas chứa hình.** Điện thoại thiếu bộ nhớ có thể xoá trắng canvas mà không báo (đợt 93: tướng và quái biến mất, sân vẫn còn). Hình trong trận luôn lấy qua `put()` hoặc `sprite()` mỗi lần vẽ, đừng cất kết quả lại, vì kho có thể vừa vẽ lại.
13. `frame()` bắt lỗi từng khung hình nên game không đứng, nhưng mỗi lỗi vẫn hiện một lần ở console và vẫn làm hỏng test.
14. Màn chọn giữa wave (tài năng, kỹ năng, bảo vật, người lạ) luôn phải có nút Skip: chèn `SKIP` vào trong `.passes`, `skipPick()` lo phần còn lại. Riêng ngã ba thì Quiet Road chính là "không chọn".
15. `modes.js` lấy danh sách map ngay lúc nạp, nên map nạp sau nó phải tự nối thêm vào `RUSH`, `RUSH_HP` và `RUSH_DMG`; xem `market.js`, `torii.js`, `court.js`, `splash.js`, `loa.js`. Ba mảng phải dài bằng nhau.
16. Sổ quái (`PAGES`) được lập ở đầu `ui.js`, lúc mọi map đã nạp. Đừng lập sớm hơn, quái của map nạp sau sẽ bị sót.
17. **Trùng tên lớp CSS.** `style.css` cũng dùng chung một không gian tên. Đợt 100 bắt được `.lv` vừa là vạch âm lượng vừa là vạch cấp Campfire. Trước khi đặt tên ngắn thì tìm thử trong `style.css`.
18. **Trùng tên hiện trong game** (hai món khác loại cùng tên) làm người chơi rối. Bài `round-100` kiểm tự động.
19. Thông báo thành tựu (`#news`) phải tránh thanh máu lúc đang đánh và tự ẩn khi có bảng (`.veil`) mở. Bảng mới nhớ dùng lớp `.veil`.
20. Số viết trong mô tả phải khớp số trong code. Sửa số liệu thì đọc lại câu mô tả.
21. **Cái gì mới mà kéo, đẩy, làm chậm hay đổi cách điều khiển người chơi thì thêm một dòng vào `ILLS`** trong `ui.js` (tên, một câu giải thích, hình, hàm `on` cho biết đang dính). Trên màn hình chỉ có icon nhỏ, chữ hiện khi trỏ chuột hoặc chạm vào: chủ dự án không muốn chữ chiếm chỗ. `hudIlls()` chỉ đọc trận đấu, không cần lưu gì thêm. Thanh máu trên đầu màn hình (`hudBoss()`) tự nhận mọi quái có `boss` hoặc `champ`.
22. **Hình của tướng lấy qua `lookOf(run)`, đừng dùng thẳng `run.char`**, không thì tướng đã tiến hoá hiện lại hình cũ. Ngược lại, cần id gốc từ tên hình (`giong+`) thì dùng `baseId()`.
23. Đòn quét theo đường thẳng tính từ chân tướng, còn vũ khí lơ lửng cách đó 46 điểm. Góc `a` trong `stepGun` tính từ vũ khí, nên đòn dài phải tự tính góc lại (xem `lane()` trong `split.js`).
24. **Đừng làm việc nặng giữa trận.** Hình từ 58px trở lên mà chỉ tuyệt chiêu mới dùng thì ghi vào `pre: [[id, cỡ], …]` của mục đó trong `ULTS` hoặc `DUETS`, kho hình sẽ nặn sẵn. Số sát thương đi qua `sayHit()` (tự cộng dồn), chữ nổi qua `say()`, chữ vẽ trên canvas qua `word()`, bóng và bàn tay qua `stamp()`; đừng gọi `strokeText` mỗi khung. Bật nhiều hạt thì nhân số lượng với `LITE.k`, số này tự giảm khi máy chậm.
25. **Đừng cho sân đứng im.** Cần nhấn mạnh một đòn thì đặt `W.stop`/`W.slowT` hoặc gọi `freeze()`; `tempo()` biến nó thành chạy rất chậm rồi nhanh dần. Khung hình đứng im nhìn y như bị giật.
26. **Hình trong giao diện lấy qua `img()` hoặc `ic()`**, đừng ghép `iconURL()` vào chuỗi HTML của màn có nhiều hình. Hai hàm kia vẽ dần (`iconSrc`, `fillIcons` trong `icons.js`), còn `iconURL` vẽ ngay và làm khựng máy yếu. Tranh map trong danh sách thì để `<img data-art="<id map>">` rồi gọi `hangArt()`.
27. **Màn chính, màn chọn map và màn cuối ván phải vừa một khung hình ở mọi cỡ.** Thêm nút hay thêm dòng vào đó thì chạy bài `home-shelf` và `danger-levels`. Chế độ mới thì thêm một ô `tile` trong `shelfHTML()`, đừng giấu nó vào tab của bảng khác.
28. **Độ khó của ván thường đi theo đường dốc `SWELL`** (`game.js`): phần khó thêm của map và Danger chỉ tính một nửa ở wave 1, đủ ở wave 5, hơn mức gốc ở wave 6–8, về mức gốc ở trận trùm. Chế độ có thang riêng (Boss Rush, Tall Tales, truyện, Home and Away) thì không, vì chúng hỏi `plain(run)`. Thêm chế độ mới thì quyết định nó thuộc bên nào.
29. **Trùm không bao giờ đổi chỗ trong một khung hình.** Muốn dịch chuyển thì gọi `teleport(e, sát thương)` (`maps.js`) và thêm một mục vào `TELE` với ba hàm vẽ `out`, `go`, `in`. Chọn chỗ hiện ra bằng `landing()`: điện thoại cầm ngang chỉ thấy khoảng 263 đơn vị theo chiều dọc, chọn bừa quanh người chơi là rơi ra ngoài màn hình.

30. **Mọi thành tựu phải có chỗ trên kệ.** Thêm vào `ACH` thì thêm id và tên sức mạnh vào `SHELVES` (`badges.js`), không thì nó không hiện ở đâu cả; bài `round-130` sẽ báo. `META.got[id]` là số bậc đã nhận (1–3), không phải đúng/sai. Muốn biết đạt mấy bậc thì hỏi `achTier(a)`, đã nhận mấy bậc thì `gotTier(a)`.
31. **Ghim chép vào `run.pins` lúc bắt đầu ván.** Trong trận đọc `pinV(run, '<sức mạnh>')`, đừng đọc `store`. Ghim tắt ở Daily, Tall Tales, truyện, Practice và khi đóng vai trùm. Sức mạnh cố ý nhỏ: chủ dự án không muốn chế độ chính bị lệch, nên thêm sức mạnh mới thì đo lại bằng bot.
32. **Độ hiếm nằm ở `ra` (0–3) và `q` của từng món vũ khí.** Chỗ nào chép một món vũ khí thì dùng `gunCopy(w)`, đừng viết `{ id, lv }`, không thì món hiếm thành món thường. Tên và hình lấy qua `gunName(w)`, `gunPic(w)`, vì món Myth có tên và hình riêng. Sát thương phụ của tật luôn đi với `sub(o, màu)` để tật không gọi chính nó.
33. **Tài năng đếm theo `c.tal.length`, đừng viết cứng số 3.** Cái thứ tư chỉ chọn được khi `talOpen(run, 3)`.
34. **Quái ra theo đội của map, bảng `CASTS` trong `casts.js`.** Cần "một con nhỏ / con to / tay bắn" của map đang chơi thì hỏi `crewOf(map).small/.big/.back`, cần bốc một con thì `castPick`; đừng viết cứng `chantinh` hay `matroi`. Quái biến hình hay có đồng bọn riêng đặt cờ `odd: 1` để không bị truy nã, nhặt vũ khí hay mang biến dị.
35. **Vũng trên sân nằm ở `W.mess`** (độc, bùn, lòng đỏ), đi theo ván lưu. Bot test né vũng; thêm loại vũng mới thì thêm vào `MESS`.
36. **Màn chọn tướng vẽ bằng `patch($('menu'), html)`**, không gán `innerHTML`: gán thẳng thì cả trăm tấm hình nạp lại, nhìn như chớp tắt. Hiệu ứng lúc đổi tướng nằm sau lưng nhân vật (`back: 1`), đừng để che mặt. Thêm hình mới vào màn này thì thêm vào danh sách của `warmIcons`.
- Nút Pets, Outfits, Camp, Night job, Pins ở màn chọn tướng nằm trong `.side`, xếp cột tự co. Đừng đặt `top` cứng cho từng nút: bài `hero-menu` đo 14 cỡ màn hình × 32 tướng xem có cái nào bị che.
- Mua chịu 0 ngọc: hỏi `priceOf(r, o)` chứ đừng nhìn `o.price`, vì giáp còn trừ tiền món cũ.
- Đếm vũ khí thì dùng `arms(r)` (có cả món dán băng keo phía sau), `r.weapons` chỉ là sáu ô.

## 8. Thêm nội dung

**Tướng mới.** Lấy `fan.js` (gọn nhất), `boulder.js` hoặc `peak.js` làm mẫu, vì gần như mọi thứ của tướng nằm trong đó:
- `classes.js`: xếp tướng vào một lớp trong `CLASSES`. Bài `class-act` sẽ báo nếu thiếu.
- `ranks.js`: tài năng thứ tư trong `FOURTH`; `tour.js`: bốn map hợp, bốn map kỵ trong `FEEL`; `book.js`: chuyện trong `LEGENDS`; `badges.js`: thành tựu của tướng lên kệ `SHELVES`.
- `buddy.js`: xếp tướng vào một vai trong `ROLES` và cho ít nhất một bạn thân trong `DUOS`. Bài `buddy` sẽ báo nếu thiếu.
- Trong file của tướng: `CHARS` (thêm **cuối cùng** để giữ thứ tự), `HERO`, `LANDS`, `SKIN`, `STARTERS` (3 vũ khí), `ULTS`, hình mới trong `ART`.
- `panels.js`: 2 câu trong `QUIPS`. `meta.js`: `HERO_PRICE` và nên có một thành tựu trong `ACH`.
- `game.js`: gọi hàm `step…` cạnh `if (k.rock) stepRock(dt)`, gọi hàm vẽ trong `draw()`, thêm khoá vào `FROZEN`.
- `ui.js`: dòng trạng thái nội tại trong `perkState()`.
- `style.css`: số cột của `.chars` và `.faces`. Nạp file mới trong `index.html`.
- Dữ liệu riêng của tuyệt chiêu nằm trong `W.ult`; đừng đặt tên `L` cho mảng khác loại, vì Sisyphew vẽ đá từ `W.ult.L`.
- Con quái Rule of Thumb đang cưỡi (`W.ride.e`) đã rời `W.foes`; `freezeFight` tự trả nó về sân khi lưu.

**Tre của Joint Venture.** `bamboo.js` giữ các đốt, cú quét lúc rẽ và Roll Call trong `W.bamboo`. `goodBamboo()` kiểm dữ liệu khi mở bản lưu. `thawFight()` khôi phục đồng hồ Roll Call và Seams Legit từ `heroUlt`. Bài `hero-bamboo` kiểm cả ba đoạn: quét khi rẽ, tre bay về và vòng quét cuối.

**Vũ khí mới.** Viết tiếp vào `weapons.js`, lấy phần cuối file (Reel Deal trở đi) làm mẫu: `ART`, `WEAPONS`, `POSE`, `FIRE`, `MORE[id]`; thêm id vào hàng `case` dài trong `stepGun()` (`game.js`). Món để lại trên sân thì vào `W.toys` và có hàm trong `CRAFT`. Hợp thể khai báo `fuse: ['a', 'b']`; mỗi vũ khí gốc chỉ thuộc một công thức đôi. Món ghép ba có thêm `tri: 1` và `fuse: ['<món hợp thể>', '<món gốc>']`; `partsOf(id)` cho mọi nguyên liệu nó ăn được để lên cấp, `setsOf(id)` cho các hệ (tối đa ba, `set3`).

**Băng keo và món phụ (Duct Tales).** Tất cả ở `tape.js`. `run.tape` là số cuộn, hạ tinh anh được một. Món phụ là `w.tp`, một vũ khí đủ thứ (cấp, độ hiếm, sticker, kiểu đánh) nhưng không có món phụ riêng. Đếm hay tìm món đang có thì dùng `arms(run)` (gồm cả món phụ), không phải `run.weapons`. Món mang băng keo bị ăn, hợp thể hay bán thì gọi `passTape`/`loosen` để món phụ không mất. Trong trận món phụ là `g.sub` của món chính (không nằm trong `W.guns`): gọi `fireGun(g, …)` thay vì `stepGun` để cả hai cùng đánh, vẽ qua `withSubs`. Ghép ba giữ cấp cao nhất của hai món (ghép đôi thì lấy trung bình).

**Súng Tune Up.** Ba khẩu `runmill`, `backpay`, `rubberstamp` có cờ `tune`. Món có cờ này nâng cấp bằng ngọc qua `tuneGun` đến cấp V (giá gốc 165 ngọc cho IV → V), áp dụng cả khi dán làm món phụ. `tuneOnly` chặn Merge, Fuse, Blind Date và Forbidden Fusion. Dấu Rubber Stamp nằm trên quái ở `e.rubberUntil`, đi theo quái khi lưu.

**Myth Mastery.** Vũ khí Myth có dạng cố định, hiển thị không có cấp và không vào các công thức ghép. `MYTH_LV` chỉ dùng cho bảng sát thương và nhịp đánh, kể cả ván lưu cũ. `MYTH_MASTERY` trong `rarity.js` giữ thử thách và kiểu đánh thay thế của 20 món. Tiến độ từng món nằm ở `META.st.mythMastery`, lựa chọn của món đang cầm nằm ở `w.ms`. Bài `myth-mastery` kiểm đòn thật, Shop, Book và Continue.

**Blind Date và Living Weapons.** `tape.js` giữ `chain` (tối đa bốn id), `mut`, `joins`, `spinCount` và `soul` trên vũ khí. Đòn phụ dùng `echoChain`, mỗi mắt xích chỉ gọi mắt tiếp theo một lần. Kiểm tra dữ liệu bằng `checkWild` và `checkSpirit`. Chơi thường và Endless mới có Blind Date, đột biến và linh hồn.

**Black Bazaar.** Trong `rarity.js`, thứ tự `FORBIDDEN` là khóa lưu, chỉ nối cuối. Ngọc kiếm ở `META.st.pearls`, món đã mua ở `META.st.bazaar`, cấp thông thạo tính theo số lần lên IV. Trang bị chọn riêng trên máy. `run.black` là ô độc lập, qua màn mới giữ nguyên, ván mới về cấp I. Đổi nhiệm vụ thì sửa `blackTask` và sự kiện tương ứng. Bài `wild-fusion` kiểm cả bốn đợt. Bot với `PATCH="window.WILD=window.BAZ=1"` thử ghép tự do và lần lượt trang bị tám món, LOG in id/cấp/đã hấp thụ/số món có linh hồn trong túi.

**Map mới.** Lấy `court.js` hoặc `splash.js` làm mẫu: `MAPS`, `BOSS`, `BEAST`, `FOES`, `LANDS`, `FLOOR`, ba mảng `RUSH…`, và nhạc trong `music.js`. Luật riêng của map có hàm `step…` gọi trong `step()`, hàm vẽ gọi trong `draw()`, trạng thái thêm vào `FROZEN`. Quái có `dip: 1` thì lúc `e.down > 0` là đang lặn (chỉ thấy gợn nước), xem `goUnder()`. Map có `walls: 1` (Shell Shocked) thì chân bị tường chặn: muốn cái gì tự đi tới đâu thì hỏi hướng ở `gateway(x, y, tx, ty)`, muốn đặt cái gì xuống sân thì tránh bán kính của `WALLS`. Trùm có chiêu tự lo việc đi lại thì móc vào `stepFoe` **trước** dòng `bossFlow`, và đừng đặt `e.cast` mỗi bước kẻo chiêu chạy chậm gấp mấy lần.

**Quái mới cho map.** Một dòng trong `NEWMEN` (tên, câu tả, máu, tốc độ, sát thương, cỡ, cờ), hình trong `crew.js`, cách nghĩ trong `PACK` (cuối `casts.js`), rồi xếp vào `CASTS`. Thêm chuyện của nó vào `LORE` (`book.js`). Con làm người chơi chậm hay kẹt thì có thêm dòng trong `ILLS`. Quái, tinh anh và trùm mới đều phải có một dòng trong `PART_OF` (`frank.js`): Frank khâu được bộ phận nào của nó. Đo lại đúng map đó bằng bot ở Danger 3: lần đầu đo Cursed Sands tụt từ 87% còn 18% chỉ vì vũng độc.

**Bảo vật, thú cưng, người lạ.** Lấy `troupe.js` làm mẫu, đủ cả ba. Hình người lạ (`m_…`) nằm trong `HERO`, hình thú cưng (`pet_…`) nằm trong `BEAST`. Biến đếm trong trận của bảo vật thì thêm khoá vào `FROZEN`.

**Đồ, kỹ năng.** Thường chỉ cần thêm một dòng trong `data.js` và hình trong `icons.js`. Đồ có `curse: 1` là đồ nguyền rủa: chỉ vào shop qua `dealCurse()`, không bao giờ được tặng (`freeItem`).

**Chiến lợi phẩm trùm.** Map mới có trùm mới thì phải có một món: thêm id trùm vào `TROPHY` và món vào `ITEMS` trong `trophy.js` (tên chơi chữ, sức mạnh khác 12 món kia), hình `t_…` trong `ART`. Món tự hiện ở góc thẻ map, Passport và shop. Trạng thái giữa trận để trong `W.tro`, viết sức mạnh trong `stepLoot` hoặc móc vào `hurtFoe`, `killFoe`, `hurtMe`, `heal`.

**Tiến hoá (Plot Twist).** Chỉ tám tướng có sẵn từ đầu mới có (chủ dự án chốt ngày 23/12/2026), đừng thêm cho tướng mua bằng xu. Mỗi dạng là một mục trong `EVO` (`evolve.js`) và hình `HERO['<id>+']`. Tiến độ là `run.evo.n`, tăng qua `evoTick()`; `run.evo.on` là đã tiến hoá. Sức mạnh bật bằng cờ trong `kit()`.

**Kiểu đánh (Split Decision).** Thêm một mục cùng id vũ khí vào `SPLIT` (`split.js`) gồm đúng hai kiểu: `go(c)` ra đòn, `demo(u)` trả về danh sách hình cho khung diễn. Luôn truyền `op` vào sát thương để sticker còn chạy. Đạn của `shot()` nhận thêm ba hàm `tick`, `on`, `fin`; đạn không lưu vào ván nên để hàm được. Đòn ném vòng dùng `toss()` để đón đầu quái đang đi; thứ nằm dưới đất đặt `low: 1`, thứ bay cao đặt `air: 1`. Khung diễn có thêm `'~'` dây điện, `'-'` tia sáng, `'='` dây thừng, `'|'` sét từ trời. Nhớ `e.sp` là hệ số nhân tốc độ, `0` được hiểu là 1. Thêm vũ khí thì sửa số 28 trong bài `split-decision` và đo bằng cách so với vũ khí chưa chọn kiểu. Tám kiểu của One Good Turn dùng `W.turnWork` để lưu cả đòn đang đánh.

**Huy hiệu.** Thêm một mục vào `ACH.push(...)` trong `badges.js` (`id`, `name`, `s`, `ic`, `need`, `val`, `coin`), bậc bạc và vàng vào `RANKS`, rồi xếp vào `SHELVES`. Bộ đếm dùng `tally` (cộng dồn), `peak` (kỷ lục), `flag` (đã làm được), tất cả chỉ tăng. Tên không được trùng với món nào trong game.

**Trang Book.** Một trang là một mục trong `BOOK` (tên, hình, hàm đếm `[có, tất cả]`), một hàm vẽ trong `PAGE_DRAW`, và một món quà trong `GIFTS`. Quà là trang phục (thêm một mục có `gift`, `tint`, `pk`, `s` và `fx` vào `SKINS`) hoặc thú cưng (`gift` trong `PETS`). Thêm quái, tướng hay người lạ mới thì thêm chữ vào `LORE`, `LEGENDS`, `WHO`; câu điểm yếu phải đúng với cách con quái đó đánh. Ô trong trang là hình nhỏ, bấm vào mới hiện chữ.

Book có mục Forbidden và Living Weapons ở Weapons, Blind Date và Forbidden Fusion ở Recipes. Công thức bí mật của Blind Date lưu theo chỉ số trong `META.st.wildRecipes`; chỉ nối cuối `WILD_SECRET`. Các mục này theo dõi tiến độ riêng, ngoài điều kiện nhận quà của trang.

**Bộ giáp.** Thêm một mục cùng tên vào `SUIT_ART` (ba hàm vẽ `hat`, `top`, `boot`, theo khung của tướng trong `pix.js`, đừng che mắt) và `ARMOR` (tên, chỉ số ba món, `two` cho hai món, `s`/`pow` cho ba món), rồi viết chiêu trong `stepGear`/`gearKill`. `run.gear` chỉ ghi tên bộ cho từng ô. Món bày trong shop có `gear: 1`; tra món bất kỳ trên kệ bằng `goods(o)`. Hình tướng đang mặc đồ: `dress(gait(...))` trong trận, `meKey(run)` ngoài giao diện. Dấu nhuộm, mảnh gốm và tranh in của đợt 155 nằm trong `W.handcraft`.

**Sticker.** Mỗi miếng có một chỉ số cho riêng vũ khí mang nó và một sức mạnh. Thêm một mục cùng tên vào `STICKS` và `STICK_ART`; ba bản hiếm tự sinh ra theo đuôi id: `2` Shiny (gấp đôi chỉ số), `3` Holo (sức mạnh cũng mạnh hơn), `4` Misprint (tên và luật riêng, viết ở `TYPO`). Sức mạnh viết trong `stickFire` (lúc ra đòn), `stickHit` (trúng), `stickKill` (hạ gục) hoặc `stickMul` (nhân sát thương). Vũ khí mang sticker ở `w.st`, miếng chưa dán ở `run.stk`, gói đang mở ở `run.pack`. Đòn mang dấu sticker nhờ `op.st`/`op.sd`: vũ khí mới phải truyền `op` (hoặc `{ ...op }`) vào mọi viên đạn, vũng lửa và lần gọi `hurtFoe`, nếu không sticker trên nó sẽ chết; bài `stickers` kiểm mọi vũ khí. Sát thương phụ do sticker gây ra luôn là `dot: 1` để không tự gọi lại mình.

**Món ăn (Too Many Cooks).** Tất cả ở `cook.js`. Món đồ thường mới bắt buộc có vị trong `TASTE` (bài `cook` sẽ nhắc). Món ăn mới là một mục trong `DISH`: `st` là chỉ số cộng theo cấp, `v` là ba con số của sức mạnh, `hit: 1` nếu con số đó là sát thương, `mix` là hai món đồ của công thức đặc biệt (mỗi món đồ chỉ thuộc một công thức), `t` là câu mô tả. Trên bàn tối đa ba món (`run.dish`), mỗi shop nấu một lần (`run.cooked`). Sức mạnh viết trong `stepCook` hoặc mấy hàm `dish…` móc sẵn trong `game.js`; đọc cấp bằng `dishV('<món>')`, đừng đọc thẳng `run.dish` vì Pot Luck đổi món mỗi wave. Trạng thái trong trận nằm ở `W.dish` (toàn số).

**Thời tiết (Under the Weather).** Tất cả ở `weather.js`. `run.sky` chỉ giữ hạt giống và các wave đã đổi trời; trời của wave nào thì hỏi `skyAt(run, wave)` (cùng ván hỏi mấy lần cũng ra một câu). Trong trận là `W.sky` (số và mảng, nằm trong `FROZEN`), hỏi bằng `skyIs('rain')`. Kiểu trời mới: một mục trong `WX` (`up` là lợi, `down` là hại, `rx` là ba phản ứng), hình `wx_…`, nhánh trong `stepSky` và `drawSkyTop`, rồi thêm vào `CLIMATE`. Map mới bắt buộc có một dòng trong `CLIMATE`. Hiệu ứng lan sang con khác viết ở `HOP`, chỉ lan một chặng. Bài test thường chạy với trời quang (`run.js` tắt `rollSky`), bot, fuzz, monkey thì có trời; so có và không bằng `PATCH="window.NOSKY=1"`.

**Trang phục (Dressed to Impress).** Tất cả ở `outfits.js`. Bộ mới: một mục trong `SKINS` với `fx` (`sh` là hình hạt vẽ trong `bit`, `c` ba màu, `up` là hướng bay lên hay xuống), tên tính năng `pk`, một câu `s`. Tính năng viết trong `stepSkin`, `fitKill`, `fitHurt` hoặc `fitPace`, hỏi bằng `fitIs('Tên bộ')`; số đếm để trong `W.fs` vì nó được lưu giữa trận. Hạt chỉ để ngắm và tự dừng khi sân đang nhiều hiệu ứng (`BITMAX`). Tính năng tắt trong Daily Tale và Tall Tales (`campOn`).

**Campfire (Old Flame).** Tất cả ở `camp.js`. Nâng cấp mới: một mục trong `CAMP` (`st` cộng cho mỗi cấp; việc khác thì viết trong `campRest` hoặc `campJuice`). Món mới: một mục trong `SNACKS`, `at` là mở ở lửa thứ mấy; món chỉ cộng chỉ số thì ghi `st` là đủ. Món đang mang nằm ở `run.snk`, hỏi bằng `hasSnack('id')`. Đổi số nâng cấp thì `CAMP_ALL` tự đổi, nhớ sửa mốc trong `FIRES` và hạng `camp` trong `badges.js`.

**Map dễ và Danger.** Map có `mild` thì máu và sát thương của quái tăng thêm theo Danger (`harsh` trong `tour.js`); Danger 1 không đổi.

**Sinh vật bí ẩn (Cryptid Currency & Blurry Mart).** Tất cả ở `cryptids.js`. Chúng không phải quái: không nằm trong `W.foes`, không đánh, không trúng đòn. Con mới: một mục trong `CRY` gồm `start`, `step` (trả 1 là bắt được, 2 là bỏ đi), `aim` (chỗ cần đứng để bắt, bot và bài test dựa vào đó, `null` là đứng yên), `low`/`top` để vẽ, `home` là các map hay gặp. Trạng thái `W.cry` và `W.cryFx` (hiệu ứng kỷ vật) chỉ gồm dữ liệu thuần vì nằm trong `FROZEN`; thêm khoá thì sửa luôn `cryCome` và `goodCry`. `run.cry` giữ số lần gặp và các đồng xu trong ván (tối đa 3, hoặc 4 khi cầm Fourth Sack). Quỹ ngoài ván tính từ `META.st.cryTokens` trừ `META.st.cryBought` (`cryBank()`): bắt được cộng ngay +1, hết ván xu chưa tiêu được `bankCry()` bỏ ống thêm +1 mỗi đồng. Quầy **Blurry Mart** nằm ở tab Cryptids trong **Market** (`OUT_SHOPS`), bán 4 kỷ vật (`cry: 1`, mở vào shop qua `dealCryLoot`), Gold Film và 3 đồ nghề tiêu hao (`cryGear`, trừ kho qua `META.st.cryUsed` lúc bắt đầu ván ở `packCryGear`). `cryTime()` quyết wave nào có; bài test cũ tắt nó qua `NO_SKY` trong `tests/run.js`.

**Độ hiếm (tật và vũ khí Myth).** Tất cả ở `rarity.js`. Tật mới: một mục trong `QUIRKS` (`v` là độ mạnh ở bậc Tale và Legend), hình `q_…`, rồi viết sức mạnh vào `quirkMul` (cả vũ khí), `quirkUp` (theo từng con quái), `quirkFire`, `quirkHit` hoặc `quirkKill`. Món Myth mới: một mục trong `MYTHS` cùng id với vũ khí gốc, hình `my_<id>`, và một trong các hàm `fire`, `shot`, `hit`, `kill`; hình hay làm bằng `redye` (đổi màu dáng cũ) rồi thêm chi tiết. Mức mạnh: tật hơn món thường 20–50%, Myth hơn 20–100% tuỳ đông quái hay đánh trùm. Tỉ lệ ra hàng ở `RARE_AT`, giá ở `RAR_PRICE`.

**Phản ứng (Bad Chemistry).** Tất cả ở `react.js`. Mỗi cặp hiệu ứng một mục trong `REACT`: `a`, `b`, hình `ic`, ba con số `v`, câu ngắn `s`, câu đủ `t(v)`, việc làm `go(e, v, m)`; `can` là điều kiện, `gap` là cả sân nghỉ bao lâu. `go` trả về `false` là không làm được gì, khỏi tính. Mọi sát thương phải là `dot: 1` để không sinh thêm hiệu ứng, và đừng xoá tầng chảy máu (4 tầng tự nổ mạnh hơn). Trạng thái ghi thẳng trên con quái bằng số (`fuse`, `acid`, `solid`…) nên lưu giữa trận được; riêng dây trói ở `TIES` thì thoát ra là đứt. Trùm không choáng được nên không gặp năm cặp có stun. Cấp tính từ `META.st.rxn` (mốc ở `RX_AT`), Daily, Tall Tale, truyện và lúc đóng vai trùm thì luôn là cấp 1. Thêm hiệu ứng thứ bảy thì phải thêm sáu phản ứng, bảng trong Book tự vẽ theo `RXQ`.

**Lớp tướng (Class Act).** `classes.js`: tướng mới bắt buộc nằm trong `L` của đúng một lớp; lớp Squad Goals thì thêm một dòng trong `BRING`. Lớp không cộng chỉ số. Kỹ năng của lớp là mục trong `SKILLS` có `cl`; sức mạnh viết trong `stepClass` hoặc hàm nhỏ cạnh đó, trạng thái là số trong `W.cls`. Nội tại phép mới phải gọi `spellOn()` mỗi lần tung ra; đồng bọn kiểu mới thì thêm vào `helperOut()` và danh sách thông số trong `classKit`.

**Bộ phận của Frank.** `frank.js`: thân thể là `run.frank.L`, mỗi phần gồm loại (`k`, tra `PART`), con quái (`f`) và cấp (`lv`). Hình người đang khâu là id kiểu `frank#fist-troll.wing-dragon`, nặn lúc cần và ẩn khỏi `Object.keys(HERO)`; hình từng phần là `fr_<loại>:<quái>`, màu lấy từ chính con quái. Loại mới cần: một mục trong `PART`, hình trong `PART_ART`, và ít nhất bốn loài quái trong `PART_OF`.

**Hai mặt của Hyde.** `hyde.js`: món vũ khí nào của mặt nào ghi ở `w.hy` (0 Jekyll, 1 Hyde), `hydSort(run)` tự chia lại nên mua bán ghép ở đâu cũng khỏi lo. Trong trận hỏi `hydRest(g)` xem món đó có đang nghỉ không. **Đôi của Cupid.** `cupid.js`: hai con quái cùng số `e.hb` là một đôi; sát thương chia qua dây mang cờ `hb: 1` để không dội ngược.

**Hạng tướng.** `ranks.js`: mốc wave ở `RANK_AT`, tài năng thứ tư ở `FOURTH` (tướng) và `FOURTH_NIGHT` (nghề đêm). Tướng mới bắt buộc có một mục trong `FOURTH`; nó là thêm một lựa chọn chứ không phải mạnh hơn hẳn ba cái kia.

**Bí mật (Open Secrets).** Thêm một mục vào `SECRETS` (`secrets.js`): `h` là câu đồn (gợi ý mà không nói thẳng), `s` là câu trả lời, `pay` 1–3 Hush Money. Rồi gọi `secret(id)` đúng lúc người chơi làm được; hàm này tự bỏ qua Practice và những cái đã tìm ra. Chỗ móc có sẵn: `secretWave` (hết wave), `secretBoss` (hạ trùm), `secretGo` (rời shop), `stepSecrets` (mỗi bước, dữ liệu trong `W.sec`). `r.bought` đếm số lần mua trong lần ghé shop này. Số Hush Money còn lại tính ở `hush$()`, không lưu thẳng. Đừng viết câu trả lời của bí mật ra chỗ nào khác trong game.

**Nghề tay trái (Moonlighting).** Một nghề là một mục trong `NIGHTS` (`moonlight.js`), cùng khuôn với `CHARS` cộng thêm `title`, `job`, `price`; hình là `HERO['<id>~']`, lối chơi là một hàm trong `MOON_STEP`, vẽ trong `drawMoonLow`/`drawMoonTop`, tuyệt chiêu riêng (nếu có) là `ULTS['<id>~']`. Ván đang đi làm có `run.moon = 1`. Vì vậy **trong một ván đừng đọc thẳng `CHARS[run.char]` hay `ULTS[run.char]`**: chỉ số, nội tại, tài năng thì `who(run)`, tên thì `titleOf(run)`, tuyệt chiêu thì `ultOf(run)`. Trạng thái nằm trong `W.moon`, chỉ gồm số và các mảng liệt kê trong `MOON_LISTS` (bản lưu hỏng bị `goodMoon` loại). Tổng giá các nghề phải nhỏ hơn tổng Hush Money kiếm được; bài `moonlight` kiểm chỗ này.

**Cửa giấu và căn phòng (Off the Map).** Tất cả ở `js/maps/doors.js`. Map mới bắt buộc có ba mục cùng khoá: `RITES` (câu đồn `h` và `step` tăng `q.u` từ 0 tới 1, đủ 1 là cửa mở), `ROOMS` (trò chơi) và `RUG` (sàn, viền, đồ bày quanh tường); bài `doors` sẽ nhắc. Một trò có `go` dựng `q`, `step` gọi `roomEnd(thắng)`, `list` thêm hình cần xếp trước sau theo `y`, `low`/`top` vẽ dưới và trên, `show` là con số trên đầu, `aim` chỉ cho bot chỗ cần tới, `keys` là các khoá phải có trong bản lưu. `q` nằm ở `W.room` và được lưu giữa trận, nên chỉ để dữ liệu thuần. Trận bên ngoài nằm trong `outside` (bộ nhớ) và `run.room.out` (bản đóng băng, dùng khi tải lại trang). Trong phòng `step()` dừng lại ngay sau phần đi lại, `draw()` chuyển sang `drawRoom()`: hệ thống mới nào chạy trong `step()` cũng không cần biết tới phòng. Trò mới phải thắng được bằng `aim` và phải thua khi đứng yên.

**Lucky Draw.** `events.js` giữ lịch thứ Bảy theo UTC+7, vé, biên nhận quay và Book Limited. `run.luckyId` nhận dạng ván thường, `META.st.luckyRuns` ghi wave đã tính. `luckyPulls` và `luckyTrade` ghi lượt đã dùng khi gộp tiến trình. Lucky Draw mở từ màn chính hoặc Market. `luckyRoll` lưu biên nhận trước khi `luckyOpenTicket` chạy cảnh xé vé; Skip và đóng bảng chỉ kết thúc phần trình bày. Trang Limited dùng để xem và đổi món. Chọn ngoại hình lưu trên máy.

**Quest, Tall Tale, luật lạ.** Ba nhiệm vụ xu thường trong `QUESTS` (`events.js`) giữ nguyên thứ tự để tương thích bản lưu. Ongoing có thêm `BOUNTY_QUEST`, lấy số lượt hoàn thành từ `META.st.questWanted`. Daily và Weekly đổi theo lịch địa phương; `TIMED_CURRENCY_QUESTS` thêm mục thưởng Cryptid Coin và Black Pearl. `META.st.qtime` lưu khoản đã nhận theo kỳ và loại tiền; mỗi ví Market cộng khoản đúng loại một lần khi gộp bản lưu. Nhiệm vụ mới bỏ qua Practice. Tall Tale thêm vào cuối `TALL` (`modes.js`), nhớ sửa số trong thành tựu `tall2`; vũ khí có sticker viết dạng `'katana3+hot2'`. Luật lạ nằm trong `TWISTS`; có `tall: 1` thì không ra trong Daily Tale.

**Chương truyện (The Missing Pages).** Một chương là một dòng trong `STORY` (`story.js`): map, tướng khách, `from` (wave tương đương: 1, 4 hoặc 7 để cảnh thứ hai không rơi vào wave tinh anh), `k`/`d` nhân máu và sát thương quái, `sc` là hai cảnh, chữ trước và sau. Loại cảnh mới là một mục trong `SCENES`, cùng khung `W.job` với việc ở ngã ba (dữ liệu thuần), thêm khoá vào `SCENES_SHAPE` để bản lưu hỏng bị loại, rồi dạy bot làm việc đó trong `tests/bot.js`. Đo bằng `MODE=story node tests/run.js bot <số chương>`. Chỗ nào chỉ dành cho chế độ chính thì hỏi `isTale(run)` (Tall Tales và truyện). Chương cuối nằm ở `editor.js` và có `last: 1`: nó không tính vào 12 trang, và trùm của nó không thuộc map nào, nên hỏi trùm thì gọi `bossOf(run)`, đừng lấy thẳng `MAPS[...].boss`.

**Trang của trùm (The Other Side).** Một trang là một dòng trong `flipPages` (`flipside.js`), được nối vào cuối `STORY`, có `vil` (id trùm) và `flip` (số trang gốc). Vì vậy **đừng dùng `STORY.length` để đếm trang truyện**: trang của tướng là `i < FLIP0`, 12 trang đầu là `PAGES12`, chương kết là `THE_END`. Ván của trùm có `run.vil`; `run.char` khi đó chỉ là chỗ giữ (`VIL_SEAT`), nên tên, nội tại, hình luôn hỏi `titleOf`, `who`, `lookOf`. Lối đánh là một mục trong `VILS` (`villains.js`): `step(q, dt, p, k)` chạy, `kill` khi có người ngã, `take` trả về true nếu đỡ được đòn, `low`/`top` vẽ, `hud` trả về [chữ, phần đầy]; tuyệt chiêu là `ULTS['<id>$']`. Trạng thái ở `W.vil` (`newVil()`: số và ba mảng `L`, `M`, `S`), được lưu giữa trận và `goodVil` kiểm tra. Ván này không có vũ khí, shop, ngọc, đội quái, địa hình của map: hệ thống mới chạy trong `step()` hay `endWave()` thì hỏi thử có cần bỏ qua khi `run.vil` không. Người ngã không thành xác mà bỏ chạy (`fleeAway`). Giá các trang cộng với giá nghề tay trái phải nhỏ hơn tổng Hush Money kiếm được, bài `flipside` kiểm chỗ này. Đo bằng `MODE=story node tests/run.js bot <13–25>`.

**Dịp lễ (Holiday Spirits).** Một dịp là một mục trong `HOLS` (`holiday.js`) và một chỗ trong `HOL_DAYS`: `when(năm)` trả về ngày đầu và ngày cuối, `go` dựng trò (dữ liệu thuần, vì `W.hol` được lưu giữa trận), `step` chạy và gọi `holWon`, `aim` chỉ chỗ cần tới, `low`/`top` vẽ. Thêm trường số nào thì ghi vào `HOL_KEYS` để bản lưu hỏng bị loại. Mũ của dịp đó cần ba thứ cùng khoá `h_…`: `SUIT_ART` (đội trên đầu tướng, từ y = 2 trở xuống kẻo bị khung cắt; `keep: 1` nếu là băng đô), `ART` (hình nhỏ, cũng là mũ của quái) và tên trong `HATS`. Tết và Trung thu lấy ngày từ bảng `TET`, `RAM` (tới 2040). `run.hol` chỉ có ở ván thường và Endless; khi `G.manual` thì game không tự đặt, để bài test cho kết quả giống nhau mọi ngày trong năm.

**Home and Away.** Tất cả ở `tour.js`. Tướng mới bắt buộc có một mục trong `FEEL`: bốn map hợp, bốn map kỵ, mỗi mục là `map chỉ-số câu lý do` (câu không quá 34 ký tự, không trùng câu nào, chỉ số lấy trong `UPS` hoặc `DOWNS`). Mỗi map nên có từ 5 tướng hợp và 5 tướng kỵ trở lên, bài `tour` sẽ nhắc. Chủ dự án dặn bảng này **chỉ được có tác dụng trong chuyến lưu diễn**, không đụng chế độ chính, nên mọi thứ đều hỏi `isTour(run)`. Cần số nhân của map (`hp`, `dmg`, `bhp`, `bdmg`, `coin`) thì gọi `mapOf(run)`, đừng lấy thẳng `MAPS[run.map]`: trong chuyến lưu diễn độ khó đi theo chặng, không theo map.

**Việc ở ngã ba.** Thêm một mục trong `JOBS` (`roads.js`): `start` trả về dữ liệu thuần, `step` gọi `jobDone`/`jobLost`, `pay` trao thưởng. Việc cũng là một điềm (`run.omens[wave]`) nhưng giấu khỏi danh sách, nên lưu ván và shop không cần sửa.

**Màn cuối của trùm (Encore).** Mỗi trùm một mục trong `FINALES` (`finale.js`): `go` dựng màn, `step` chạy, `hot` trả về các vòng tròn chạm vào là đau, `zone` nói chỗ nào đứng là đau, `hush` là lúc trùm không được tung thêm chiêu thường, `low`/`top` vẽ dưới và trên quái. Mọi trạng thái nằm trong `W.fin` và chỉ được là số, chuỗi, mảng (nó được lưu giữa trận). `W.fin.res` làm trùm lì đòn hơn khi người chơi đánh quá nhanh, nhờ vậy màn nào cũng kéo được chừng 10 giây. Map mới bắt buộc phải có màn cuối cho trùm của nó, bài `encore` sẽ nhắc.

**Bạn đồng hành, đồ đưa cho bạn, tuyệt chiêu đôi.** Tất cả ở `buddy.js`. Thêm tướng thì xếp vào một vai trong `ROLES` và một cặp trong `DUOS`, rồi thêm một màn cùng khoá vào `DUETS`: `T` dài bao lâu, `step(q, b, dt)` là phần chính, `on`, `off`, `low` (vẽ dưới chân), `top` (vẽ trên cùng), `hold: 1` nếu màn đó tự điều khiển bạn. `q` nằm ở `W.buddy.show` và được lưu giữa trận, nên chỉ để số và chuỗi, không giữ con quái nào trong đó. Sát thương đi qua `duoHit` để tính cho bạn. Vũ khí của bạn dựng lại từ `buddyGun(run)`, không lưu theo trận.

**Đội quái (Bad Company).** Thêm một mục trong `GANGS` (`gangs.js`), quân số trong `callGang`, máu trong `GANG_HP`, cách phối hợp trong `GANG_STEP`: mỗi bước ghi chỗ cần tới cho từng con bằng `goto`, còn `stepFoe` lo việc đi. Khi nào đội tan thì sửa `gangFall`. Bài `gangs` tự thử đội mới ở mọi map và qua lần lưu giữa trận.

**Kẻ thù riêng (Nothing Personal).** Tất cả ở `nemesis.js`. Trong trận nó là quái thường của map có thêm `e.nem`, thông số do `nemF` tính, một cú không lấy quá `NEM_CAP` số máu (bài test muốn hạ nó thì gọi `killFoe`), chiêu công sở do `nemGo` chen trước chiêu gốc. `nemOk(id)` quyết định loại quái nào làm kẻ thù được: quái mới tự vào, trừ loại biến hình, tách đôi, đứng yên, hồi máu. Mũ vẽ một lần đè lên mọi quái (`HEADGEAR`, chỗ đội lấy từ `crown()`), hình ghép có id kiểu `cuongthi#fire` và được giấu khỏi `Object.keys(BEAST)`. Vì vậy chỗ nào vẽ quái thì dùng `e.look || e.id`. Chỉ có ở ván thường và Endless (`plainRun`).

**Bounty Office.** Hạ Nemesis nhận Bounty Tokens trong `META.st.bountyTokens`. Quầy Bounties ngoài ván bán đồ trang trí và dụng cụ tái đấu. Giá và tác dụng nằm ở `NEM_GOODS`. Số dư tính từ tổng token kiếm được trừ các món đã mua (`bountyBought`); kho dụng cụ trừ lượt đã dùng (`bountyUsed`). Khi nhận tái đấu, dụng cụ đã chọn theo hẹn trong `run.nem.tool` rồi chép sang `e.nem.tool` trong trận.

**Quái cầm vũ khí.** Gán `e.guns = armOf([{ id, lv }])` cho một con quái là nó tự đánh bằng món đó (`stepArm` trong `past.js`). Vũ khí mới mặc định thành đạn bắn thẳng; muốn khác thì thêm id vào `FANS`, `LOBS` hoặc `ROUND`.

Hình tướng, quái quay mặt sang phải; vũ khí chĩa sang phải. Hình `ART` nằm trong khung −50..50.

## 9. Kiểm tra trước khi push

Bộ test nằm trong `tests/`, chạy game thật trong Chromium, tự mở server riêng. Chỉ `tests/` mới cần cài thêm, game thì không:

```sh
npm i --no-save playwright && npx playwright install chromium   # lần đầu
node tests/run.js                    # chạy hết, khoảng 4 phút
node tests/run.js hero map-torii     # chỉ những bài có tên chứa các chữ này
node tests/run.js fuzz 60            # chơi ngẫu nhiên 60 giây, bắt lỗi, NaN và ván lưu hỏng
node tests/run.js monkey 60          # bấm loạn mọi nút trên 4 cỡ màn hình, bắt lỗi, kẹt màn hình, chữ tràn nút
PICS=1 node tests/run.js map-court   # chụp thêm ảnh soi hình, bài nào có hỗ trợ
node tests/run.js bot giong 10 drum 0   # bot đánh 10 ván, in tỉ lệ thắng (tướng, số ván, map, Danger)
MODE=rush node tests/run.js bot giong 10       # bot chạy Boss Rush; MODE=endless thì chơi tiếp sau khi thắng, MODE=tall thì thay tên tướng bằng số thứ tự truyện (0–17), MODE=story thì thay bằng số chương truyện (0–12, trang của trùm là 13–25), MODE=tour thì chạy Home and Away
```

- Các bài thường chạy như ngày không có lễ (`run.js` thêm `?plain`), để Giáng Sinh hay Tết không làm lệch kết quả. Bài `holiday`, `fuzz`, `monkey`, `bot` theo ngày thật. Cửa giấu (Off the Map) cũng không tự mở trong các bài thường, trừ bài `doors`.
- `fuzz` in hạt giống của lượt chạy. Dùng `FUZZ_SEED` để chạy lại cùng chuỗi ván.
- `HỎNG` là lỗi thật. `chập chờn` là sai lúc chạy chung nhưng chạy riêng thì qua, thường do máy bận.
- Mỗi bài trong `tests/cases/` là một file độc lập; sai thì in `SAI` kèm dữ liệu. Ảnh chụp màn hình rơi vào `tests/out/` (không commit).
- Thêm nội dung mới thì thêm một bài. Lấy `heroes-son-thumb.js` làm mẫu.
- Bot chơi vụng hơn người, nên chỉ dùng số của nó để so trước với sau, ít nhất 10 ván mỗi lần. Ở Danger 0, mức đang nhắm là khoảng 50–90% tuỳ map.

Sửa giao diện thì chạy bài `widths` (21 cỡ khung, bắt chữ tràn và nút bị che) rồi xem tận mắt ở 1280×720, 390×844, 360×640, 844×390 và **850×700**. Cỡ cuối là khung game mở cạnh cửa sổ chat, nơi chủ dự án gặp lỗi tràn chữ ngày 23/12. Nút trên điện thoại nên rộng từ 44px. Sửa số liệu thì nhớ là đổi một vũ khí ảnh hưởng tới mọi tướng.

## 10. Chưa kiểm được

- Chủ dự án chơi thử trên điện thoại thật. Lỗi mất hình ở đợt 93 chỉ tái hiện được bằng cách xoá kho hình, chưa thấy tận mắt trên máy thật. Tay cầm thật thì chưa thử.
- Nhạc và tiếng chưa được chỉnh theo tai người nghe.
- Độ khó được đo bằng bot, chưa phải bằng người chơi. Đợt 145, mỗi mức 390 ván: Danger 1 thắng 76%, Danger 3 60%, Danger 5 54%. Dễ nhất là Sesame Vault (Danger 5 76%), khó nhất là Torii Story (43%). Campfire đầy đủ kèm hai món: thắng thêm chừng 15% (đo 60 ván ở Danger 3). Mỗi tướng chỉ 13 ván một mức nên con số riêng lệch chừng 15%. Rebloom thắng nhiều (84%), cố ý để vậy vì chủ dự án từng chê yếu.
