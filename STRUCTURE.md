# Cây thư mục Folklash

File này để bạn tìm nhanh: cái gì nằm ở đâu, muốn sửa thứ gì thì mở file nào. Cách làm việc và các chỗ dễ hỏng nằm ở [AGENTS.md](AGENTS.md), lịch sử nằm ở [CHANGELOG.md](CHANGELOG.md).

Game viết bằng JavaScript, HTML, CSS thuần. Không cần cài gì, không có bước build: sửa file, lưu, tải lại trang là thấy.

## 1. Cây thư mục

```
folklash/
├── index.html          Khung trang. Danh sách file js được nạp, theo đúng thứ tự
├── style.css           Toàn bộ kiểu dáng: màu, cỡ chữ, bố cục từng cỡ máy
├── thumb.png           Ảnh đại diện của game
│
├── js/
│   ├── engine/         MÁY CHẠY GAME
│   │   ├── game.js         Trận đấu: đi lại, bắn, quái, trúng đòn, vẽ sân, vòng lặp
│   │   ├── pix.js          Bộ vẽ pixel và hình các tướng đầu tiên
│   │   ├── shelf.js        Kho hình trong trận: nặn sẵn, nhuộm màu, số và chữ vẽ sẵn, tự vẽ lại khi hình bị mất
│   │   ├── music.js        Nhạc nền từng map
│   │   └── fx.js           Nối với pixelfx (lửa trại, tuyết, hoa rơi ở menu)
│   │
│   ├── art/            HÌNH VẼ
│   │   ├── icons.js        Vũ khí, đồ, biểu tượng
│   │   ├── beasts.js       Quái và trùm
│   │   ├── crew.js         41 quái đặc trưng của các map (đợt 133)
│   │   └── scenes.js       Cảnh nền: màn hình chính, quê của từng tướng
│   │
│   ├── play/           LUẬT CHƠI VÀ NỘI DUNG
│   │   ├── data.js         ★ Số liệu: máu, sát thương, giá, độ dài wave, quái
│   │   ├── weapons.js      Vũ khí thêm về sau, gồm Stall Tactics, Tools of the Trade (đợt 157), 4 Triple Threat đợt 158 và trạng thái W.trade / W.stalls
│   │   ├── foes.js         Quái thêm, tinh anh, quái biến dị
│   │   ├── ult.js          Tuyệt chiêu, trùm nổi giận
│   │   ├── react.js        Bad Chemistry: phản ứng giữa hai hiệu ứng, Critical Mass, cấp, bảng ghép trong Book
│   │   ├── folk.js         Người lạ giữa wave, bảo vật
│   │   ├── troupe.js       Thêm 3 bảo vật, 3 người lạ, thú cưng Drama Llama
│   │   ├── pets.js         Thú cưng
│   │   ├── outfits.js      Trang phục: công thức màu, hạt bay, tính năng, bảng Outfits
│   │   ├── camp.js         Campfire: nâng cấp giữ mãi, lửa lớn dần, món ăn mang theo
│   │   ├── events.js       Quests, quái truy nã, miếu, bình gốm, lời thách
│   │   ├── modes.js        Daily Tale, Boss Rush, Tall Tales, luật lạ
│   │   ├── finale.js       Màn diễn cuối của trùm từ Danger 4 (Encore)
│   │   ├── gangs.js        Quái đi theo đội (Bad Company)
│   │   ├── story.js        The Missing Pages: chế độ truyện, các loại cảnh, quái của truyện, màn hình truyện
│   │   ├── editor.js       The Editor: chương cuối của truyện, trùm cuối, màn chào kết, Rub It In
│   │   ├── villains.js     The Other Side: lối đánh, tài năng, tuyệt chiêu của 13 con trùm khi người chơi điều khiển
│   │   ├── flipside.js     The Other Side: 13 trang phe trùm, dân làng, tướng đối đầu, các cảnh, màn hình chọn trang
│   │   ├── holiday.js      Holiday Spirits: lịch tám dịp lễ, trò giữa wave, mũ lễ, bảng Holidays
│   │   ├── tour.js         Home and Away: map hợp và kỵ của từng tướng, năm chặng, khán giả
│   │   ├── secrets.js      Open Secrets: 20 thành tựu bí mật, câu đồn, Hush Money
│   │   ├── gym.js          Practice (sân tập), cấu hình vũ khí và nút thoát về Book hoặc chọn tướng
│   │   ├── badges.js       Huy hiệu: thành tựu mới, bậc đồng bạc vàng, kệ, sức mạnh khi ghim, bộ đếm trong trận
│   │   ├── past.js         Bóng ma ván trước, vũ khí đã bán, đồ nguyền rủa
│   │   ├── nemesis.js      ★ Nothing Personal: kẻ thù có tên và chức, chiêu công sở, đồ của CEO, Bounty Office và dụng cụ tái đấu
│   │   ├── roads.js        Ngã ba và bốn việc trên đường
│   │   ├── gear.js         15 bộ giáp (gồm dấu nhuộm, mảnh gốm, bản in Đông Hồ, Mirror Mail, Clockwork Coat) và 6 tổ hợp Mix & Match (đợt 159)
│   │   ├── stickers.js     Sticker dán vũ khí
│   │   ├── trophy.js       Chiến lợi phẩm của trùm
│   │   ├── evolve.js       Plot Twist: 8 tướng đầu tiến hoá giữa ván, kèm hình 8 dạng mới
│   │   ├── split.js        Split Decision: 32 vũ khí cấp 4 chọn 1 trong 2 kiểu đánh, kèm cảnh diễn trên thẻ và W.turnWork
│   │   ├── rarity.js       Black Bazaar, Forbidden, nhiệm vụ thức tỉnh và độ hiếm: 12 tật, 20 vũ khí Myth cố định có Mastery, tỉ lệ ra hàng, khung màu và hình
│   │   ├── tape.js         Blind Date, đột biến, linh hồn vũ khí, băng keo và món phụ, ghép ba, các nút Fuse và Merge trong bảng vũ khí
│   │   ├── weather.js      Under the Weather: sáu kiểu trời, khí hậu từng map, dự báo trong shop, con cóc đổi trời
│   │   ├── cryptids.js     Cryptid Currency & Blurry Mart: tám sinh vật bí ẩn, đồng xu trong shop và quỹ ngoài ván, 4 kỷ vật, Gold Film, 3 đồ nghề săn, trang Book
│   │   ├── cook.js         Too Many Cooks: nồi nấu trong shop, vị của từng món đồ, 17 món ăn và sức mạnh của chúng
│   │   └── buddy.js        Bạn đồng hành, Sir Plus, cặp bạn thân, vũ khí đưa cho bạn, tuyệt chiêu đôi
│   │
│   ├── heroes/         TƯỚNG CÓ LỐI CHƠI RIÊNG
│   │   ├── spider.js       Spin Doctor
│   │   ├── banyan.js       Branch Manager
│   │   ├── rewilder.js     Rewilder
│   │   ├── charmer.js      Hiss Majesty
│   │   ├── seoul.js        Seoul Survivor
│   │   ├── zade.js         Cliffhanger
│   │   ├── dozer.js        Rip Van Wrinkle, Midas Well
│   │   ├── boulder.js      Sisyphew, Pinocchi-Oh-No
│   │   ├── peak.js         Son of a Peak, Rule of Thumb
│   │   ├── fan.js          Fan Favorite (thằng Bờm) và phú ông xin đổi quạt
│   │   ├── moonlight.js    Moonlighting: tám nghề tay trái mua bằng Hush Money
│   │   ├── frank.js        Let's Be Frank: khâu bộ phận quái lên người, người giao hàng Igor Beaver
│   │   ├── cupid.js        Stupid Cupid: ghép đôi quái, chia đau, vỡ tim
│   │   ├── hyde.js         Hyde and Seek: hai mặt đổi vai, mỗi mặt ba vũ khí
│   │   ├── bamboo.js       Joint Venture: nối đốt tre, quét khi rẽ, gọi đốt về với Roll Call
│   │   ├── hem.js          Hem and Haw: đánh dấu bảy quái và kéo chỉ
│   │   ├── classes.js      Năm lớp tướng, 15 kỹ năng riêng của lớp, nút lọc
│   │   └── ranks.js        Hạng của tướng: mốc wave, tài năng thứ tư, màn ra sân
│   │
│   ├── maps/           MAP, TRÙM VÀ QUÁI RIÊNG CỦA MAP
│   │   ├── maps.js         Bronze Drum, Frozen Fjord, Cursed Sands, Dragon Crater, Storm Lagoon
│   │   ├── sky.js          Sky Temple
│   │   ├── vault.js        Sesame Vault
│   │   ├── woods.js        Toadstool Woods
│   │   ├── market.js       Floating Market
│   │   ├── torii.js        Torii Story
│   │   ├── court.js        Checkmate Court
│   │   ├── splash.js       Splash Hit
│   │   ├── loa.js          Shell Shocked: ba vòng tường xoay, nỏ thần, đường đi qua cổng (gateway), trùm Turtle Eclipse
│   │   ├── doors.js        Off the Map: 13 cánh cửa giấu, 13 căn phòng và trò chơi, chủ nhà
│   │   ├── locals.js       Quái địa phương thứ hai của 7 map
│   │   └── casts.js        ★ Đội quái của từng map: con nào, từ wave nào; chiêu của 41 quái đặc trưng
│   │
│   └── ui/             GIAO DIỆN
│       ├── ui.js           Menu, shop, bảng chi tiết, tạm dừng, cuối ván, phím bấm
│       ├── meta.js         Xu, giá tướng, thành tựu gốc, Passport, lưu tiến trình
│       ├── book.js         Màn Awards và Quests, bảng Pins, Book (bìa, 14 trang gồm trang Pets, quà), mọi câu chuyện trong sổ
│       └── panels.js       Settings, mã lưu, câu nói của tướng, tay cầm
│
├── pixelfx/            Thư viện hiệu ứng của người khác (giấy phép MIT). Đừng sửa
│
├── tests/              KIỂM TRA (game không cần thư mục này để chạy)
│   ├── run.js              Chạy các bài kiểm tra
│   ├── cases/              Mỗi file một bài
│   ├── bot.js              Máy tự chơi, in tỉ lệ thắng
│   ├── fuzz.js             Chơi ngẫu nhiên để bắt lỗi
│   ├── monkey.js           Bấm loạn mọi nút để bắt lỗi
│   └── out/                Ảnh chụp khi kiểm tra (không đưa lên git)
│
├── README.md           Giới thiệu ngắn và cách mở game
├── AGENTS.md           Bàn giao cho AI khác
├── CLAUDE.md           Bảo Claude đọc AGENTS.md trước
├── CHANGELOG.md        Nhật ký cập nhật từ đầu
└── STRUCTURE.md        File này
```

## 2. Muốn sửa gì thì mở file nào

Cột "Tìm chữ" là chữ để tìm (Ctrl+F) trong file đó.

### Số liệu, cân bằng

| Muốn sửa | File | Tìm chữ |
|---|---|---|
| Độ dài từng wave, số quái, máu trùm, máu gốc của tướng | `js/play/data.js` | `const CFG` |
| Độ khó Danger 1–5: tên từng bậc | `js/play/data.js` | `const DANGER` |
| Danger cộng bao nhiêu máu, sát thương, số quái | `js/engine/game.js` | `const tough` |
| Đầu ván nhẹ, cuối ván nặng tới đâu | `js/engine/game.js` | `const SWELL` |
| Map nào có quái nào, từ wave mấy | `js/maps/casts.js` | `const CASTS` |
| Máu, tốc độ, sát thương 41 quái đặc trưng | `js/maps/casts.js` | `const NEWMEN` |
| Quái tăng máu theo wave | `js/play/data.js` | `hp: w =>` |
| Sát thương, tốc độ, giá một vũ khí | `js/play/data.js`, món về sau ở `js/play/weapons.js` | tên vũ khí |
| Vũ khí khởi đầu của tướng | `js/play/data.js` | `STARTERS` |
| Món đồ: tác dụng, giá, mô tả | `js/play/data.js` | `const ITEMS` |
| Kỹ năng bị động | `js/play/data.js` | `const SKILLS` |
| Máu, tốc độ quái thường | `js/play/data.js` | `const FOES` |
| Giá mua tướng bằng xu | `js/ui/meta.js` | `HERO_PRICE` |
| Súng chỉ nâng cấp bằng Tune Up (tới cấp V) | `js/play/data.js`, `js/play/weapons.js` | `tuneOnly`, `tuneGun`, `TUNE_V` |
| Thoát hoặc chơi lại ván từ Pause | `js/ui/ui.js` | `runActions`, `leaveFight`, `replayRun` |
| Thành tựu gốc và xu thưởng | `js/ui/meta.js` | `const ACH` |
| Lucky Draw, vé, hiệu ứng mở thưởng và trang Limited | `js/play/events.js`, `js/ui/ui.js`, `style.css` | `luckyCredit`, `luckyWallet`, `luckyOpenTicket`, `drawLimitedBook` |
| Nhiệm vụ Ongoing, Daily và Weekly, gồm thưởng tiền Market | `js/play/events.js`, `js/ui/book.js` | `QUESTS`, `DATED_QUESTS`, `TIMED_CURRENCY_QUESTS`, `drawQuestBoard` |
| Thành tựu mới, bậc bạc và vàng | `js/play/badges.js` | `ACH.push`, `const RANKS` |
| Huy hiệu nằm ở kệ nào, ghim lên cho sức mạnh gì | `js/play/badges.js` | `const SHELVES`, `POWERS = {` |
| Hạ bao nhiêu con thì sổ quái lên cấp | `js/play/badges.js` | `foeSteps` |
| Điểm yếu và chuyện của quái, truyền thuyết của tướng, chuyện người lạ | `js/ui/book.js` | `const LORE`, `const LEGENDS`, `const WHO` |
| Quà khi đầy một trang Book | `js/ui/book.js` (tên quà), `js/play/outfits.js` (màu, hạt, tính năng của trang phục) | `const GIFTS`, `gift:` |

### Tướng

| Muốn sửa | File | Tìm chữ |
|---|---|---|
| Chỉ số, mô tả, tài năng của 15 tướng đầu | `js/play/data.js` | tên tướng |
| Chỉ số, mô tả, tài năng của các tướng thêm sau | file của tướng đó trong `js/heroes/` | `CHARS` |
| Tiến hoá (Plot Twist): việc phải làm, sức mạnh, hình dạng mới | `js/play/evolve.js` | `const EVO` |
| Kiểu đánh của vũ khí cấp 4 (Split Decision) | `js/play/split.js` | `const SPLIT` |
| Bộ phận quái Frank khâu được: sức mạnh, hình, loài nào cho phần gì | `js/heroes/frank.js` | `PART`, `PART_OF`, `PART_ART` |
| Lớp tướng: ai thuộc lớp nào, 15 kỹ năng của lớp, nút lọc | `js/heroes/classes.js` | `const CLASSES`, `BRING` |
| Hạng tướng: bao nhiêu wave thì lên, tài năng thứ tư | `js/heroes/ranks.js` | `RANK_AT`, `const FOURTH` |
| Tuyệt chiêu | `js/play/ult.js`; tướng về sau trong `js/heroes/` | `ULTS` |
| Hình tướng | `js/engine/pix.js`, tướng sau ở file riêng | `HERO` |
| Cảnh quê nhà phía sau | `js/art/scenes.js`, tướng sau ở file riêng | `LANDS` |
| Câu nói quanh lửa trại | `js/ui/panels.js` | `QUIPS` |

### Map, quái, trùm

| Muốn sửa | File | Tìm chữ |
|---|---|---|
| Tên map, giá mở, hệ số xu | file map trong `js/maps/` | `MAPS` |
| Máu, chiêu của trùm | file map trong `js/maps/` | `BOSS` |
| Trùm dịch chuyển: nhanh chậm, chỗ hiện ra, hình của từng con | `js/maps/maps.js` | `TP_OUT`, `landing`, `const TELE` |
| Chiêu trùm khi còn nửa máu | `js/play/ult.js`, hoặc file map | `WRATH` |
| Hình quái, trùm | `js/art/beasts.js`, `js/art/crew.js`, hoặc file map | `BEAST` |
| Nhạc | `js/engine/music.js` | `SONGS` |

### Hệ thống trong ván

| Muốn sửa | File | Tìm chữ |
|---|---|---|
| Màn cuối của trùm: lúc nào diễn, dài bao lâu, từng màn | `js/play/finale.js` | `FIN_AT`, `FIN_LAST`, `finOn`, `FINALES` |
| Quái đi theo đội: máu, cách phối hợp, lúc nào ghé | `js/play/gangs.js` | `GANGS`, `GANG_HP`, `rollGang` |
| Bảo vật | `js/play/folk.js`, `js/play/troupe.js` | `RELICS` |
| Người lạ giữa wave | `js/play/folk.js`, `js/play/troupe.js` | `MEETS` |
| Bộ giáp | `js/play/gear.js` | `ARMOR` |
| Sticker | `js/play/stickers.js` | `STICKS` |
| Độ hiếm: tên, màu, giá, tỉ lệ ra ở từng wave | `js/play/rarity.js` | `const RAR`, `RAR_PRICE`, `RARE_AT` |
| Băng keo, món phụ, nút Fuse và Merge | `js/play/tape.js` | `const SIDE`, `tapeUp`, `partners` |
| Phản ứng giữa hai hiệu ứng: tên, độ mạnh, bao nhiêu lần thì lên cấp | `js/play/react.js` | `const REACT`, `const MASS`, `RX_AT` |
| Tật của vũ khí, vũ khí Myth và Mastery | `js/play/rarity.js` | `QUIRKS`, `MYTHS`, `MYTH_MASTERY` |
| Giáp hiếm thêm bao nhiêu chỉ số, chiêu của bộ Legend | `js/play/gear.js` | `GEAR_UP`, `LEGEND_SUIT` |
| Món ăn: vị, công thức, chỉ số, độ mạnh ba cấp | `js/play/cook.js` | `const TASTE`, `const DISH` |
| Ngã ba và phần thưởng | `js/play/roads.js` | `JOBS` |
| Thời tiết: lợi hại từng kiểu, map nào hay gặp gì | `js/play/weather.js` | `const WX`, `const CLIMATE` |
| Sinh vật bí ẩn: cách bắt, đồng xu, quầy Blurry Mart, kỷ vật & đồ nghề | `js/play/cryptids.js` | `const CRY`, `CRY_GOODS`, `cryShopHTML`, `stepCryFx`, `payCry` |
| Điềm lạ của wave | `js/play/data.js` | `const OMENS` |
| Nhiệm vụ nhỏ, lời thách | `js/play/events.js` | `QUESTS`, `DARES` |
| Tall Tales, luật lạ | `js/play/modes.js` | `TALL`, `TWISTS` |
| Truyện: chữ, tướng khách, độ khó, đồ phát sẵn từng chương | `js/play/story.js` | `STORY` |
| Truyện: cách chơi của từng loại cảnh | `js/play/story.js` | `SCENES` |
| Phe trùm: máu, tốc độ, lối đánh, tài năng, tuyệt chiêu | `js/play/villains.js` | `const VILS`, `ULTS['<trùm>$']` |
| Phe trùm: chữ từng trang, độ khó (`k` máu, `d` sát thương, `h` máu tướng đối đầu), số việc phải làm | `js/play/flipside.js` | `flipPages` |
| Dân làng, chiêu của tướng đối đầu | `js/play/flipside.js` | `mob0`, `RIVAL` |
| The Editor: chiêu, lúc xoá trắng sân, câu nói của các tướng | `js/play/editor.js` | `EDITS`, `EDIT_AT`, `CHEERS` |
| Dịp lễ: ngày nào, trò gì, thưởng gì | `js/play/holiday.js` | `HOLS`, `TET`, `RAM`, `HAT_NEED`, `PARTY_COST` |
| Tướng nào hợp, kỵ map nào, cộng trừ bao nhiêu | `js/play/tour.js` | `FEEL`, `UPS`, `DOWNS` |
| Nghề tay trái: chỉ số, giá, lối chơi, hình | `js/heroes/moonlight.js` | `const NIGHTS`, `MOON_STEP`, `HERO['piper~']` |
| Cửa giấu trên map: cách mở, trò chơi trong phòng, sàn phòng, chủ nhà | `js/maps/doors.js` | `const RITES`, `const ROOMS`, `const RUG` |
| Thành tựu bí mật: câu đồn, cách mở, số Hush Money | `js/play/secrets.js` | `const SECRETS`, `TIP_COST` |
| Lưu diễn: độ khó từng chặng, sao, xu, đổi phe khán giả | `js/play/tour.js` | `STOPS`, `GRADE`, `FAN_NEED` |
| Mũ lễ: tên và hình | `js/play/holiday.js` | `HATS`, `SUIT_ART.h_…`, `ART.h_…` |
| Đồ nguyền rủa | `js/play/past.js` | `CURSED` |
| Kẻ thù riêng: chức, máu, xu, câu nói | `js/play/nemesis.js` | `const JOBT` |
| Kẻ thù riêng: tên | `js/play/nemesis.js` | `const NEMS` |
| Kẻ thù riêng: chống đòn bao nhiêu, máu gốc, nhiều nhất mấy đứa, hẹn ở wave nào | `js/play/nemesis.js` | `PROOF`, `NEM_HP`, `NEM_MAX`, `NEM_AT` |
| Bốn món của CEO | `js/play/nemesis.js` | `const PERKS` |
| Chiến lợi phẩm trùm | `js/play/trophy.js` | `TROPHY` |
| Bạn đồng hành: vai, cặp bạn thân, giá thuê | `js/play/buddy.js` | `ROLES`, `DUOS`, `hirePrice` |
| Vũ khí đưa cho bạn đồng hành (Hand-Me-Downs) | `js/play/buddy.js` | `HANDS`, `handMul`, `giveGun` |
| Tuyệt chiêu đôi (Double Act) | `js/play/buddy.js` | `const DUETS` |
| Thú cưng | `js/play/pets.js` | `PETS` |
| Campfire: nâng cấp, món mang theo | `js/play/camp.js` | `CAMP`, `FIRES`, `SNACKS` |
| Trang phục: màu, hạt bay, tính năng | `js/play/outfits.js` | `SKINS` |

### Giao diện

| Muốn sửa | File | Tìm chữ |
|---|---|---|
| Màu chính của game | `style.css`, mấy dòng đầu | `:root` |
| Màn hình chính, kệ năm chế độ, chợ ngoài ván (Market) | `js/ui/ui.js` | `drawStart`, `shelfHTML`, `OUT_SHOPS`, `marketHTML` |
| Chọn tướng, chọn map | `js/ui/ui.js` | `drawMenu`, `drawMaps`; cảnh map: `mapWide`, `mapThumb` trong `js/maps/maps.js` |
| Awards, bìa Book và 15 trang của Book | `js/ui/book.js` | `const BOOK`, `PAGE_DRAW` |
| Vũ khí Forbidden, linh hồn, Blind Date và Forbidden Fusion trong Book | `js/ui/book.js`, `js/play/rarity.js`, `js/play/tape.js` | `arsenalWeapons`, `arsenalRecipes`, `BLACK_COMBOS`, `recordWildRecipe` |
| Bảng Boss Rush | `js/play/modes.js` | `openRushes` |
| Shop | `js/ui/ui.js` | `drawShop` |
| Bảng chi tiết khi bấm vào một món | `js/ui/ui.js` | `openInfo` |
| Thanh máu, đồng hồ lúc đang đánh | `js/ui/ui.js` | `function hud` |
| Thanh máu trùm, tinh anh | `js/ui/ui.js` | `hudBoss` |
| Icon hiệu ứng xấu đang dính | `js/ui/ui.js` | `ILLS` |
| Bảng tạm dừng, màn cuối ván | `js/ui/ui.js` | `drawPause`, `showEnd`, `soonHTML` (sắp mở được gì) |
| Bảng Settings và Character Stats | `js/ui/panels.js` | `drawSets`, `openRunStats` |
| Mã lưu (chép, dán tiến trình) | `js/ui/panels.js`, `js/ui/meta.js` | `openCode`, `saveCode` |

## 3. Tiến trình chơi được lưu ở đâu

- **Trong trình duyệt** của máy đang chơi, dưới tên `tuxu` (tên cũ của game). Đổi tên này là mất tiến trình.
- **Trên trang claude.ai** thì có thêm một bản trong kho riêng của người chơi, nên mở ở máy khác vẫn còn.
- Chạy ở chỗ khác (máy của bạn, GitHub Pages…) thì chỉ có bản trong trình duyệt, không tự sang máy khác. Muốn mang qua thì vào Settings, mục Save code, chép đoạn mã rồi dán ở máy kia.
- Code phần này: `js/ui/meta.js`, tìm chữ `vault`.

## 4. Sửa xong thì thử thế nào

1. Mở terminal trong thư mục game, chạy `python3 -m http.server 8000`, rồi vào `http://localhost:8000`.
2. Nếu màn hình trắng hoặc đứng, bấm F12 xem tab Console, dòng đỏ sẽ chỉ đúng file và số dòng.
3. Hay gặp nhất: thiếu dấu phẩy, dấu ngoặc, hoặc đặt hai thứ trùng tên. Các file dùng chung một không gian tên nên trùng tên là hỏng cả file.
4. Muốn chắc hơn thì chạy bộ kiểm tra, xem mục 9 của [AGENTS.md](AGENTS.md).

## 5. Thêm file mới

Chỉ map mới và tướng có lối chơi riêng mới cần file mới. Tạo xong phải thêm một dòng `<script>` vào `index.html`, đặt **trước** `js/ui/ui.js`. Mọi thứ khác thì viết tiếp vào file cùng loại, đừng tạo thêm thư mục.
