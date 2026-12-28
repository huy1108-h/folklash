# Nhật ký cập nhật Folklash

Ghi từ ngày đầu tới hiện tại, cũ ở trên, mới ở dưới. Có bản mới thì viết tiếp xuống **cuối file**.

- "Đợt" là một lần làm xong trọn một việc: nghĩ, code, kiểm tra, cập nhật trang chơi.
- Tên trong game để nguyên tiếng Anh cho dễ tìm trong code.
- Giờ ghi theo UTC (cộng 7 là giờ Việt Nam). Mã 7 ký tự như `f4d5d3b` là commit trên git.
- Muốn biết từng thứ nằm ở file nào thì xem [STRUCTURE.md](STRUCTURE.md).

## Tóm tắt các mốc

| Mốc | Có gì |
|---|---|
| 22/12, 02:12 | Bản chơi được đầu tiên, tên tạm là Tứ Xứ: 8 tướng, 14 vũ khí, 1 map |
| 22/12, 12:45 | Đổi tên thành **Folklash**, toàn bộ chữ trong game thành tiếng Anh |
| 22/12, 13:27 | 4 map, xu, thành tựu, 12 tướng |
| Đợt 1–87 | 24 tướng, 10 map, 54 vũ khí, đủ các chế độ chơi |
| Đợt 88–93 | Map 11, bóng ma ván trước, đồ nguyền rủa, sửa lỗi mất hình trên điện thoại |
| Đợt 94–99 | Dọn thư mục, ngã ba, bộ giáp, map 12, sticker, 26 tướng |
| Đợt 100 | Chỉ sửa lỗi, không thêm gì mới |

---

## Trước khi có số đợt (22/12)

**00:55. Con Nợ (đã bỏ).** Bản thử một game khác: mua chịu trong shop, máu trùm bằng số nợ. Chơi thử thấy chủ đề chán nên bỏ, không có trong repo này.

**02:12. Tứ Xứ, bản chơi được đầu tiên.** Chốt hướng: nhân vật cầm vũ khí tự đánh kiểu Brotato, trộn văn hoá Việt với thế giới.
- 8 tướng: Thánh Gióng, Cô Tấm, Thạch Sanh, Samurai, Viking, Cao bồi, Pharaoh, Tôn Ngộ Không. Mỗi người một nội tại và 3 tài năng.
- 14 vũ khí, 4 hệ (Bén, Nặng, Bắn, Phép), lên cấp 3 thì có tuyệt kỹ. 12 món đồ, 8 wave, trùm cuối là cáo chín đuôi.

**02:24. Giao diện gọn.** Hình và con số trước, chữ giấu đi, bấm vào món nào mới hiện chi tiết món đó.

**02:30. Đánh đã tay hơn.** Khựng hình khi chí mạng, quái bẹp xuống và văng đi, 14 tiếng ra đòn riêng, quay chậm khi hạ trùm.

**06:03. Cân bằng, tư thế ra đòn, hiệu ứng xấu.**
- Tỉ lệ thắng của bot từ 29–100% thu lại còn 48–78%.
- Chí mạng khác nhau theo hệ. Có cháy, độc, chảy máu, choáng, tê điện, chậm. Độc gặp cháy thì nổ.
- Thêm Snake Venom, Boxing Glove, Tiger Claw.

**12:17. Start menu và pixel art.** Cả game chuyển sang pixel. Màn hình chính có lửa trại, mỗi tướng đứng ở quê mình khi chọn. Hiệu ứng nền lấy từ thư viện pixelfx (giấy phép MIT).

**12:41. Máu mang theo, kỹ năng, tiếng Anh.** Máu giữ nguyên từ wave này sang wave sau. 12 kỹ năng bị động, mỗi cái 3 cấp. Chữ trong game đổi sang tiếng Anh.

**12:45. Đổi tên thành Folklash.** Tướng cũng có tên mới: Sprout, Rebloom, Strumjack, Stillblade, Grudgebeard, Sixshot, Swarmhotep, Mobkey.

**13:27. Quái mới, xu, 4 map.**
- Vẽ lại hết quái và trùm. Map: Bronze Drum, Frozen Fjord, Cursed Sands, Dragon Crater, mỗi map một trùm và một quái riêng.
- Xu để mua tướng, thành tựu có quà. 4 tướng mới: Luchadoom, Robbin' Hood, Gorgonna, Count Snackula.

**13:33–14:33. Bốn lần sửa theo góp ý.**
- 13:33: tăng sức cho Rebloom.
- 13:54: nút Main menu trong lúc đánh, trong shop và ở màn cuối ván.
- 14:00: nút Continue, thoát ra vẫn chơi tiếp được.
- 14:08: khoá mẹo thoát ra đánh lại wave. Vào lại là đúng chỗ đang đánh, đúng máu, đúng quái.
- 14:33: bảng tạm dừng hiện vũ khí và kỹ năng đang có.

Commit `fb43875`: lần đầu đưa game lên GitHub.

---

## Đợt 1–5: thêm bề dày (22/12, 16:00–16:24)

**Đợt 1. Vũ khí hợp thể (Fusion).** Hai vũ khí khác văn hoá đủ cấp thì ghép thành món mới: Slashlight, Hatnarok, Scaraken, Bamboom, Monkey Business, Bread Zeppelin, New Year Revolver.

**Đợt 2. Danger và Endless.** Thắng thì mở độ khó cao hơn, nhiều xu hơn. Hạ trùm xong được chọn đánh tiếp không giới hạn.

**Đợt 3. Điềm lạ (Omens).** 7 loại wave có biến cố: Blood Moon, Golden Toads, Wisp Night, Ogre Party, Falling Stars, Thick Fog, Lantern Festival.

**Đợt 4. Vũ khí và đồ mới.** Chakram, Rolling Durian, Mom's Flip-Flop, Sun Mirror; hợp thể Durian Gray, Sole Flare; 8 món đồ (Glass Slipper, Sticky Rice Cake, Pufferfish, Piggy Bank, Evil Eye, Lucky Cat, Lone Wolf Mask, Shrimp Paste).

**Đợt 5. Cân bằng và giao diện.** Đo lại mọi tướng, chỉnh shop và bảng chi tiết trên ba cỡ máy.

## Đợt 6–15: map, tướng, người lạ (22/12, 16:27–17:11)

**Đợt 6. Map 5 Storm Lagoon.** Sóng đẩy, quái Kappa, trùm Water King. Thêm sổ công thức (Recipes).

**Đợt 7. Paid Piper và Baba Yoga.** Đàn chuột đi cắn quái; vạc thuốc ném vào đám đông.

**Đợt 8. Người lạ giữa các wave.** 8 nhân vật dân gian mời một lựa chọn được mất: Overtime Genie, Riddle Sphinx, Wishful Carp, Hammer Time, Lepre-Con, Norn of Your Business, Turtle Lender, Crossroads Dealer.

**Đợt 9. Nhạc nền.** Nhạc chiptune tự sinh cho menu, từng map và trùm.

**Đợt 10. Tinh anh luân phiên.** Headless Horseman, Jade Golem. Quái thường: Moon Rabbit (hồi máu cho bạn nó), Clay Soldier (có khiên).

**Đợt 11. Daily Tale.** Mỗi ngày một ván giống nhau cho mọi người, có luật lạ và thưởng xu.

**Đợt 12. Sổ quái (Monsters).** Quái đã gặp, số đã hạ, mẹo né. Bảng tạm dừng có chỉ số hiện tại.

**Đợt 13. Đo lại độ khó** Danger 1–5 và Endless.

**Đợt 14. Vũ khí khởi đầu.** Mỗi tướng có 3 món để chọn, mở dần theo số wave đã vượt.

**Đợt 15. Map 6 Sky Temple.** Gió đẩy, quái Alebrije, trùm Feathered Serpent.

## Đợt 16–25: chế độ và chiều sâu (22/12, 17:11–17:52)

**Đợt 16.** Chơi trọn một ván như người thật để soát giao diện.

**Đợt 17. Thú cưng.** Lucky Cat (đợt 100 đổi tên thành Fat Cat), Buffalo Calf, Odd Raven, Phoenix Chick, Baby Dragon.

**Đợt 18.** Soát lỗi code, tốc độ và lưu ván với nội dung mới.

**Đợt 19. Boss Rush.** Đánh các trùm liên tiếp, có kỷ lục thời gian.

**Đợt 20. Tuyệt chiêu riêng.** Hạ quái thì đầy thanh, bấm một nút để tung.

**Đợt 21.** Xem lại mọi màn hình, thêm gợi ý cho lần đầu chơi.

**Đợt 22. Trang phục (Outfits).** Classic, Remix, Midnight, Golden.

**Đợt 23. Bảo vật (Relics).** Hạ tinh anh thì chọn 1 trong 3. 12 món đầu tiên.

**Đợt 24.** Đo lại độ khó, thêm trang Relics vào Book.

**Đợt 25.** Đọc lại code đợt 16–24 tìm lỗi ẩn.

## Đợt 26–40 (22/12, 17:47–18:56)

**Đợt 26. Vũ khí.** Boomerang, Harpoon, Bolas, Thunder Kite; hợp thể Thunder Down Under, Harpoonado.

**Đợt 27. Tướng 15 Spin Doctor** (Anansi, Ghana). Đi khoanh vòng tơ để trói quái.

**Đợt 28.** Xem lại mọi màn hình, đo thắng thua cả 6 map.

**Đợt 29. Bình gốm và chuỗi hạ gục.** Đập bình ra bom, nam châm, băng, cuồng nộ.

**Đợt 30. Trùm giai đoạn 2.** Còn nửa máu thì nổi giận và có chiêu mới.

**Đợt 31. Dễ vào hơn cho người mới.** Ván đầu chỉ dẫn bằng hình, gợi ý trong shop.

**Đợt 32.** 3 người lạ (Kitchen Auditor, Tooth Fairy LLC, Abominable Barista) và 5 món đồ (Pottery Wheel, Prayer Beads, Spotlight, Fortune Cookie, Marshmallow).

**Đợt 33.** Chơi thật có tiếng, lưu, thoát, vào lại; soát tốc độ trên máy yếu.

**Đợt 34. Quái.** Mochi, Magpie, Dokkaebi, tinh anh Cerberus.

**Đợt 35.** Đo lại Danger 1/3/5, Boss Rush, Endless.

**Đợt 36. Map 7 Sesame Vault.** Hang tối có đèn, quái Jar Thief, trùm Blue Ifrit.

**Đợt 37.** Giao diện trên 4 cỡ máy, nhất là điện thoại xoay ngang.

**Đợt 38.** Cân bằng 15 tướng trên ba map khó hơn.

**Đợt 39. Tướng 16 Branch Manager** (chú Cuội). Trồng cây đa đánh giúp.

**Đợt 40.** Đọc lại code đợt 32–39. Hình nét hơn trên điện thoại.

## Đợt 41–60 (22/12, 18:56–20:52)

**Đợt 41. Quests.** Ba nhiệm vụ nhỏ luôn thay mới, thưởng xu.

**Đợt 42.** Pizza Disc, Snow Globe, hợp thể Frozen Pizza; bảo vật Cuckoo Clock, Golden Banana.

**Đợt 43.** Chỉnh giao diện chọn map và shop trên điện thoại.

**Đợt 44.** Đo lại độ khó cao, Boss Rush, Endless.

**Đợt 45. Wanted.** Quái truy nã chạy qua giữa wave. Thêm trang thống kê trong Book.

**Đợt 46. Tướng 17 Rewilder** (Curupira, Brazil). Trúng đòn thì tua ngược 2,5 giây.

**Đợt 47.** Đọc lại code đợt 40–46.

**Đợt 48. Tay cầm và phím mũi tên** trong mọi màn hình.

**Đợt 49.** Quái Wanyudo, Banshee; tinh anh Rocking Moai; người lạ Sandman, Interrupted.

**Đợt 50. Map 8 Toadstool Woods.** Nấm bật, quái Grumpshroom, trùm Koschei, Deathless-ish (phải đập trứng).

**Đợt 51.** Giao diện shop và màn hình chính.

**Đợt 52. Campfire.** 6 nâng cấp nhỏ giữ mãi, mua bằng xu.

**Đợt 53. Tướng 18 Hiss Majesty** (Ấn Độ). Thổi kèn cho quái đổi phe.

**Đợt 54.** Đọc lại code đợt 48–53.

**Đợt 55. Phản ứng giữa hiệu ứng.** Toxic Boom, Live Wire, Hot Tar, Bitter Tea, Static Cling, Hot Crack.

**Đợt 56.** Shop báo món nào tạo được phản ứng hay hợp thể với đồ đang cầm.

**Đợt 57. Quái biến dị.** Overgrown, Overcaffeinated, Bubble-Wrapped, Copycat, Team Medic, Sore Loser. Endless có mốc thưởng.

**Đợt 58.** Vũ khí Hot Sauce, Big Brolly, Lucky Cards, Voodoo Doll; hợp thể Mary Poppers, Dead Man's Hand; đồ Bubbling Beaker, Happy Hour, Movie Popcorn, Lunchbox.

**Đợt 59.** Đo cân bằng lớn: 18 tướng, 8 map, độ khó cao, Boss Rush.

**Đợt 60.** Âm lượng 3 mức, tắt số sát thương, toàn màn hình. Chạm vào tướng quanh lửa trại thì họ nói một câu.

## Đợt 61–80 (22/12, 20:52–23:08)

**Đợt 61. Tướng 19 Seoul Survivor.** Bước lên trống đúng nhịp để dồn combo.

**Đợt 62.** Đọc lại code đợt 55–61, kiểm tra lưu ván với quái biến dị và quái bị mê hoặc.

**Đợt 63.** Cảnh đánh đông dễ nhìn hơn.

**Đợt 64.** Cân bằng Cursed Sands, Sky Temple, Storm Lagoon.

**Đợt 65. Tall Tales.** 10 màn thử thách ngắn, tướng và vũ khí cho sẵn, có luật lạ.

**Đợt 66. Map 9 Floating Market.** Chợ nổi miền Tây, ghe trôi, quái Bad Hair Day (ma da), trùm Old Fiveoars.

**Đợt 67.** Đọc lại code Tall Tales, chợ nổi, Seoul Survivor; dọn màn cuối ván.

**Đợt 68. Bảng Settings.** Auto ultimate, Left-handed, Flashes.

**Đợt 69.** Bảo vật Gorgon's Mirror, Seven-League Socks, Ghost Lantern; thú cưng Lake Turtle, Alarm Rooster; người lạ Landlord of the Land, Lottery Auntie, Off-Duty Reaper.

**Đợt 70. Tướng 20 Cliffhanger** (Scheherazade). Kể chuyện, không trúng đòn thì chương sau mạnh hơn.

**Đợt 71. Quái cho 3 map đầu.** Part-Time Lion, Snow Problem, Schrodinger's Cat.

**Đợt 72.** Đọc lại code đợt 68–71, cân bằng Boss Rush và Storm Lagoon.

**Đợt 73. Miếu (Shrines).** Đứng trong vòng để đổi lấy một điều ước.

**Đợt 74.** Vũ khí Rice to Meet You, Tiki Turret, Cartoon Anvil, Yo-Yo; hợp thể Acme Delivery, Tiki-Taka.

**Đợt 75.** Màn Awards xếp việc gần xong lên trước; dọn màn cuối ván.

**Đợt 76. Map 10 Torii Story.** Cổng dịch chuyển, quái Tea-nuki, trùm Big Boned.

**Đợt 77. Quái địa phương thứ hai cho 7 map.** Slow Burn, Crab Rave, Rug Pull, Stump Speech, Catfishing, Neck and Neck, Passive-Aggressive Piñata.

**Đợt 78.** Đọc lại code đợt 73–77, xem lại mọi màn hình trên 4 cỡ máy.

**Đợt 79. Tướng 21 Rip Van Wrinkle, tướng 22 Midas Well.** Ngủ để làm chậm quái; chạm vào thì quái hoá vàng.

**Đợt 80. Tốc độ vẽ.** Toadstool Woods và các map nặng nhẹ hơn trên máy yếu.

## Đợt 81–87 (22/12, 23:08 – 23/12, 00:21)

**Đợt 81. Lời thách (Dares).** Tự chọn trong shop cho wave tới, thắng có thưởng. Sửa hai màn Tall Tales không mở được.

**Đợt 82.** Đo lại độ khó cao, Boss Rush, Endless.

**Đợt 83. Passport.** Mỗi map và mỗi tướng thắng được thì đóng dấu, có thưởng xu.

**Đợt 84.** Vũ khí Reel Deal, Stack Overflow, Ink Big, Snip Happens; hợp thể Squid Pro Quo, Paper Jam.

**Đợt 85. Phòng tập (Practice)** và 6 món đồ: Domino Set, Red Envelope, Dreamcatcher, Marathon Medal, Sourdough Starter, Sumo Belt.

**Đợt 86.** Đọc lại code đợt 79–85, đo lại cả 22 tướng.

**Đợt 87. Tướng 23 Sisyphew, tướng 24 Pinocchi-Oh-No.** Đá tảng đá vào quái; mũi dài ra làm giáo. Dải chọn tướng trên điện thoại vuốt ngang được, ô bấm to hơn.

Lỗi đáng nhớ đã sửa trong chặng này: game hỏng khi trình duyệt không mở được âm thanh; Katana và Battle Baguette đánh hụt quái đứng sát người.

Commit `f4d5d3b` (game), `0446682` (AGENTS.md), `9a6a8cf` (bộ test): đã push.

---

## Đợt 88–91 (23/12, 01:13–02:19)

**Đợt 88. Săn lỗi bằng bot bấm loạn** (`tests/monkey.js`). Sửa thẻ Boss Rush, nút Danger, bảng thú cưng và danh sách Tall Tales bị tràn chữ trên máy nhỏ.

**Đợt 89. Map 11 Checkmate Court.** Sân bàn cờ, quân xe quét cả hàng, đứng ô vàng thì được phong hậu. Quái Pawn Star, Knight Shift, trùm Drama Queen.

**Đợt 90.** Bảo vật Icarus Wings, Trojan Horse, Midnight Slipper; thú cưng Drama Llama; người lạ Hare Still in Denial, Pandora Unboxed, Cthulhu Middle Manager.

**Đợt 91. 5 Tall Tales và 5 luật lạ.** Center Stage, Gem Shower, Hungry Ghosts, Shrinking Stage, Mirror World. Bạn và trùm chết cùng lúc thì tính là thắng ("Photo finish!").

Commit `31fd036`: đã push.

## Đợt 92–93 (23/12, 03:22–04:39)

**Đợt 92. Ba cơ chế từ ý tưởng của chủ dự án.** Commit `feae3d3`.
- Ghost of Runs Past: thua một ván thì tướng đó thành bóng ma, ván sau quay lại với đúng vũ khí cũ.
- Secondhand: vũ khí đã bán bị một con quái nhặt lên đánh lại.
- 4 món nguyền rủa: Heavy Crown, The Red Shoes, Monkey's Paw, Devil's Loyalty Card.
- Sửa lỗi một cú hạ bị đếm hai lần khi quái chết vì chảy máu do chí mạng.

**Đợt 93. Sửa lỗi mất hình trên điện thoại.** Commit `0ca7fd0`.
- Từ khoảng wave 6, tướng và quái biến mất trong khi sân vẫn còn. Nguyên nhân có khả năng nhất: điện thoại thiếu bộ nhớ nên xoá trắng hình đã vẽ sẵn. Giờ hình nằm trong một kho chung có giới hạn, bị trống thì tự vẽ lại (`js/engine/shelf.js`).
- Một khung hình bị lỗi thì game vẫn chạy tiếp.
- Nút Skip ở các màn chọn tài năng, kỹ năng, bảo vật, người lạ.
- Thick Fog mỏng bớt trên điện thoại.

## Đợt 94–100 (23/12, từ 04:43)

**Đợt 94. Dọn thư mục.** 57 file vụn gộp còn 37, chia vào 6 thư mục trong `js/`. Sửa sổ quái thiếu quái của Checkmate Court. Commit `73ce572`.

**Đợt 95. Ngã ba (Crossroads).** Trước wave 3, 6, 8 được chọn một trong ba đường. Bốn việc mới có thưởng: Precious Cargo, Nest Egg, Keep It Lit, High Noon (đợt 100 đổi tên thành Grudge Match). Commit `ff30030`.

**Đợt 96. Bộ giáp.** 7 bộ, mỗi bộ mũ, áo, giày, mặc lên người thấy được, đủ bộ có chiêu riêng: Heavy Metal, Shell Shock, Air Hermes, Paper Tiger, Bear With Me, Pharaoh Enough, Feat of Clay. Người lạ The Emperor's Tailor. Commit `602f122`.

**Đợt 97. Map 12 Splash Hit.** Sân khấu múa rối nước, ba tiết mục xoay vòng. Quái Stick Figure, Croak Monsieur, trùm Teu Much. Commit `b954c2e`.

**Đợt 98. Sticker.** 12 miếng dán lên vũ khí, mỗi miếng tăng một chỉ số và có sức mạnh riêng, bản lấp lánh gấp đôi chỉ số. Commit `4cb4c74`.

**Đợt 99. Tướng 25 Son of a Peak** (Sơn Tinh) **và tướng 26 Rule of Thumb** (chú bé tí hon). Đồi mọc dưới chân rồi đổ sập; nhảy lên lưng quái mà cưỡi. 3 Tall Tales, 2 quest, 2 thành tựu, luật lạ Label Maker. Commit `954a145`.

**Đợt 100. Chỉ sửa lỗi.**
- *Lưu game:* rời trang là đẩy lên kho ngay, không đợi, nên đổi máy liền tay không mất đoạn cuối. Mở game ở hai tab thì tab này không xoá mất tiến trình của tab kia.
- *Bảng Campfire:* vạch cho biết đã nâng mấy cấp hiện lại đúng chỗ (trước đó dùng chung tên kiểu với nút âm lượng nên bị rơi xuống đáy bảng).
- *Thông báo thành tựu:* không còn che thanh máu lúc đang đánh, không đè lên bảng tạm dừng.
- *Shop trên máy nhỏ:* hình tinh anh ở nút Wave không bị ép còn một chấm.
- *Passport khi xoay ngang:* tên map hiện đủ chữ.
- *Tên trùng:* đổi 7 tên bị dùng hai lần. Fat Cat (thú cưng), Uneasy Crown (bảo vật), Grudge Match (việc ngã ba), Speed Dating và Hot Streak (lời thách), Horse Power (tài năng của Sprout), Chill Music (nội tại của Strumjack).
- *Mô tả sai số:* bốn chỗ ghi khác con số thật ở Rule of Thumb, Luchadoom, Strumjack.
- *Cân bằng:* Rule of Thumb thêm 6 máu.
- Đo lại 26 tướng ở Dragon Crater: đa số 57–100%, Rule of Thumb khoảng 50%.
- Ván lưu của 4 bản cũ mở được bằng bản mới, 240/240 lần không lỗi.
- Thêm bài test `round-100` giữ các lỗi trên khỏi quay lại; bot chơi ngẫu nhiên giờ thử cả sticker, luật lạ, thú cưng, Boss Rush và Endless.
- Viết ba file tài liệu: `AGENTS.md` (viết lại), `CHANGELOG.md`, `STRUCTURE.md`. Commit `f60b08a`.

**Vá sau đợt 100. Chữ tràn ở khung cỡ giữa.** Chủ dự án gửi ảnh nút Unlock bị tràn chữ khi mở game trong khung rộng khoảng 850px, cỡ chưa từng được thử.
- Khung rộng 641–1000px: nút Unlock/Choose, giá trên thẻ map, số xu trong Book và tên món trong shop nằm gọn trong khung của nó.
- Điện thoại xoay ngang, cao dưới 380px: hàng giáp và đồ không còn đè lên nút mua gói sticker (có từ đợt 98).
- Máy hẹp dưới 375px: nút nhà trong shop không rớt xuống hàng.
- Bài test `widths` mở các màn hình ở 21 cỡ khung, bắt chữ tràn khỏi nút và nút bị nút khác che.

**Vá sau đợt 100. Thanh máu trùm và ô hiệu ứng xấu.** Chủ dự án báo không biết trùm còn bao nhiêu máu, và không biết mình đang dính gì.
- Thanh máu trùm dời từ mép dưới (bị ngón cái che) lên đầu màn hình, có hình, tên và số máu. Vạch giữa thanh là mốc trùm nổi giận, qua mốc thì thanh đổi sang cam. Vệt nhạt phía sau cho thấy vừa mất bao nhiêu.
- Tinh anh và bóng ma ván trước cũng có thanh. Nhiều con cùng lúc thì mỗi con một thanh, tối đa ba.
- Icon nhỏ ở góc trái, dưới máu của mình, hiện khi đang dính hiệu ứng xấu và tắt sau khi hết dính 0,7 giây. Trỏ chuột (điện thoại thì chạm) vào icon mới hiện chữ giải thích. Có 11 loại: Grabbed, Pulled in, Swept, Robbed, Knocked, Slowed, Slippery, Get inside, Keep moving, Starving, Reversed.
- Bài test `boss-bar`: 12 trùm, mọi tinh anh, từng hiệu ứng, và 10 cỡ màn hình không đè lên nhau.

## Đợt 101–105 (23/12, từ 08:40)

**Đợt 101. Mã lưu.** Settings (mở từ màn hình chính) có mục Save code: chép tiến trình thành một đoạn chữ rồi dán qua máy khác, kể cả ván đang đánh dở.
- Dán vào thì cho xem trước xu, tướng, map, thành tựu sẽ thành bao nhiêu, bấm Load mới gộp. Gộp là lấy bản tốt hơn của hai máy nên không mất gì.
- Máy đang có ván riêng thì ván trong mã không tự đè lên, phải tự bật.
- Chép thiếu hay mã bị sửa thì báo hỏng. Mã của người lạ chỉ được mang số và chữ thường, không chèn được gì vào trang.
- Mã đầy đủ kèm một ván giữa trận dài khoảng 3.800 ký tự. Bài test `save-code`.

**Đợt 102. Chiến lợi phẩm trùm (Trophies).** Mỗi trùm giữ một món. Hạ trùm đó một lần thì món của nó bán trong shop mãi mãi, thẻ viền vàng.
- 12 món, mỗi món một lối chơi: Cloud Nine (9 mạng thả 9 lửa cáo), Cold Shoulder (bị đánh thì cả đám đóng băng), Dead Weight (quái dưới 18% máu gục luôn), Lava Lamp (nhả vũng dung nham), Making Waves (sóng đẩy quái, xoá đạn), Birds of a Feather (đạn sượt qua người bay ngược lại), Genie-us Idea (tuyệt chiêu kèm một điều ước), Yolk's on You (quả trứng đỡ nửa đòn), Snap Decision (hàm cá sấu cắn con trâu nhất), Bone to Pick (đòn đầu luôn chí mạng), Heart Attack (hồi máu thì nổ), Puppet Regime (con rối dụ quái).
- Thẻ map có hình món ở góc, chưa hạ trùm thì chỉ thấy bóng. Passport có thêm kệ Trophies. Màn cuối ván báo món mới mở.
- Vừa hạ trùm rồi đi tiếp Endless thì shop kế chắc chắn có món của trùm đó. Daily Tale không có món nào, để mọi người chơi giống nhau.
- Thành tựu mới Trophy Life. Đo bằng bot: mở đủ 12 món mà tỉ lệ thắng ở Danger 2 không đổi đáng kể, vì món hiếm và giá cao hơn đồ thường. Bài test `trophies`.

## Đợt 103: Bạn đồng hành

- **Sir Plus** (hiệp sĩ phát tướng thừa) ghé trước wave 2 và wave 5, mời một trong ba tướng đi cùng bằng ngọc, kể cả tướng chưa mở khoá. Endless thì cứ 5 wave ghé một lần. Daily Tale, Boss Rush và Tall Tales không có.
- Bạn đồng hành tự đi, tự né vùng nổ, tự đánh bằng vũ khí khởi đầu của mình (lên cấp mỗi 3 wave). Bốn vai: Bodyguard (dụ quái), Medic (hồi máu cho mình), Gofer (nhặt ngọc), Ace (đánh đau).
- Gục thì đứng cạnh 1,5 giây để đỡ dậy. Hết wave mà vẫn nằm đó thì về nhà.
- **13 cặp bạn thân**, mỗi tướng đúng một người, đi chung có chiêu riêng: Immortal Support, Family Tree, Axes to Grind, Crit Happens, Undead Heat, Tag Team, Gold Diggers, Rock Stars, Band Together, Spelling Bee, Web of Lies, Time Share, Signs of Trouble. Bảng chi tiết của tướng có ghi bạn thân là ai.
- Ô nhỏ của bạn đồng hành nằm đầu hàng đồ trong shop và lúc tạm dừng, bấm vào để xem. 3 thành tựu: Plus One, Not on My Watch, Better Together.
- Màn Awards và sổ: đầu trang đứng yên khi cuộn, nút quay lại luôn trong tầm tay. Màn thắng không còn dài quá khung khi giành nhiều chiến lợi phẩm.
- Đo bằng bot (Danger 3, 12 cặp, mỗi bên 20 ván): không thuê ai 53%, có bạn thân 62%.

## Đợt 104: Fan Favorite, thằng Bờm có cái quạt mo

- **Tướng thứ 27.** Cứ 2,4 giây cái quạt mo thổi bay đám quái gần nhất. Quái văng trúng con khác thì cả hai cùng đau, đạn địch bay ngược lại.
- **Filthy Richard** (phú ông) ghé trước wave 3, 4, 6, 7 và trước trùm, xin đổi cái quạt đúng thứ tự bài ca dao: ba bò chín trâu, xâu cá mè, bè gỗ lim, con chim đồi mồi, nắm xôi. "No deal" thì quạt to thêm một cỡ (mạnh hơn, rộng hơn, nhanh hơn). Gật đầu thì được của mà quạt nhỏ lại. Riêng nắm xôi thì Bờm cười: vừa được ăn vừa giữ quạt.
- Tài năng: Blowback (thổi cả phía sau), Hot Air (quạt nhanh hơn), Drive a Hard Bargain (lắc đầu cũng có ngọc). Tuyệt chiêu Gone with the Fan.
- Bạn thân là chú Cuội: cặp Leaf It to Me, cứ 5 giây bạn thổi quái ra xa giúp mình. Tổng cộng 14 cặp.
- Thành tựu Not for Sale: lắc đầu tới khi được nắm xôi. Màn chọn tướng xếp lại cho 27 người.
- Đo bằng bot (Danger 3): luôn lắc đầu thắng khoảng 70%, luôn gật đầu khoảng 74%, hai cách chơi ngang nhau.

## Đợt 105: soát lỗi và cân bằng đợt 101–104

Không thêm tính năng.
- **Bạn đồng hành:** cho cả 27 tướng đi làm bạn một lượt. Bắt được Baba Yoga (lồng đèn) đánh mà không được tính công; cặp Spelling Bee cũng vậy. Bảng chi tiết giờ ghi đúng phần trăm sát thương của bạn.
- **Người mới:** ván đầu đời chưa gặp Sir Plus, để làm quen trước đã.
- **Cân bằng:** đo cả 27 tướng ở Danger 3. Tăng nhẹ hai tướng: Seoul Survivor (+10 máu, trống đánh 25 thay vì 21; tỉ lệ thắng từ 22% lên 33%, 64 ván mỗi bên), Paid Piper (bỏ −6 máu, chuột cắn 8 thay vì 7; 64 ván mỗi bên chưa thấy khác rõ).
- **Giao diện:** mã lưu trên điện thoại nằm ngang xếp hai cột, nút Load không còn bị cắt. Nút Main menu ở màn cuối ván hết rớt dòng trên máy 360px.

## Đợt 106: Plot Twist, tướng tiến hoá giữa ván (Sprout, Rebloom, Strumjack, Stillblade)

- Tám tướng có sẵn từ đầu, mỗi tướng có một việc riêng lấy từ chính truyện của mình. Làm xong giữa ván thì đổi hẳn hình dạng và có sức mạnh mới tới hết ván. Tướng mua bằng xu không có (chủ dự án chốt).
- **Sprout, Hot to Trot:** mỗi wave trời gửi xuống một món đồ sắt (ngựa, áo giáp, roi). Nhặt đủ ba thì cưỡi ngựa sắt phun lửa, vết lửa sau lưng rộng và lâu tắt hơn.
- **Rebloom, Queen of Hurts:** sống lại hai lần thì lên hoàng hậu, tám cánh hoa sắc bay quanh người.
- **Strumjack, String Theory:** hạ 120 con đang đóng băng thì dây đàn vàng nối các con bị đóng băng lại, đánh một con là cả dàn cùng đau.
- **Stillblade, Final Cut:** hạ 60 con bằng đòn dồn lực thì mỗi lần rút kiếm chém đứt cả sân làm hai.
- Tiến độ là một icon tròn nhỏ cạnh số ngọc, viền vàng đầy dần, trỏ chuột hay chạm mới hiện chữ. Shop và bảng tạm dừng cũng có ô này; chưa tiến hoá thì chỉ thấy bóng.

## Đợt 107: Plot Twist cho Grudgebeard, Sixshot, Swarmhotep, Mobkey

- **Grudgebeard, Valhalla Back:** hạ 80 con khi dưới nửa máu. Mỗi wave một lần, đáng lẽ gục thì mọc cánh Valkyrie, 4 giây không thể chết và hạ con nào hồi máu con đó.
- **Sixshot, Sixth Sense:** hạ 40 con bằng phát thứ sáu. Phát thứ sáu bắn cùng lúc sáu con.
- **Swarmhotep, Beetlemania:** gọi 120 con bọ hung. Cứ 16 con thì một con bọ hung vàng khổng lồ lăn mặt trời qua sân, nhắm hướng đông quái nhất.
- **Mobkey, Staff Meeting:** phân thân hạ 81 con. Phân thân tan thì gậy như ý khổng lồ nện xuống chỗ đông.

## Đợt 108: thành tựu, Practice và cân bằng cho Plot Twist

- Bảng chi tiết của tướng ghi rõ việc phải làm. Practice có nút bật thử dạng mới, không tính vào thành tựu. Nút Continue, Ghost of Runs Past và con rối của Puppet Regime đều mặc đúng hình mới.
- Boss Rush không có quái nhỏ nên mọi tướng chung một việc: hạ vài trùm. Tall Tales thì tắt.
- Thành tựu Character Development (tiến hoá lần đầu) và Plot Armor (đủ tám tướng).
- Đo bằng bot ở Danger 3 (14–24 ván mỗi tướng): thường tiến hoá ở wave 4–6. Tướng mạnh lên khoảng 10–20 điểm phần trăm. Strumjack ban đầu tiến hoá từ wave 3 và thắng 86%, nên việc phải làm tăng gấp đôi và dây đàn nhẹ tay hơn.
- Bài test `plot-twist`.

## Đợt 109: Split Decision, vũ khí cấp 4 chọn một trong hai kiểu đánh

- Mười hai vũ khí có từ lâu nhất: Conical Hat, Ivory Bamboo, Viking Axe, Golden Staff, Battle Baguette, Katana, Revolver, Golden Scarab, Shuriken, Magic Crossbow, Bamboo Firecracker, Magic Lute. Lên cấp 4 thì chọn một trong hai kiểu, mỗi kiểu đánh khác hẳn chứ không chỉ thêm số.
- Ví dụ Conical Hat: **Brim Reaper** tách đôi ở cuối đường rồi quét về, hoặc **Hard Hat** ba chiếc nón bay quanh người và chặn đạn địch.
- Thẻ chọn hiện ngay khi vừa ghép lên cấp 4. Mỗi thẻ có một cảnh diễn nhỏ đang chạy nên nhìn là hiểu, chữ chỉ một câu. Đổi lại được tới khi vào wave kế. Chưa chọn thì đánh như cũ và ô vũ khí có dấu nhắc.
- Vũ khí cấp thấp hơn ghi trước hai kiểu sẽ có. Practice có nút thử cả hai kiểu.
- Thành tựu Decision Maker và Both Sides of the Story.
- Đo riêng từng kiểu với đám đông và với một con đứng yên: kiểu nào cũng hơn vũ khí thường ở ít nhất một mặt, trừ Hard Hat vì nó đổi sát thương lấy việc chặn đạn. Bot cầm sẵn một vũ khí cấp 4 bất kỳ ở Torii Story, Danger 3 (32 ván mỗi bên): không chọn kiểu 81%, kiểu thứ nhất 84%, kiểu thứ hai 75%, tức là ngang nhau.
- Lên được cấp 4 thường là ở wave 7–9 (bot không hợp thể thì khoảng hai phần ba số ván có), nên trong một ván thường lựa chọn này tới khá muộn. Muốn gặp sớm hơn thì hạ `SP_LV` trong `split.js`.
- Bài test `split-decision`.

## Đợt 110: soát lỗi và cân bằng, không thêm tính năng

- Đòn dài của gậy, nỏ và súng tính góc từ vũ khí nhưng quét từ chân tướng, nên đánh xa bị lệch. Giờ các kiểu đánh theo đường thẳng tự tìm hướng trúng nhiều quái nhất.
- Boss Rush: Plot Twist cần hạ bốn trùm thay vì hai, vì có sớm quá thì gần như tướng nào cũng thắng.
- Swarmhotep: đánh trúng trùm cũng nở ra bọ hung. Trước đó Boss Rush không có quái nhỏ để hạ nên nội tại gần như vô dụng, bot chỉ thắng 13–25%, giờ khoảng 60%.
- Thẻ chọn kiểu nằm ngay dưới tên vũ khí, máy 360×640 không phải cuộn mới thấy.
- Xem lại các màn hình trên 5 cỡ máy, chơi loạn 45 giây và bấm loạn 45 giây: không có lỗi. Tốc độ khung hình không đổi.

## Đợt 111: Bad Company, quái đi theo đội

- Từ wave 3 thỉnh thoảng có một đội quái ghé. Mỗi đội phối hợp một kiểu và có một cách phá riêng, phá được thì cả đội tan, đứng ngơ một lúc và rơi ngọc. Lính trong đội là quái của chính map đang chơi.
  - **Conga Line**: bảy con đội mũ tiệc nối đuôi nhau nhảy vòng quanh bạn, vòng siết dần. Hạ tới khi còn hai con là tan tiệc.
  - **Hot Potato**: bốn con chuyền nhau củ khoai đang cháy rồi ném vào bạn. Hạ đúng con đang cầm thì nó nổ vào cả đám.
  - **Barbershop Quartet**: bốn ca sĩ đứng bốn góc, tiếng hát nối thành lồng rồi khép lại. Hạ hay đóng băng một con là lồng hở.
  - **Wall Street**: ba khiên đi trước, hai tay súng nấp sau. Khiên chỉ đỡ phía trước, vòng ra sau lưng là đánh thẳng được.
  - **Very Important Prey**: heo nhà giàu có bốn vệ sĩ chịu đòn thay. Bắt được trước khi nó về thì trúng lớn.
- Mỗi wave thường có tối đa một đội, kiểu chưa gặp trong ván được ưu tiên. Wave trùm, wave tinh anh, wave nhiệm vụ, Boss Rush và Tall Tales không có.
- Sổ quái có mục Gangs. Practice có thêm đối thủ Gangs, lần lượt đủ năm đội. Luật lạ mới cho Daily Tale: Mob Mentality. Thành tựu Breaking the Band và Gangbuster.
- Bot chơi 128 ván mỗi bên (Danger 2 và 5, bốn map): có đội thắng 64%, không có đội thắng 63%. Một đội trụ được khoảng 3–8 giây.
- Bài test `gangs`. Bài test `practice` chạy bốn cỡ máy cùng lúc nên nhanh hơn ba lần.

## Đợt 112: Encore, màn diễn cuối của trùm

- Từ Danger 4, trùm còn 25% máu thì ngã xuống giả vờ thua. Màn nhung khép lại, khán giả gọi "ENCORE!", rồi trùm quay ra với một màn cuối đổi luật cả sân. Khán giả tiếp sức cho bạn 15% máu trong lúc màn khép.
- Mười hai trùm, mười hai màn:
  - **Nine Lives** (cáo): hai cái bóng giống hệt, cứ vài giây lại tráo chỗ; hạ bóng thì nó nổ.
  - **Thin Ice** (Frost Giant): cả sân trơn trượt, hai cục tuyết lăn tới lui và to dần.
  - **Judgement Day** (Anubis): cán cân nghiêng bên nào thì nửa sân bên đó bị phán.
  - **The Floor Is Lava** (Lava Dragon): dung nham dâng từ mép vào, hai cánh lửa quay quanh tâm.
  - **Bathtub Drain** (Water King): nước xoáy kéo hết vào giữa, vịt và thuyền trôi quanh.
  - **Eye of the Storm** (Feathered Serpent): cả sân là bão, chỉ mắt bão là yên, mà mắt bão thì đi.
  - **Carpet Bombing** (Blue Ifrit): ba tấm thảm bay ngang thành hàng, vừa bay vừa thả.
  - **Shell Game** (Koschei): ba quả trứng tráo nhau, giẫm đúng quả giấu kim thì trùm choáng, giẫm sai thì nổ.
  - **Open Wide** (Old Fiveoars): cả sân là cái miệng, hai hàm răng khép lại chừa một dải ở giữa.
  - **Helping Hands** (Big Boned): hai bàn tay khổng lồ rình trên đầu rồi đập xuống.
  - **Croquet** (Drama Queen): ba con nhím ngắm bằng vạch đỏ rồi lăn thẳng tới.
  - **Duck Crossing** (Teu Much): vịt bơi thành hàng ngang sân, đi qua như qua đường.
- Trong màn cuối trùm đi chậm lại, bớt chiêu thường, quái lính ngưng ra. Đánh nhanh quá thì trùm lì đòn hơn, để ai cũng kịp xem khoảng 10 giây.
- Danger 5 có hai trùm: con còn lại sau cùng mới diễn. Boss Rush và Tall Tales không có Encore. Practice thì luôn có, để tập trước.
- Thanh máu trùm có ngôi sao ở mốc 25%, vào màn cuối thì đổi sang vàng. Sổ quái ghi tên màn cuối của trùm nào đã hạ. Hạ xong được mưa hoa hồng và thêm 15 xu. Thành tựu Curtain Call và Tough Critic.
- Cho 95 đội hình đã tới trùm đánh lại đúng trận đó trên cả 12 map: Danger 4 thắng 94% không có Encore, 86% có Encore. Trận trùm dài từ khoảng 6 giây lên khoảng 18 giây.
- Bài test `encore`.

## Đợt 113: Split Decision cho 12 vũ khí nữa

- Thunder Hammer, Paper Lantern, Chakram, Rolling Durian, Mom's Flip-Flop, Sun Mirror, Boomerang, Harpoon, Bolas, Thunder Kite, Pizza Disc và Snow Globe lên cấp 4 cũng chọn một trong hai kiểu đánh. Vậy là 24 vũ khí, 48 kiểu.
- Vài kiểu đáng thử:
  - **Current Affairs** (búa): giăng dây điện nối các con quái, con nào chạm dây cũng giật.
  - **Firewall** (đèn lồng): bức tường lửa đi ngang sân.
  - **Durian Durian** (sầu riêng): trúng là tách đôi, rồi tách đôi lần nữa.
  - **Grounded** (dép): chiếc dép khổng lồ rơi từ trời xuống.
  - **Lighthouse Party** (gương): một tia nắng quét trọn vòng quanh người như hải đăng.
  - **Fit to Be Tied** (bolas): trói mấy con vào nhau, đánh một con thì mấy con kia cũng đau.
  - **Leftovers** (pizza): miếng bánh nằm lại trên sân, con nào giẫm vào thì bị cắn.
  - **Cold Shoulder** (quả cầu tuyết): vòng sương quanh người, lại gần lâu thì đóng băng.
- Cảnh diễn trên thẻ vẽ được thêm tia sáng, dây điện, dây thừng và sét.
- Các đòn ném vòng của đợt này tự ném đón đầu quái đang đi tới.
- Bot cầm sẵn một trong 12 món này ở Torii Story, Danger 3 (48 ván mỗi bên): không chọn kiểu 77%, kiểu thứ nhất 81%, kiểu thứ hai 86%.

## Đợt 114: Hand-Me-Downs và Double Act

- **Hand-Me-Downs.** Đang có bạn đồng hành thì bảng vũ khí trong shop có nút Give. Bạn cầm thêm được hai món, giữ nguyên cấp, sticker và kiểu đánh. Cùng hệ với món tủ của bạn (có trái tim nhỏ) thì đánh đủ sức, khác hệ thì 70%. Trùng món cùng cấp thì ghép luôn.
- Chạm vào ô của bạn đồng hành để xem và lấy lại. Bạn về nhà hoặc đổi người khác thì đồ trả về túi, túi đầy thì ghép, không ghép được thì bán.
- **Double Act.** Mỗi wave một lần, tuyệt chiêu của mình kéo bạn vào diễn chung. Nút tuyệt chiêu có hình bạn ở góc là đang sẵn sàng.
- **14 cặp bạn thân, 14 màn riêng**: Ride or Die (ba con ngựa sắt), Root Canal (rễ cây trói đám đông), Split the Bill (cây rìu bổ đôi sân), Cut to the Chase, Graveyard Shift (quái ngã xuống hoá dơi), Falls Count Anywhere, Golden Opportunity, Rock and Roll (tảng đá dội khắp sân), Battle of the Bands, Stew Be Continued (cái vạc hút quái), Pulling Strings (giật dây quái lên rồi thả), Daylight Savings (ngưng thời gian, sát thương dồn lại trả một lần), Leaf Blower (lốc lá), Zodiac Attack (đủ mười hai con giáp chạy qua, có con mèo).
- Không phải bạn thân thì diễn theo vai: Body Double, Second Opinion, Fetch Quest, Show-Off.
- Thành tựu Take This và Dynamic Duo. Bảng nút của vũ khí khi có bốn nút thì xếp hai hàng cho khỏi tràn chữ.


## Đợt 115: soát lỗi và cân bằng đợt 111–114

Không thêm gì mới.
- Lấy 94 ván đang dở (có cả giữa trận) từ bản đợt 110 mở bằng bản mới: ván nào cũng chơi tiếp được.
- 48 trận trùm Danger 4–5 có đủ thứ cùng lúc (đội quái, bạn đồng hành cầm đồ cấp 4, tuyệt chiêu đôi, Encore), cứ vài giây lưu rồi dựng lại: không lỗi. Bài `mixed-fights` giữ lại việc này.
- Đo 12 cặp tướng và map, bản cũ so với bản mới: Danger 0 85% → 79%, Danger 1 74% → 81%, Danger 3 60% → 72%, Danger 5 71% → 54%. Danger 5 khó hơn là đúng ý, vì từ Danger 4 trùm có màn Encore.
- Thời gian vẽ một khung hình lúc đông nhất vẫn như bản cũ (khoảng 9 ms).

## Đợt 116: The Missing Pages (chế độ truyện)

- **Nút Story ở màn hình chính.** Có ai đó đang xoá các truyện cổ. 12 chương ngắn trên 12 map cũ, mỗi chương hai cảnh, chừng vài phút. Xong chương này mới mở chương sau. Trang chưa tìm được thì trắng bệch, tìm được thì tranh tô màu lại.
- **Mỗi chương một tướng khách mời**, chưa mở khoá cũng chơi được; muốn dùng tướng của mình thì chọn trong hàng hình. Đồ được phát sẵn, không cần cày từ đầu.
- **Sáu loại cảnh, không có đồng hồ**, làm xong việc mới qua:
  - *Loose Pages*: bắt những tờ giấy bay trước khi mọt sách ăn mất.
  - *Spelling Bee*: giẫm lên các chữ cái đúng thứ tự, sai thì chữ đó hoá thành con Typo.
  - *Fill in the Blank*: đứng cạnh bản phác cho tới khi vẽ xong, rồi nó đánh giúp.
  - *Whiteout*: dụ quái vào đường quét của cục tẩy khổng lồ.
  - *Cast Away*: dắt các nhân vật bị lạc về quyển sách giữa sân.
  - *Book Wyrm*: con sâu sách biết lặn xuống rồi trồi lên dưới chân.
  - Chương 4, 8, 12 kết thúc bằng trùm của map.
- **Rough Draft.** Trong truyện có con quái chỉ mới phác thảo: hạ lần đầu thì nó hiện nguyên hình đánh tiếp.
- Ba quái mới: Typo, Bookworm, Book Wyrm. Thành tựu Turn the Page và By the Book.
- Ở lì một cảnh quá 70 giây thì quái thôi rơi ngọc, để không cày được.
- Truyện không tính vào kỷ lục hay tiến hoá, nên chế độ chính không đổi. Hạ trùm map trong truyện thì vẫn được ghi nhận như ở Tall Tales (chiến lợi phẩm, thành tựu, mở map kế).
- Bot chơi tướng khách mời: ba chương đầu 90–100%, giữa truyện 70–95%, bốn chương cuối 65–80%.
- Đổi tên hai tuyệt chiêu đôi bị trùng với tên khác: Golden Opportunity, Fetch Quest.

## Đợt 117: The Editor (trùm cuối của truyện)

- **Chương "The End"** mở ra khi tìm đủ 12 trang. Ngồi trên trang cuối là The Editor, người đã xoá hết các truyện: mũ xanh toà soạn, cục tẩy khổng lồ, bút đỏ. Không thêm map, chương này diễn trên sân đầu tiên, bị tẩy trắng.
- **Chiêu riêng**: gạch ba đường bút đỏ theo chân, khoanh tròn chỗ đang đứng, tẩy ngang sân (tẩy trúng ông ta thì ông ta cũng đau), gọi một bầy Typo.
- **Cut!** Ông ta gạch bỏ một vũ khí. Nó rơi ra sân, chạy tới nhặt lại hoặc đợi 14 giây là dùng được tiếp.
- **Blank page!** Còn một phần ba máu thì ông ta xoá trắng cả sân và lật trang ba lần, mỗi lần chỉ chừa một dải tô xanh.
- **Nobody cuts our scene!** Sau đó mười hai tướng khách mời chạy vào từng người, mỗi người đánh một đòn kèm một câu, màu của sân trở lại dần.
- Thắng thì có màn cả đoàn ra chào.
- Chiến lợi phẩm thứ 13, *Rub It In*: cứ 9 giây một cục tẩy của riêng bạn quét qua chỗ đông quái nhất, dùng được ở mọi chế độ. Thành tựu Final Edit.
- Bot thắng khoảng 75% (từ 50% tới 100% tuỳ tướng).

## Đợt 118: Holiday Spirits (dịp lễ theo ngày thật)

- **Tám dịp lễ** tự tới theo ngày trên máy: Lunar New Year, Valentine's Day, April Fools' Day, Mid-Autumn, Halloween, Day of the Dead, Christmas, New Year's Eve. Sân treo đèn, có tuyết hay lá rơi lất phất, một phần quái đội mũ, cả đoàn ở màn hình chính cũng đội mũ.
- **Giữa wave có một trò nhỏ**, mỗi dịp một kiểu: múa cùng Ông Địa trong vòng pháo, nhặt tên của Cupid để quái mê mình, đạp gối xì hơi (có cái biết né), tìm đèn lồng đúng hình, đá quả bí khổng lồ vào đám đông, thắp nến dẫn anh nhạc công xương về nhà, mở quà ông già Noel thả xuống (hộp có mắt thì cắn), châm pháo hoa trước giờ giao thừa. Không chơi cũng không sao, chỉ mất phần thưởng.
- **Tám cái mũ**: xong trò của một dịp ba lần thì được cái mũ, đội quanh năm cho mọi tướng. Chỉ để đẹp, không cộng chỉ số; đang mặc mũ giáp thì mũ giáp hiện trước.
- **Bảng Holidays** (cái mũ nhỏ góc trên bên trái màn hình chính): xem ngày, đội mũ, tắt không khí lễ, hoặc bỏ 40 xu mở tiệc cho ván kế tiếp ngoài dịp lễ.
- Chỉ có ở ván thường và Endless. Daily Tale, Boss Rush, Tall Tales và truyện giữ nguyên.
- Hai thành tựu: Party Animal, Hat Trick.
- Đo ở Danger 3, 40 ván mỗi dịp: tỉ lệ thắng khoảng 68–83%, không có lễ 75%. Bot chơi xong trò được 80–100%, riêng quả bí ngô khoảng 45% (bot không biết ngắm).
- Sửa: nút Tales tràn chữ 6 px ở khung rộng 645; tướng hàng dưới ở màn hình chính bị cắt chân ở khung rộng 640–930; tuyệt chiêu đôi Stew Be Continued báo lỗi vẽ ở khoảnh khắc đầu tiên.

## Đợt 119: Home and Away (map hợp, map kỵ)

- Chế độ riêng, nằm ở tab **Tour** trong bảng Tales. Ván thường, Endless, Daily Tale, Boss Rush, Tall Tales và truyện không đổi gì.
- **Mỗi tướng có 4 map hợp và 4 map kỵ**, mỗi map một lý do và một chỉ số riêng: Swarmhotep về Cursed Sands thì thêm 20% máu, xuống Splash Hit thì mất 3 giáp vì băng quấn bung ra. Tất cả 216 cặp.
- **Năm chặng**, mỗi chặng hai wave, chặng cuối là trùm. Trước mỗi chặng chọn 1 trong 3 map: sân nhà, trung lập, sân khách. Sân khách trả gấp đôi xu sân nhà và cho 3 sao thay vì 1. Độ khó đi theo chặng, không theo map, nên map nào cũng chọn được từ đầu.
- **Khán giả đứng quanh sân.** Sân nhà ném tim và ngọc. Sân khách ném cà chua (có vòng báo trước); hạ đủ quái, hoặc đánh trùm còn nửa máu, thì họ đổi phe: hết bị trừ chỉ số và quay ra ném quà.
- Trong trận chỉ có một icon nhỏ cạnh số ngọc, trỏ chuột hoặc chạm vào mới hiện chữ.
- Kỷ lục sao theo từng tướng, sao mới nào cũng ra xu. Ba thành tựu: Frequent Flyer Smiles, World Tour, Tomato Harvest.
- Đo ở Danger 3, 8 tướng, 14 ván mỗi loại: luôn chọn sân nhà thắng 80%, trung lập 79%, sân khách 70%.

## Đợt 120: Soát tổng đợt 111–119

Không thêm tính năng. Đi lại 21 màn hình ở 5 cỡ máy, mở ván lưu của bản đợt 110, lưu rồi dựng lại giữa trận 80 lần qua cả tám dịp lễ, 48 trận trùm Danger 4–5 có bạn đồng hành.

- Sửa: tab *Tall Tales* bị xuống dòng trong bảng Today trên máy tính.
- Sửa: nhãn thưởng của *Grudge Match* đè lên tên trên điện thoại.
- Sửa: ảnh Floating Market và Bronze Drum bị cắt mất con trùm trên thẻ chọn chặng khi cầm ngang điện thoại.
- Sửa: hàng nút Danger của Tour tràn ra ngoài ở màn hình rất hẹp.
- Dấu ✕ đóng bảng giờ cùng một kiểu ở mọi bảng. Dòng ghi chú trong bảng Holidays được canh giữa.
- **Spin Doctor** trâu hơn (+10 máu), tơ dài hơn một chút và vòng tơ đau hơn: thắng 50% lên 62% ở Danger 3. **Seoul Survivor** thêm 8 máu: 52% lên 70%.
- Hai bài kiểm tra có lúc báo sai: Encore tính nhầm đòn của quái thường, kho hình thì xoá nhầm hình đang cất dở. Đã thử riêng từng cảnh, game không có lỗi ở hai chỗ này, nên chỉ sửa bài kiểm tra.
- Đo cả 27 tướng: bot thắng trung bình 84% ở mức thường, 66% ở Danger 3, 54% ở Danger 5. Khó nhất là Splash Hit và Toadstool Woods, dễ nhất là Bronze Drum.
- Tốc độ vẽ ngang bản đợt 110, chế độ Tour có khán giả cũng không nặng hơn.

## Đợt 121: Ra chiêu mượt hơn

Không thêm tính năng. Đo từng tuyệt chiêu của 27 tướng trên máy yếu (giả lập CPU chậm ba lần), tìm chỗ khựng rồi sửa từng chỗ.

- **Hình to của tuyệt chiêu được nặn sẵn** trong shop và đầu wave, mỗi khung một hình. Trước đây bấm chiêu mới bắt đầu nặn, có tướng phải nặn 30–70 hình giữa lúc đang đánh.
- **Hình nhuộm màu** (quái chớp trắng, dính băng, dính độc) mỗi khung chỉ làm thêm hai cái, còn lại khung sau làm tiếp.
- **Số sát thương** ghép từ dải chữ số vẽ sẵn thay vì viền từng con số mỗi khung. Đánh trúng một con liên tục thì cộng dồn vào một con số, đỡ rối mắt.
- **Hạt bụi, tia lửa** nhẹ hơn. Máy đang chậm thì game tự bớt hạt và bớt số, hết chậm thì trả lại.
- **Không còn khung hình đứng im.** Lúc ra chiêu và lúc chí mạng, sân chạy rất chậm rồi nhanh dần lên thay vì dừng hẳn. Dải tên chiêu dựng sẵn nên hiện ra không giật.
- Thời gian một khung hình lúc ra chiêu (mức xấu nhất trong 20 khung), trước và sau: Rule of Thumb 116 còn 72 ms, Rip Van Wrinkle 133 còn 62, Seoul Survivor 84 còn 51, Fan Favorite 107 còn 78, Mount Goodwill 93 còn 78. Đây là trình duyệt giả lập không có card hình, máy thật nhanh hơn nhiều.

## Đợt 122: Open Secrets

Ý của chủ dự án: tiến trình ẩn kiểu "secret achievement", mở được thì có một loại tiền mới.

- **20 thành tựu bí mật**, nằm ở tab mới trong Book. Khi chưa tìm ra bí mật nào thì tab chỉ ghi *???*; tìm ra cái đầu tiên mới đổi thành *Secrets*.
- Bí mật chưa tìm ra chỉ hiện **một câu đồn** (*"It is polite to knock before you come in. Seven times."*). Ai bí quá thì trả 40 xu để biết phải làm gì.
- Bí mật rải ở khắp nơi: gõ vào tên game, chọc một tướng ở lửa trại tới khi nổi quạu, vuốt ve thú cưng, chơi lúc 1–4 giờ sáng, dừng trận trùm cho đi vệ sinh, tiêu đúng về 0 ngọc, chạy trọn một vòng quanh tường, đánh wave không vũ khí, hạ trùm lúc còn 3 máu...
- **Hush Money** (đồng xu tím khoá miệng): chỉ kiếm được từ bí mật, dễ 1, vừa 2, khó 3. Dùng cho đợt 123.
- Bán được vũ khí cuối cùng (phải bấm hai lần) để đi tìm bí mật *Look, No Hands*.
- Thành tựu thứ 103: *Loose Lips*, tìm ra 8 bí mật.

## Đợt 123: Moonlighting

Tính năng mới mà Hush Money mua được. Không thêm tướng: tám tướng cũ có thêm **nghề tay trái**, mỗi nghề là một lối chơi khác hẳn, với hình, nội tại và ba tài năng riêng.

- **Pest Side Story** (Paid Piper, diệt chuột): ném bẫy phô mai, quái bỏ mình chạy tới gặm rồi bẫy sập.
- **Downward Crone** (Baba Yoga, dạy yoga): hít vào kéo cả đám lại, thở ra thổi bay. Đứng yên thì hút mạnh hơn.
- **Dr. Acula** (Count Snackula, nha sĩ): nhặt răng quái rơi, đủ 8 cái thì ghép thành hàm răng khổng lồ tự đi táp.
- **Roll Model** (Sisyphew, vua bowling): lăn bóng theo làn đông nhất, đổ 7 con là Strike.
- **Puppet Regime** (Pinocchi-Oh-No, múa rối): buộc dây con quái dữ nhất rồi quay nó như quả tạ.
- **Seoul Food** (Seoul Survivor, giao đồ ăn): chạy tới địa chỉ kịp giờ thì đồ ăn nổ như bom, giao liên tục thì đánh nhanh dần.
- **Rip Van Twinkle** (Rip Van Wrinkle, bảo vệ ca đêm): cầm đèn pin, quái trong vùng sáng bị cháy, chậm và ăn đòn nặng hơn 25%.
- **Audit Man Out** (Robin Hoodwink, thu thuế): con dấu khổng lồ nện xuống, càng để dành nhiều ngọc càng đau.
- Ba tuyệt chiêu mới đi kèm: *Perfect Game*, *The Whole Cast*, *Rush Order*.
- Tìm ra bí mật đầu tiên thì mới thấy nút **Night job** cạnh Pets. Mua một lần, bật tắt lúc nào cũng được. Thử trước được trong Practice. Trang Secrets có hàng tám nghề.
- Dùng ở ván thường, Endless, Boss Rush và Home and Away; Daily Tale, Tall Tales và truyện thì không, để ai cũng chơi như nhau.
- Đo ở Danger 3 trên ba map khó: tám tướng bình thường thắng 48%, đi làm nghề tay trái thắng 48%.
- Thành tựu thứ 104: *Side Hustle*, thắng bằng 3 nghề khác nhau.
- Sửa: hàng tab trong Book tràn ra ngoài ở khung rộng chừng 645px.

## Đợt 124: Off the Map

Mỗi map giấu một cánh cửa. Làm đúng một việc nhỏ trên sân thì cửa hiện ra; bước vào là một căn phòng riêng có chủ nhà và một trò chơi.

| Map | Chủ nhà | Trò chơi |
|---|---|---|
| Bronze Drum | Beak Drop (chim Lạc) | Drum Roll, Please: nghe trống rồi đi lại đúng thứ tự |
| Frozen Fjord | Snorri Snorelson (troll) | Let Sleeping Trolls Lie: trộm phô mai, ông mở mắt thì đứng im |
| Cursed Sands | Sphinx Twice (nhân sư) | The Cup Final: nhìn ba cái hũ tráo chỗ |
| Dragon Crater | Little Smolder (rồng con) | Egg Drop Coop: đỡ trứng, né lửa |
| Storm Lagoon | Davy Jeans (bạch tuộc) | Plank You Very Much: ván giẫm lên là chìm |
| Sky Temple | Ask-a-Lotl (kỳ giông) | Hoop Dreams: chạy qua từng vòng |
| Sesame Vault | Genie Pig (chuột lang) | Déjà Vase: lật hũ tìm cặp |
| Toadstool Woods | Hedge Fund Manager (nhím) | Mole Money, Mole Problems: đập chuột chũi |
| Floating Market | Auntie Cipation (dì bán hàng) | Crab, Gourd, Fish: bầu cua |
| Torii Story | Fox Populi (cáo) | Spot the Faux: tìm con cáo thật giữa sáu bức tượng |
| Checkmate Court | Grin Reaper (mèo Cheshire) | Paint It Red: giành ô với con mèo |
| Splash Hit | Stan Dinn (rối đóng thế) | Break a Leg: chạy đúng hướng mũi tên |

- Trong phòng không mất máu, không cần vũ khí. Trận bên ngoài đứng đợi, ra là đánh tiếp y nguyên. Thắng được một món đồ và ngọc, thua vẫn được ít ngọc. Đẩy cửa hoặc bấm *Leave the room* là ra.
- Tìm ra một cửa được 1 Hush Money, thắng trò đó lần đầu được thêm 1. Cả 12 cửa là 24.
- Trang Secrets có hàng **Back doors**: cửa chưa tìm ra thì chỉ có câu đồn, tìm ra rồi thì chơi lại cho vui lúc nào cũng được.
- Mỗi ván gặp nhiều nhất một cửa, chỉ ở ván thường và Endless, không ở wave trùm hay wave có việc.
- Thoát game giữa phòng rồi vào lại thì vẫn ở đúng chỗ đang chơi.
- Thành tựu thứ 105: *Open Door Policy*, thắng 6 trò.

## Đợt 125: The Other Side

Truyện The Missing Pages kể lại từ phía trùm. Người chơi **điều khiển chính con trùm**, đuổi dân làng vác chĩa rồi đánh nhau với tướng của trang đó.

- Mười hai trang và một trang cuối. Thắng một trang bằng tướng, rồi trả 1 Hush Money là được nghe trùm kể lại. Xong cả mười hai trang và The End thì mở *The Editor's Cut*.
- Mười ba lối đánh, không ai cầm vũ khí, không ai giống ai:

| Trùm | Lối đánh | Tuyệt chiêu |
|---|---|---|
| Nine-Tailed Fox | chín đuôi là chín đốm lửa, chạy thì mau cháy lại | Nine Tales |
| Frost Giant | cứ vài bước là giậm một cái, cú thứ tư đóng băng cả đám | Ice Age |
| Anubis | quơ gậy, ai ngã thì dậy làm xác ướp cho ông | Judgment Day |
| Lava Dragon | phun lửa phía trước, đầy bụng thì ợ ra bốn phía | Hot Flash |
| Water King | đẩy sóng, đập vào mép sân đau gấp đôi | High Tide |
| Kosch the Deathless | rất dễ chết, nhưng có ba mạng và mạng nào cũng nổ | Bone Appetit |
| Blue Ifrit | ba điều ước luân phiên: nắm đấm, giông, vàng rơi | All of the Above |
| Feathered Serpent | đuôi dài theo sau, khoanh thành vòng là dính cả đám | Full Circle |
| Old Fiveoars | ngoạm một người, quay làm chuỳ rồi ném đi | Snap Judgment |
| Big Boned | hai bàn tay vỗ vào chỗ đông nhất | Slow Clap |
| Drama Queen | bốn lính bài đỡ đòn thay, lâu lâu xử một cái đầu | House of Cards |
| Teu Much | cột hai người lại rồi giật cho đụng đầu | Pull Yourselves Together |
| The Editor | bút đỏ khoanh ai gạch người đó, cục tẩy quét ngang sân | Final Cut |

- Mỗi trùm có ba tài năng, chọn một giữa hai cảnh (có Skip). Không shop, không ngọc.
- Ba loại cảnh: *Pitchforks* (đuổi dân làng), *Five-Finger Discount* (các tướng khác vào trộm đồ, bắt lại trước khi họ ra tới mép sân, mất món nào đau lòng món đó), *Bust-Up* (đập tượng của tướng, tượng còn thì dân làng còn gan). Cảnh sau luôn là *Hero Complex*: tay đôi với tướng của trang, mỗi tướng một chiêu báo trước, còn nửa máu thì ra chiêu dày hơn.
- Trang cuối có hai cảnh riêng: *Take It Back* (tự xoá các dấu gạch đỏ) và *Author's Note* (cả mười hai tướng tới nói chuyện, ba người một lượt).
- Dân làng có bốn kiểu: người cầm chĩa, người ném cà chua, hiệp sĩ bìa cứng, người rao gọi thêm bạn. Không ai chết, họ bỏ chạy và la.
- Hai thành tựu mới: *Both Sides Now* (6 trang) và *Sympathy for the Devil* (The Editor's Cut).
- Bot thắng 55–100% mỗi trang.
- `fuzz` và `monkey` giờ chơi thử cả phe trùm. Bài mới: `flipside`.

## Đợt 126: giao diện mới

Không thêm trò mới, chỉ làm cho tìm và bấm dễ hơn. Mọi màn dưới đây nằm gọn trong một khung hình, không phải cuộn.

- **Màn chính** có một kệ năm chế độ: Story, Today, Tall Tales, On Tour, Boss Rush. Mỗi ô là một bức tranh kèm tiến độ. Trước đây ba trong năm chế độ này nằm giấu sau tab của bảng khác.
- **Chọn map** vẽ lại hẳn: trên là cảnh lớn với tướng của mình đứng trước trùm, kèm tên, luật của map, quái sống ở đó, đã thắng chưa, đã lấy chiến lợi phẩm chưa. Dưới là 12 ô nhỏ, rồi độ khó, rồi Play. Bấm ô thì đổi cảnh, bấm Play mới vào trận.
- **Boss Rush** có bảng riêng: đủ mặt trùm theo thứ tự, trùm đã qua thì sáng, chọn tướng ngay tại chỗ.
- **Book**: bảy tab bằng hình, tên và số đã tìm được nằm trên đầu trang.
- **Cuối ván** có thanh *sắp mở được gì*: tướng hoặc map rẻ nhất còn khoá và còn thiếu bao nhiêu xu. Bấm vào thì tới đúng chỗ đó.
- Hàng mới trong shop được chia ra như chia bài. Người tắt chuyển động thì không thấy.
- Cầm ngang điện thoại, thông báo thành tựu ở màn cuối ván không còn che chữ Victory.
- **Mở màn nhanh hơn.** Book, Awards, Bestiary vẽ cả trăm hình một lượt nên lần đầu mở bị khựng. Giờ hình hiện dần, cái đang nhìn thấy vẽ trước. Đo với máy giả lập chậm bốn lần:

| Màn | Trước | Sau |
|---|---|---|
| Chọn map | 830 ms | 125 ms |
| Bestiary | 740 ms | 75 ms |
| Awards | 690 ms | 315 ms |
| Book | 600 ms | 90 ms |
| Chọn tướng | 320 ms | 115 ms |

- Tay cầm: bấm A lần nữa vào map đang chọn là vào trận.
- Bỏ được khoảng 12 KB CSS cũ. Bài mới: `home-shelf`; `widths` soi thêm các màn mới.

## Đợt 127: cân bằng lại tướng và quái

Không thêm gì mới. Bot chơi hơn 3.500 ván với cả 27 tướng trên 12 map để tìm chỗ lệch, sửa, rồi đo lại.

**Đường dốc độ khó.** Trước đây phần khó thêm của map và của Danger đổ xuống ngay từ wave 1, lúc người chơi mới có một hai món. Ở Danger 3, gần một nửa số ván thua là chết ở wave 3–4; qua được chỗ đó thì về sau lại nhẹ. Giờ phần khó thêm chỉ tính một nửa ở wave 1, đủ ở wave 5, và vượt mức cũ ở wave 6–8. Wave 8, wave cuối trước trùm, đông thêm 20%. Trùm của ván thường nhiều hơn 30% máu, vì trước đó bot hạ trùm chỉ trong khoảng 10 giây. Boss Rush, Tall Tales, truyện và Home and Away giữ thang riêng, không đổi.

Bù lại, ở ván thường mỗi bậc Danger cộng thêm nhiều máu và sát thương hơn cho quái, để Danger 3 không bị nhẹ đi gần bằng mức thường.

| Bot thắng (324 ván mỗi mức) | Trước | Sau |
|---|---|---|
| Mức thường | 84% (đợt 120) | 82% |
| Danger 3 | 60% | 67% |
| Danger 5 | 54% (đợt 120) | 53% |
| Danger 3, ván chết ngay ở wave 3–4 | 19% | 8% |
| Danger 3, từ map khó nhất tới map dễ nhất (trừ Bronze Drum) | 41–80% | 58–78% |

**Quái.** Quả bí Jack-o'-lantern một mình gây 17% tổng sát thương vì nổ ra sáu tia lửa ngay sát người. Tia lửa nhẹ đi, ở wave 1–4 chỉ có bốn tia, và hướng tia đổi mỗi lần. Mô tả của nó cũng nói rõ là nó nổ. Dokkaebi ra từ wave 5 thay vì wave 4, vì wave 4 đã có tinh anh. Trùm của Sky Temple đánh nhẹ hơn một chút.

**Tướng.** Chỉ nâng những người đuối, không ai bị giảm:

- Robbin' Hood: mũi tên vàng mỗi 5 ngọc (trước là 6), mạnh hơn, thêm sát thương.
- Rule of Thumb: thêm máu và giáp. Bí bị giẫm bẹp thì không nổ vào mặt người cưỡi nữa.
- Fan Favorite: gió mạnh hơn, chỉ còn −5% sát thương vũ khí, thêm máu.
- Paid Piper: chỉ còn −6% sát thương, chuột cắn đau hơn.
- Pinocchi-Oh-No: mũi dài nhanh hơn, đâm đau hơn, thêm giáp.
- Sisyphew, Swarmhotep: thêm máu; tảng đá nặng đòn hơn. Gorgonna: thêm sát thương, mảnh đá văng đau hơn.

**Sửa lỗi.** Kẻ trộm trong chum bị treo Wanted thì bỏ chạy mà vẫn vẽ là cái chum, nhìn như chum tự trượt. Giờ nó nhảy ra rồi mới chạy.

Bài mới: `balance` kiểm đường dốc, máu trùm, tia lửa, và mọi con số trong mô tả tướng phải khớp số thật. Sửa ba bài hay báo sai (`armor`, `map-vault`, và `secrets` cứ chạy lúc 1–4 giờ sáng là hỏng).

## Đợt 128: Trùm dịch chuyển cho thấy đường

Chủ dự án thấy trùm đang đứng chỗ này bỗng biến mất rồi hiện ra chỗ khác, không biết là lỗi hay tính năng. Đó là chiêu dịch chuyển của ba trùm: Anubis, Blue Ifrit và Koschei. Nhưng nó nhảy chỗ trong đúng một khung hình, không báo trước, và chỗ hiện ra có thể nằm ngoài màn hình điện thoại.

Giờ chiêu này có ba khúc, dài khoảng một giây rưỡi: tan ra tại chỗ, chạy sang chỗ mới, rồi hiện lại và bắn một vòng 12 viên như cũ. Trong lúc đó một vòng tròn trên đất báo chỗ trùm sắp hiện, 12 vạch quanh vòng là hướng đạn sẽ bay.

- **Anubis** chìm xuống hố cát, bơi ngầm chỉ ló đôi tai với đầu gậy, rồi trồi lên.
- **Blue Ifrit** bị hút vào cây đèn, cây đèn bay qua đầu, rồi thần đèn phun ra.
- **Koschei** sụm thành đống xương, cái sọ đội vương miện lăn đi trước, mấy khúc xương nhảy theo sau, rồi ráp lại.

Lúc tan và lúc hiện vẫn đánh trúng trùm được, chỉ lúc đang chạy thì không. Chỗ hiện ra luôn nằm trong màn hình, không sát người chơi, và né hai góc dưới vì ở đó có nút tuyệt chiêu. Màn Encore cũng dùng cách chọn chỗ này. Máy bật giảm chuyển động thì trùm chỉ mờ đi rồi hiện lại.

Bài mới: `teleport` kiểm không có cú nhảy nào, chỗ hiện ra ở bảy cỡ màn hình, thoát ra vào lại giữa chừng, bị đóng băng, bị hạ, và Encore cắt ngang.

## Đợt 129: Nhìn là biết tướng nào có nghề tay trái

Chủ dự án thấy ở màn chọn tướng chỉ mỗi Robbin' Hood có nút Night job. Không phải lỗi: tám tướng có nghề, nhưng nút chỉ hiện ở tướng đã mở, mà bảy tướng kia đang khóa.

- Tướng chưa mở cũng hiện nút **Night job**, nền tối và có ổ khóa. Bấm vào đọc được nghề đó chơi ra sao, và dòng cuối nói phải mở tướng trước, nghề giá bao nhiêu Hush Money.
- Chưa tìm ra bí mật nào thì vẫn chưa thấy nút, như cũ.
- Sửa: điện thoại nằm ngang màn hình thấp (cao 360), tên vũ khí của Paid Piper dài nên rớt xuống dòng, đẩy tên tướng chui dưới tiêu đề.

## Đợt 130: Tủ huy hiệu, ghim, và quyển Book mới

Chủ dự án chọn hướng này sau khi bỏ ba ý tưởng khác: mở rộng Book và Awards.

**Awards thành tủ huy hiệu.** 153 huy hiệu xếp trên bảy kệ (trùm, tướng, vũ khí, map, chế độ, sưu tầm, thử thách). Trên màn chỉ có hình nhỏ, bấm vào mới hiện chữ. 107 thành tựu cũ giữ nguyên, xu đã nhận còn đủ. Thêm 46 cái mới thưởng cho lối chơi lạ: qua wave mà không quái nào tới gần (Social Distancing), thắng mà không nhặt tim, thắng với năm món đồ trở xuống, hạ trùm rồi gục cùng lúc (Photo Finish). 99 huy hiệu có ba bậc đồng, bạc, vàng; với trùm thì là hạ được, hạ ở Danger 3, hạ mà không trúng đòn nào.

**Pin It to Win It.** Ghim tối đa ba huy hiệu đã nhận lên tướng, mỗi cái cho một sức mạnh nhỏ, bậc cao thì mạnh hơn. Có 25 sức mạnh, hai cái giống nhau không cộng dồn. Ghim từ Awards, từ bảng chi tiết của huy hiệu, hoặc từ nút Pins ở màn chọn tướng. Không có tác dụng trong Daily Tale, Tall Tales, truyện, Practice và khi đóng vai trùm.

**Book có bìa và 11 trang.** Bìa cho biết đã đầy bao nhiêu phần trăm và ba huy hiệu gần xong nhất. Bốn trang mới:

- **Heroes**: tích xưa của 27 tướng, số wave, số quái, wave xa nhất, Plot Twist và Night job.
- **Weapons**: 54 món xếp theo hệ, hạ được bao nhiêu quái, từng lên cấp mấy.
- **Items**: đồ đã dùng. Đếm từ bản này trở đi, nên món dùng trước đây vẫn còn tối.
- **Strangers**: người lạ đã gặp, câu cửa miệng và chuyện thật phía sau.

**Sổ quái có cấp.** Hạ 10 con thì biết điểm yếu, 100 con thì đọc được chuyện, 1.000 con thì thẻ hoá vàng. Trùm, tinh anh và quái của truyện cần ít hơn. Số đã hạ từ trước được tính luôn.

**Quà trọn trang.** Đầy nửa trang được 60 xu, đầy cả trang được một món không mua được: chín bộ trang phục mặc được cho mọi tướng (Mad Science, Museum Piece, Full Metal, Bubblegum, Postcard, Incognito, First Edition, Blueprint, Ghosted) và hai thú cưng. Emotional Support Zombie ôm một con quái cho nó đứng im hai giây. Carry-On là cái vali biết cắn.

**Đo bằng bot** ở Danger 5, map Cursed Sands, bốn tướng: không ghim thắng 84% (160 ván), ghim vàng ba món sát thương, tốc độ đánh, đỡ đòn đầu wave thắng 88% (160 ván), đổi món đỡ đòn thành máu thì 81% (160 ván). Chênh lệch nằm trong khoảng bot tự dao động, nên giữ nguyên con số. Mốc của các huy hiệu cũng lấy từ số bot đo được, ví dụ hạ trùm trong 30, 15 và 8 giây.

**Sửa kèm.** Bảng Pets, Outfits và Campfire cuộn bên trong, nút đóng luôn nằm yên; trước đây danh sách dài thì cả bảng trôi khỏi màn hình điện thoại.

Bài mới: `round-130`. Sửa sáu bài cũ theo màn Awards và Book mới.

## Đợt 131: Rumor, Tale, Legend, Myth

Ý của chủ dự án: thêm độ hiếm cho vũ khí, sticker, giáp và nhân vật. Bốn bậc đặt tên theo chuyện nổi tiếng tới đâu: **Rumor** (xám), **Tale** (xanh), **Legend** (vàng), **Myth** (đỏ). Trên màn chỉ có màu khung và một tới ba chấm nhỏ, chạm vào mới hiện chữ.

**Vũ khí.** Cấp 1–4 vẫn lo sát thương, độ hiếm lo cách đánh. Món Tale và Legend có một trong 12 tật: Word of Mouth (đòn lan sang con bên cạnh), Last Word (kết liễu quái yếu), Dramatic Pause (chậm mà nặng tay), Running Joke (chạy thì đánh nhanh)… Ghép hai món thì giữ bên hiếm hơn; bán, đưa cho bạn đồng hành, để lại cho bóng ma đều còn nguyên. Món hiếm đắt hơn 20%, 55%, 110%. Wave càng cao càng dễ gặp; Legend có từ wave 3, Myth từ wave 5.

**12 vũ khí Myth** có tên, hình và chiêu riêng: Nón Stop, Edge Lord, What Comes Around, Upper Crust, Pillar of Society, Call Me Fishmael, Son of a Gun, Turtle Recall, Mom’s Last Nerve, Lute Cannon, Thor Loser, Time to Reflect.

**Sticker** có bốn bản. Holo thì sức mạnh riêng cũng mạnh hơn chứ không chỉ chỉ số. Misprint là bản in lỗi, có tên và luật riêng: Buy 1 Get 11, Cold Star, Shy Voltage, Return to Spender… Trang Stickers trong Book hiện đủ 48 miếng.

**Giáp.** 21 món đều có bốn bậc, càng hiếm càng nhiều chỉ số. Đủ bộ mà món nào cũng từ Legend trở lên thì người phát sáng và chiêu của bộ mạnh hơn.

**Hạng của tướng** không bốc thăm mà tự cày: 10 wave lên Tale, 30 lên Legend, 75 lên Myth. Wave đã chơi từ trước được tính luôn. Lên hạng thì có khung mới và màn ra sân. Hạng Legend mở **tài năng thứ tư**, thêm 27 cái cho 27 tướng và 8 cái cho nghề đêm; mỗi ván vẫn chỉ được chọn từng ấy lần. Daily Tale và Tall Tales thì ai cũng như ai, không có tài năng thứ tư.

**Book và Awards.** Trang Weapons ghi độ hiếm cao nhất từng cầm và có kệ Myth, trang Armor và Heroes cũng vậy. Bảy huy hiệu mới, đủ ba bậc: Stuff of Legend, Mythconception, Holo There, Typo Negative, Legends of the Full, Household Name, Larger Than Life. Cả thảy 160 huy hiệu.

**Đo bằng bot**, 27 tướng trên bốn map. Danger 3: bản này thắng 71%, bản trước 71% (216 ván mỗi bên). Danger 5: 57% và 61% (216 ván mỗi bên). Bot chỉ săn đồ hiếm thắng 56%, bot với tướng đã lên Myth thắng 59% (108 ván mỗi nhánh). Chênh lệch nằm trong khoảng bot tự dao động, nên độ khó coi như giữ nguyên. So từng món với món thường cùng cấp: tật đánh đau hơn chừng 20–50%, vũ khí Myth từ 10% tới hơn gấp đôi tuỳ đông quái hay đánh trùm.

Bài mới: `rarity`. Bot có thêm hai chế độ: ưu tiên mua đồ hiếm, và chơi với tướng đã lên hạng.

## Đợt 132: Bad Chemistry

Trước đây sáu hiệu ứng ghép ra 15 cặp mà chỉ 6 cặp có phản ứng. Giờ **cặp nào cũng có**, thêm chín cái:

- Short Fuse (Burn + Shock): quái thành bom, nổ rồi châm ngòi con kế bên.
- Medium Rare (Burn + Bleed): rớt miếng bò, ăn vào đánh nhanh hơn 4 giây.
- Battery Acid (Poison + Shock): chảy giáp, ăn đòn đau hơn 5 giây.
- Toxic Relationship (Poison + Slow): hai con bị trói với nhau, con này đau thì con kia cũng đau.
- Food Coma (Poison + Stun): ngủ gục, độc chạy nhanh gấp đôi.
- Rude Awakening (Shock + Stun): bật dậy đánh nhầm đồng bọn.
- Cold Cuts (Bleed + Slow): đông cứng rồi vỡ thành lát băng bay tứ phía.
- Sitting Duck (Bleed + Stun): đòn nào trúng cũng chí mạng.
- Freeze Frame (Slow + Stun): thành khối băng, đánh trúng thì trượt đi tông cả đám.

**Critical Mass.** Ba hiệu ứng khác nhau trên một con trong khoảng hai giây thì nổ một vòng lớn ba màu, ai trúng cũng dính cả ba. Cả sân nghỉ 9 giây giữa hai lần.

**Lên cấp.** Mỗi phản ứng có ba cấp, dùng 40 lần lên cấp 2, 200 lần lên cấp 3, cộng dồn mọi ván. Daily Tale, Tall Tales, truyện và lúc đóng vai trùm thì ai cũng cấp 1. Nhiều phản ứng cùng được một lúc thì game chọn cái lâu rồi chưa thấy, nên không bị lặp mãi một cái. Trùm không choáng được nên không gặp năm cặp có Stun, và Battery Acid trên trùm chỉ được một nửa.

**Giao diện.** Trang Recipes có bảng ghép: hàng là một hiệu ứng, cột là hiệu ứng kia, ô giao nhau là phản ứng; chưa thấy thì chỉ có bóng. Bấm vào ô thì hiện cách ghép, tác dụng ở cả ba cấp, còn bao nhiêu lần nữa lên cấp, và vũ khí nào gây ra được. Shop chỉ hiện bình hoá chất ở vũ khí mang hiệu ứng mà túi đồ chưa có, sáng lên nếu ra được phản ứng chưa thấy bao giờ. Thẻ vũ khí hiện các phản ứng bằng icon, bấm vào xem tiếp. Ăn bò xong có icon nhỏ viền xanh ở góc.

**Awards.** Ba ô nhỏ dưới huy hiệu giờ đúng màu đồng, bạc, vàng (trước đây đạt đồng cũng tô vàng), và các huy hiệu trong một hàng nằm ngang nhau. Ba huy hiệu mới, đủ ba bậc: Periodic Fable, Critical Acclaim, Overreacting. Chemistry Set giờ là gây 6 phản ứng khác nhau. Cả thảy 163 huy hiệu.

**Đo bằng bot**, 27 tướng trên bốn map, 216 ván mỗi nhánh. Danger 3: bản này thắng 69%, bản trước 68%. Danger 5: 60% và 57%; nếu mọi phản ứng đã lên cấp 3 thì 65%. Một ván có chừng 8 lần Critical Mass. Lúc 55 quái dính phản ứng liên tục, một khung hình tốn 2,8 mili giây (bản trước 2,2).

Code phản ứng dời từ `ult.js` sang `react.js`. Bài mới: `bad-chemistry`.

## Vá sau đợt 132: ngựa của Sprout, và lỡ tay sau khi hạ trùm

Hai chỗ chủ dự án gặp lúc chơi.

- **Ngựa sắt lúc có lúc không.** Chiêu của Sprout tên Iron Horse mà chỉ biến to, không có ngựa. Ba con ngựa chạy băng qua sân là của chiêu đôi với Son of a Peak, mỗi wave một lần, nên lần tung thứ hai không thấy nữa, và bạn đó gục rồi thì mất hẳn. Giờ lần nào tung chiêu Sprout cũng cưỡi một con ngựa sắt khổng lồ, đi một mình hay có bạn đều vậy; người to ra bao nhiêu thì ngựa to theo bấy nhiêu. Sức mạnh của chiêu giữ nguyên.
- **Chiêu đôi còn hay hết.** Mặt bạn đồng hành ở nút tuyệt chiêu trước đây biến mất sau khi diễn chung. Giờ nó xám đi, wave sau sáng lại.
- **Hạ trùm xong lỡ bấm nút khác là mất ván.** Trước đây thắng là xoá ván lưu, chỉ còn đúng nút Keep going để đánh tiếp. Giờ ván vẫn được giữ: ra màn chính thấy Continue (Boss beaten), bấm vào thì đi tiếp wave 10, máu và đồ y như lúc thắng, không thưởng hai lần. Đóng trang rồi mở lại, hay qua máy khác, cũng còn. Chỉ mất khi bắt đầu ván mới (có báo trước) hoặc đánh tiếp rồi thua.

Màn ngang thấp thì thẻ thắng trùm bỏ hàng nhiệm vụ để đủ chỗ. Bài `ultimates` và `continue-run` kiểm thêm các chỗ này.

Vá thêm cùng ngày, theo ảnh chủ dự án gửi: bảng của bốn bộ vũ khí (Magic, Heavy…) bị kéo ngang vì mỗi bộ giờ có 9 món nằm chung một hàng. Giờ các món tự xuống hàng, màn ngang thấp thì vẫn một hàng. Bài `info-dialogs` mở mọi bảng của bộ, đồ và tướng ở bốn cỡ màn hình để không bảng nào rộng hơn khung nữa.

## Đợt 133: mỗi map một đội quái riêng, quái trâu hơn về sau

Theo ý chủ dự án: map nào ra quái đặc trưng của map đó, không trộn ngẫu nhiên như trước, và quái ở các round sau phải nhiều máu hơn. Mỗi map giờ có 4 đến 8 loại quái thường, một con to và hai tinh anh riêng. 41 loại quái mới (có hình, chiêu và câu chuyện riêng trong Book), xếp chung với quái cũ theo văn hoá từng nơi. Dấu * là quái mới.

| Map | Đội quái | Con to |
|---|---|---|
| Bronze Drum | Hopping Zombie, Will-o'-wisp, Part-Time Lion, Magpie, Easy Tiger*, Moon Rabbit, Clay Soldier, Dokkaebi | Ogre |
| Frozen Fjord | Frost Wolf, Huffin' Puffin*, Oar Else*, Snow Problem, Brr-serker* | Troll Toll* |
| Cursed Sands | Mummy, Dung Ho*, Asp Me Later*, Schrodinger's Cat, Sand Witch* | Sphinx Twice* |
| Dragon Crater | Lava Imp, Rise and Shine*, Slow Burn, Dino-Might*, Blew Its Top* | T. Wrecks* |
| Storm Lagoon | Kappa, So Jelly*, Crab Rave, Blown Out of Proportion*, Sea Sharp* | Get Kraken* |
| Sky Temple | Alebrije, Sugar Rush*, Free Hugs*, Passive-Aggressive Piñata, Axolotl Questions* | Roll Model* |
| Sesame Vault | Jar Thief, Loose Change*, Cutting Edge*, Rug Pull, Skeleton Key* | Roc and Roll* |
| Toadstool Woods | Grumpshroom, Full of Herself*, Jack-o'-lantern, Stump Speech, Banshee | Mobile Home* |
| Floating Market | Bad Hair Day, Buzz Kill*, Going Bananas*, Catfishing, Something Fishy* | No Bull* |
| Torii Story | Tea-nuki, Umbrella Ghost, Mochi, Neck and Neck, Wanyudo, Fall Guy* | Oni Joking* |
| Checkmate Court | Pawn Star, Tempest in a Teapot*, Drop of a Hat*, Knight Shift, Grin Reaper* | All Cracked Up* |
| Splash Hit | Stick Figure, Carpe Diem*, Strings Attached*, Croak Monsieur, Fan Mail* | What a Drag* |

- **Máu quái.** Bốn wave đầu gần như cũ, sau đó tăng dần: wave 6 thêm 22%, wave 9 thêm 29%. Endless mỗi wave nhân 1,34 (trước là 1,3).
- **Endless** không còn bốc quái bừa: đội của map thuộc trùm sắp tới kéo qua chơi chung với đội nhà.
- **Mọi thứ khác theo đội nhà:** đội quái đi theo nhóm (Bad Company), wave Small Fry, wave ogre (đổi tên thành Large Order), trùm gọi lính, quái truy nã, quái nhặt vũ khí bạn bán.
- **Hiệu ứng mới của quái** đều có icon nhỏ ở góc như cũ: lạnh, dính bết, độc, bị ôm, bị cột dây, bị thổi, chậm đòn vì nốt cao, chậm đòn vì mùi, khoá vũ khí.
- **Màn chọn map** cho xem đội quái của map. **Sổ quái** xếp theo map.
- Đã đo bằng bot trước và sau, ở Danger 1, 3, 5. Lần đo đầu Cursed Sands và Sky Temple khó quá tay, đã làm nhẹ mấy con gây ra (Asp Me Later, Dung Ho, Sphinx Twice, Roll Model); Torii Story và Checkmate Court cũng được chỉnh.

File mới: `js/art/crew.js` (hình), `js/maps/casts.js` (đội quái, chiêu, vũng nước trên sân). Bài mới: `monsters-cast`.

## Đợt 134: Nothing Personal

Ý chủ dự án duyệt: con quái hạ được bạn không biến mất nữa, nó thành kẻ thù riêng.

- **Có kẻ thù khi nào.** Thua một ván thì con hạ bạn được ghi tên. Con nào cắn bạn mất từ 30% máu trở lên mà hết wave vẫn còn sống thì cười rồi chạy, cũng thành kẻ thù (từ wave 3). Mỗi ván thêm nhiều nhất một đứa, giữ nhiều nhất ba đứa, mỗi map một đứa.
- **Tên và chức.** 20 cái tên (Kevin, Brenda, Teo, Lan…). Chức đi từ Intern, Employee of the Month, Manager tới CEO; mỗi lần nó thắng bạn thì lên một chức, trâu hơn, đánh đau hơn và thêm một chiêu: ném cà phê, làm thêm giờ (lao tới), họp gấp (gọi quái nhỏ), đuổi việc bạn (giấy bay vòng tròn); từ Manager thì ném ba ly một lúc và lao hai lần liền. Không cú nào lấy quá 6% máu của nó, nên nó luôn kịp đánh lại.
- **Nhớ đòn.** Bạn đánh bằng hệ nào nhiều nhất thì lần sau nó đội đúng món chống hệ đó, đòn hệ đó chỉ còn 45%. Sáu món: mũ lính cứu hoả, mũ trùm độc, mũ hiệp sĩ, mũ công trường, mũ lính, nón giấy bạc.
- **Hẹn gặp.** Chỉ đợi ở map cũ. Màn chọn map có icon nhỏ ở map nó đang đợi, trỏ vào thì hiện tên và chức. Shop báo trước wave nào. Tới wave đó thì chọn **Settle it** hoặc **Not today** (không mất gì).
- **Phần thưởng.** Xu theo chức và một món giáp Legend miễn phí nằm sẵn trong shop kế. Hạ được CEO thì chọn thêm: lấy một trong bốn món riêng (Golden Parachute, Corner Office, Company Card, Red Stapler) hoặc **You're hired**, nó đánh giúp bạn tới hết ván.
- **Trang Nemeses trong Book** (trang thứ 12): ảnh, chức, thắng thua, đứa nào nghỉ việc thì đóng dấu QUIT. Trọn trang được bộ Business Casual. Hai huy hiệu mới: Nothing Personal, Hostile Takeover.
- Chỉ có ở ván thường và Endless. Daily, Boss Rush, Tall Tales, truyện, Home and Away và Practice không có.
- Đã đo bằng bot trên bốn map: Danger 1 bot hạ được CEO 86/93 lần; Danger 3 hạ được 53/66 lần, và tỉ lệ thắng cả ván từ 88% xuống 75%.

File mới: `js/play/nemesis.js`. Bài mới: `nemesis`. Bot có thêm `PATCH="window.NEM=2"` để ván nào cũng gặp kẻ thù chức đó.

## Vá sau đợt 134: món gốc cũng có nút Merge

Chủ dự án có Scaraken 2 sao và Shuriken 2 sao: bên Scaraken có nút Merge, bên Shuriken thì không, dễ tưởng nó hết xài rồi đem bán. Luật ghép không đổi (món hợp thể ăn một món gốc cùng số sao để lên sao), chỉ sửa chỗ hiển thị.

- Món gốc đang được một món hợp thể chờ ăn thì có mũi tên ở góc và nút Merge kèm hình món sẽ lên sao. Bấm bên nào cũng ra một kết quả, và đúng cây vừa bấm được dùng.
- Có nhiều nút quá thì hàng nút tự xuống dòng, không đè lên nhau.
- Bài `fusions` có thêm phần này.

## Đợt 135: Class Act

27 tướng chia thành 5 lớp theo cách đánh của chính nội tại tướng (vũ khí đã có bốn hệ riêng, không đụng nhau). Lớp **không cộng chỉ số nào**, chỉ mở ra kỹ năng riêng.

| Lớp | Lối chơi | Tướng | Ba kỹ năng riêng |
|---|---|---|---|
| In Your Face | áp sát | Sprout, Rebloom, Grudgebeard, Luchadoom, Count Snackula, Midas Well, Son of a Peak, Rule of Thumb | Crowd Pleaser, Back Off, Hug It Out |
| Long Shot | đánh xa | Sixshot, Robbin' Hood, Sisyphew, Pinocchi-Oh-No, Fan Favorite | Safe Distance, Room to Breathe, Exit Strategy |
| Spellbound | phép theo giờ | Strumjack, Gorgonna, Baba Yoga, Cliffhanger | Fast Forward, Afterglow, Side Effects |
| Squad Goals | có đồng bọn | Swarmhotep, Mobkey, Paid Piper, Branch Manager, Hiss Majesty | Team Effort, Bring a Friend, Moral Support |
| Perfect Timing | canh nhịp, canh chỗ | Stillblade, Spin Doctor, Rewilder, Seoul Survivor, Rip Van Wrinkle | On the Dot, Near Miss, Not a Scratch |

- Kỹ năng của lớp chỉ hiện với tướng lớp đó. Chưa có cái nào thì mỗi lần chọn luôn được mời ít nhất một cái. Bring a Friend mỗi tướng một kiểu (thêm chuột, cây lớn sẵn, phân thân ở lâu hơn…).
- **Màn chọn tướng:** icon lớp nhỏ trên từng thẻ, hàng nút lọc theo lớp (trỏ chuột hiện tên và lối chơi); điện thoại thì một nút dính ở đầu dải tướng, bấm để đổi lớp. Máy tính xếp thẻ thành hai hàng, mặt tướng to gấp đôi trước.
- Bấm vào tên lớp để xem ba kỹ năng. Trang Heroes trong Book xếp theo lớp.
- Trong trận, vòng nhỏ dưới chân cho biết sức mạnh nào đang bật; On the Dot có vòng khép dần báo sắp tới nhịp.

File mới: `js/heroes/classes.js`. Bài mới: `class-act`.

## Đợt 136: Let's Be Frank

Tướng thứ 28, quái vật nhà bác học Frankenstein (lớp In Your Face, 500 xu): to con, chậm, và thân thể thì lắp từ đồ người khác.

- **Spare Parts:** hết mỗi wave, Igor Beaver mang tới ba bộ phận của những con quái vừa hạ, chọn một cái để khâu (hoặc Skip). Có năm chỗ: hai tay, chân, lưng, đầu.
- 13 loại bộ phận, mỗi loại một chiêu riêng: Big Fist, Claw, Pitching Arm, Tentacle, Fast Legs, Stomping Legs, Slimy Tail, Wings, Shell, Spikes, Horns, Jaws, Big Eye. Khâu lại đúng loại đang có thì nó lên cấp (tới cấp 5); hết chỗ thì thay cái yếu nhất. Quái to và trùm cho bộ phận cấp cao hơn.
- **Nhìn thấy trên người:** bộ phận lấy đúng màu con quái cho nó, hiện ở mọi nơi có hình tướng. Mọi loài quái trong game đều có phần để khâu.
- Tuyệt chiêu **Give Me a Hand**: các bộ phận nhảy khỏi người, tự đi đánh một lúc rồi quay về.
- Ba tài năng: Third Arm (thêm một chỗ tay), Tight Stitches (bộ phận mạnh hơn 35%), Shock Therapy (bị đánh thì giật điện). Tài năng thứ tư Body of Work: khâu càng nhiều loài khác nhau càng mạnh.
- Bạn thân là Count Snackula, tuyệt chiêu đôi Graveyard Smash. Thành tựu Some Assembly Required. Practice có nút đổi bộ phận để thử.
- Đo bằng bot ở Danger 3 trên 12 map: lúc đầu 85%, chỉnh còn 69% (mức chung khoảng 62%).

File mới: `js/heroes/frank.js`. Bài mới: `hero-frank`.

## Đợt 137: Too Many Cooks

Đồ thừa trong túi giờ có chỗ dùng: một cái nồi trong shop.

- Bấm vào nồi (cạnh túi đồ), bỏ vào ba món đồ bất kỳ, ra một món ăn. Mỗi lần ghé shop nấu được một lần, trên bàn để được ba món.
- Mỗi món đồ có một **vị**: Spicy, Sweet, Zesty, Funky. Hai món cùng vị thì ra món của vị đó, ba món cùng vị thì ra ngay cấp 2, ba vị khác nhau thì ra Pot Luck. Nấu lại món đang có thì nó lên cấp (tới cấp 3).
- **17 món ăn**, món nào cũng cộng chỉ số và có một sức mạnh riêng: Hot Pot (cứ 7 giây sôi trào), Just Desserts (bị đánh thì văng cái bánh, nhặt kịp thì lấy lại máu), Fast Food, Something Fishy, Pot Luck (mỗi wave biến thành món khác).
- **12 công thức bí mật**, cần đúng hai món đồ cộng một món bất kỳ: Pho Real, Espresso Yourself, Wing Dynasty, Want S'more, Knuckle Sandwich, Humble Pie, Snack to the Future, Golden Nuggets, Acquired Taste, Fish and Ships, Lettuce Pray, Whey Too Much.
- Món đồ đang bán mà ráp được công thức với đồ đang giữ thì có dấu cái nồi. Trang Recipes trong Book ghi đủ 17 món, món chưa nấu chỉ thấy bóng.
- Hai huy hiệu mới: Too Many Cooks, À la Carte.
- Đo bằng bot ở Danger 3: có nấu thắng 80%, không nấu thắng 73%.

File mới: `js/play/cook.js`. Bài mới: `cook`.

## Đợt 138: Shell Shocked

Map thứ 13, thành ốc Cổ Loa (2.000 xu, hoặc thắng ở Splash Hit).

- **Ba vòng tường** lồng nhau. Cứ chừng 8 giây tường lại xoay, cổng đổi chỗ (có vạch xanh báo trước chỗ cổng sẽ tới). Tường chặn chân chứ không chặn đạn. Con nào kẹt ở mép cổng lúc tường xoay thì bị nghiền.
- **Nỏ thần** ở giữa thành: đứng vào một chút là nạp xong 12 mũi, mỗi mũi xuyên cả sân.
- **7 loại quái mới**: Clay Pigeon, Goose Bumps, Snail Mail (thư biết đuổi theo, nhưng núp sau tường thì thoát), Wallflower (mọc trên tường, xoay theo tường), Cock-a-Doodle-Doom (gáy một tiếng là tường xoay), Inside Job (trộm lẫy nỏ, hạ nó thì nỏ dùng lại), tinh anh Rampage (húc thủng tường).
- **Trùm Turtle Eclipse** (Rùa Vàng): rút vào mai lăn dội tường theo đường vẽ sẵn, nhảy dậm tạo sóng đất (núp sau tường thì khỏi), điều khiển nỏ thần bắn mình (chạy vào đứng trên nỏ thì giành lại được). Nổi giận thì che mặt trời. Màn cuối Mind the Gap: hai lối cháy đỏ, phải chui cổng có mũi tên xanh sang lối bên cạnh.
- Chiến lợi phẩm Claw and Order: cứ 25 phát trúng thì nỏ vàng bắn một loạt 5 mũi xuyên mọi thứ.
- Căn phòng giấu Turtle Commute: nhảy trên lưng rùa qua hào, đem về ba cọng lông ngỗng.
- Ba huy hiệu mới: Slow and Steady Loses, Crunch Time, Hold the Fort. Home and Away có thêm 6 tướng hợp và 7 tướng kỵ map này.
- Màn chọn map xếp 5 cột để 13 map vẫn vừa một màn hình ở mọi cỡ.
- Đo bằng bot ở Danger 3: khoảng 60% (mức chung 62%).

File mới: `js/maps/loa.js`. Bài mới: `map-loa`.

## Đợt 139: Under the Weather (24/12/2026)

Gần như wave nào cũng có một kiểu trời, và shop báo trước để còn lựa đồ.

- **Ô thời tiết** nhỏ trên đầu shop, bấm vào xem lợi, hại, phản ứng nào mạnh hơn và trời của hai wave kế.
- **Sáu kiểu trời**: Raining Cats and Dogs (điện giật lan thêm 2 con, chó mèo rơi trúng quái, lửa mau tắt), Snow Way Out (làm chậm lâu gấp đôi, choáng lâu hơn, nhưng sân trơn), Gone with the Wind (đạn nào cũng cong, bay xuôi gió thì đau hơn 30%, độc lan), Hot Mess (lửa lan và nóng hơn, làm chậm mau tan), Bolt from the Blue (sét đánh vào các vòng tròn, trúng ai nấy chịu), Over the Rainbow (tới chân cầu vồng lấy hũ ngọc; hay có sau mưa).
- Mỗi kiểu trời nâng một cấp cho ba phản ứng của Bad Chemistry. Mỗi map có khí hậu riêng: Frozen Fjord hay có tuyết, Storm Lagoon hay có sét.
- **Toad You So**: con cóc là cậu ông Trời. Trả ít ngọc, cóc nghiến răng là đổi trời, mỗi shop một lần.
- Hai món đồ: Rain or Shine (áo mưa: hết trơn, hết bị gió cản, sét không trúng) và Foul-Weather Friend (đám mây nhỏ đánh giúp theo trời).
- Ba huy hiệu: Weather or Not, Lightning Strikes Twice, Pot Committed. Phòng tập có nút đổi trời.
- Chỉ có ở ván thường và Endless. Người mới chơi dưới 8 wave thì trời luôn quang. Wave trùm cũng vậy.

File mới: `js/play/weather.js`. Bài mới: `sky`.

## Đợt 140: Stupid Cupid, Hyde and Seek (24/12/2026)

Hai tướng mới, tướng thứ 29 và 30.

- **Stupid Cupid** (La Mã, lớp Long Shot, 500 xu): cứ 2,6 giây bắn hai con quái cho chúng yêu nhau. Chúng quên bạn, chạy lại ôm nhau. Đánh một con thì con kia chịu một nửa, một con gục thì con kia vỡ tim, mất 40% máu. Trùm cũng biết yêu. Tuyệt chiêu **Bell of the Ball**: mỗi tiếng chuông cả sân đổi bạn nhảy.
- **Hyde and Seek** (Scotland, lớp Perfect Timing, 550 xu): cứ 7 giây đổi vai. Dr Jekyll đánh nhanh và xa, Mr Hyde đánh mạnh, chạy nhanh, lì đòn. Mỗi người giữ ba vũ khí, ba món nghỉ góp sức cho ba món đang đánh. Đúng lúc đổi vai thì cả sáu món cùng đánh, và khi về lại Jekyll thì quái chạy theo cái áo choàng bỏ lại. Trong shop có nút đưa vũ khí qua mặt kia. Tuyệt chiêu **Two's a Crowd**: Mr Hyde chui ra đánh riêng.
- Hai tướng là bạn thân (**Love-Hate Relationship**), tuyệt chiêu đôi **Heartbreak Hotel**: trái tim khổng lồ hút cả đám vào rồi vỡ.
- Hai huy hiệu: Love Hurts, Double Life.
- Đo bằng bot ở Danger 1: Cupid thắng 71%, Hyde 75% (Sprout 84%, Robin 67% cùng lúc đo).

File mới: `js/heroes/cupid.js`, `js/heroes/hyde.js`. Bài mới: `heroes-cupid-hyde`.

## Đợt 141: Duct Tales (24/12/2026)

Vũ khí mới, giáp mới, và hai cách ghép mới.

- **Băng keo**: hạ xong tinh anh thì được một cuộn. Dán hai vũ khí bất kỳ vào một ô: món chính đánh như thường, món phụ (sidekick) đánh kèm với 60% sức mạnh và vẫn được tính vào bộ. Món phụ lên cấp bằng cách ăn bản sao của nó. Còn ô trống thì gỡ ra được, cuộn băng thì mất.
- **Ghép ba (Triple Threat)**: món hợp thể ghép tiếp với một món gốc mới. Món ghép ba ăn được mọi nguyên liệu của nó để lên cấp, và giữ cấp cao nhất của hai món đem ghép. Một món có hai công thức thì hiện hai nút Fuse để chọn.
  - Lash Resort (Slashlight + Whiplash), Over the Top (Hatnarok + Top Gun), Sticks and Scones (Zeppelin + Chop Shtick), Bug-Out Bag (Scaraken + Oh My Gourd).
- **Bốn vũ khí gốc**: Whiplash (đầu roi luôn chí mạng), Chop Shtick (đũa khổng lồ gắp quái quật vào bạn nó), Top Gun (con vụ tự nảy từ con này qua con khác), Oh My Gourd (bầu hồ lô hút quái rồi phun trả). Hai món hợp thể từ bốn món này: Spin Class, Take-Out.
- **Ba bộ giáp**: Weld Dressed (6 giây một lần cả sáu món cùng đánh, mạnh hơn), The Last Straw (trúng đòn thì để lại con bù nhìn, quái xúm vào rồi nó nổ), The Thorn Identity (quái chạm vào là bị gai đâm, trúng đòn thì bắn kim ra khắp phía).
- Đo bằng bot ở Danger 1 (144 ván mỗi bản): thắng 77%, đợt trước 80%.
- Hai huy hiệu: Duct Tales, Triple Threat. Book có mục Triple Threats.

File mới: `js/play/tape.js`. Bài mới: `duct-tales`.

## Đợt 142: Cryptid Currency (24/12/2026)

Tám sinh vật bí ẩn thỉnh thoảng băng qua sân chừng 18 giây, tối đa ba lần mỗi ván. Chúng không đánh và không trúng đòn, mỗi con một kiểu bắt:

- **Loch Ness Mobster** (Scotland): lặn, đuổi theo bọt nước rồi chạm lúc nó nổi lên.
- **Sasquatch Out** (Bắc Mỹ): rón rén sau lưng, nó quay lại thì đứng im.
- **Chupacabernet** (Puerto Rico): chạy rất nhanh, chỉ bắt được lúc nó đang uống máu quái.
- **Man of the Moth** (West Virginia): đứng dưới cột đèn cho đèn sáng, nó tự bay tới.
- **Yeti or Not** (Himalaya): năm đống tuyết, nó ló đầu ở đống nào thì chạm đống đó.
- **Antler Management** (Wyoming): thỏ có sừng nhảy hoài, đứng chờ ở chỗ nó sắp đáp.
- **Fat Chance** (Nhật): ăn ngọc trên sân, càng ăn càng chậm, bắt được thì nhả gấp đôi.
- **Three Bags Full** (ông Ba Bị): chạm ba lần, mỗi lần rơi một cái bao.

Bắt được thì có một tấm hình và một **đồng xu bí ẩn** (giữ tối đa ba): trong shop, bấm đồng xu cạnh giá tiền để lấy món đó không tốn ngọc. Lần đầu bắt mỗi con được 25 xu.

Book có trang thứ 13: hình bóng đen khi chưa gặp, hình nhoè khi mới thấy, hình rõ khi đã bắt. Trọn trang thì được thú cưng **Loch Ness Floatie**. Hai huy hiệu: Blurry Evidence, Coin of the Realm.

File mới: `js/play/cryptids.js`. Bài mới: `cryptids`.

## Đợt 143: Spring Cleaning (24/12/2026)

Không thêm tính năng, chỉ sửa lỗi, cân bằng và làm gọn giao diện.

Sửa lỗi:

- Màn chọn tướng: trên điện thoại, nút **Camp bị bảng tướng che** và Night job đè lên Pins (chủ dự án báo). Mấy nút này giờ xếp cột tự co, máy càng thấp nút càng nhỏ, đúng ở cả 14 cỡ màn hình đã thử với cả 30 tướng.
- **Map mới mở mà không báo**: hạ trùm lần đầu thì map kế tự mở (luật có từ trước), nhưng màn cuối ván không nói gì. Giờ có dòng "New map", bấm vào là tới map đó.
- Thú cưng Loch Ness Floatie có lúc hồi máu cho quái thay vì gây sát thương.
- Trả giáp bằng đồng xu bí ẩn mà vẫn bị tính 1 ngọc, hết ngọc thì mất đồng xu mà không được giáp. Món đang miễn phí thì thôi hiện nút đồng xu.
- Vũ khí dán băng keo (Duct Tales) chưa được tính vào vài huy hiệu, bí mật và hiệu ứng của sticker.

Giao diện: bảng chi tiết vũ khí luôn thấy hàng nút ở đáy, khỏi phải kéo xuống tìm.

Cân bằng (đo bằng bot, 30 tướng × 13 map):

- Robbin' Hood thắng ít hơn hẳn các tướng khác (khoảng 48%): mũi tên vàng mạnh hơn, móc túi trùm được nhiều ngọc hơn. Đo lại được 61%.
- Checkmate Court, Torii Story, Floating Market dịu bớt. Humpty (All Cracked Up) nhảy nhẹ đòn hơn.
- Đo bằng bot sau khi chỉnh, mỗi mức 390 ván (30 tướng, 13 map): Danger 1 thắng 75%, Danger 3 thắng 62%, Danger 5 thắng 50%. Torii Story còn quá khó ở Danger 5 (30 ván thắng 2), để đợt 145 sửa.

Bài mới: `hero-menu`.

## Đợt 144: Dressed to Impress (24/12/2026)

Trang phục không còn chỉ để đổi màu. Mỗi bộ có hạt bay riêng (nốt nhạc, bong bóng, tem thư, tờ bản thảo...) lúc đi, lúc hạ quái, lúc ra sân và lúc tung tuyệt chiêu, cùng một tính năng nhỏ:

- **Remix**, Bass Drop: hạ đủ 30 con thì một nhịp trống hất quái ra. **Midnight**, After Hours: gần hết wave thì chạy nhanh hơn 12% (gặp trùm thì khi trùm còn dưới nửa máu).
- **Golden**, Gilt Trip: tinh anh rơi thêm 3 ngọc. **Mad Science**, Lab Accident: cứ 20 con thì văng độc.
- **Museum Piece**, Look, Don't Touch: trúng đòn thì 2 con gần nhất hoá đá. **Full Metal**, Short Circuit: trúng đòn thì giật điện quanh mình.
- **Bubblegum**, Chew on This: 8 giây một lần làm chậm quái ở gần. **Postcard**, Air Mail: 12 giây một lần gom hết ngọc trên sân.
- **Incognito**, Nobody Here: 4 giây đầu wave quái đuổi theo cái mũ. **First Edition**, Opening Line: con đầu tiên của wave rơi thêm 3 ngọc.
- **Blueprint**, Under Construction: 12 giây một lần vẽ ra khu công trường, đứng trong đó đánh nhanh hơn 20%. **Ghosted**, See Right Through: trúng đòn thì được yên lâu gấp đôi.
- **Business Casual**, Direct Deposit: xong wave được 4 ngọc. **Classic** thì không có gì.
- Bảng Outfits có khung xem thử: bấm bộ nào thì tướng mặc bộ đó đi bộ trong khung với đủ hiệu ứng, bộ còn khoá cũng xem được.
- Daily Tale và Tall Tales chỉ có hạt, không tính tính năng.
- Trang Stickers trong Book đếm đủ 48 miếng (12 loại, mỗi loại 4 bản). Quà của trang vẫn chỉ đòi đủ 12 loại vì Misprint rất hiếm.

File mới: `js/play/outfits.js` (phần trang phục chuyển từ `pets.js` sang). Bài mới: `outfit-perks`.

## Đợt 145: Old Flame (24/12/2026)

Campfire lớn dần và có món ăn mang theo; cân bằng lại toàn game.

- Bốn nâng cấp mới, tổng cộng 10 món, 30 lần nâng: Firefly Jar (nhặt xa hơn), Long Skewer (tầm đánh), Extra Blanket (hồi 2 máu sau mỗi wave), Ghost Stories (vào trận đã có sẵn một phần tuyệt chiêu).
- **Lửa lớn dần** theo số lần nâng: Embers, Kindling (5), Open Flame (15), Bonfire (25), Old Flame (30, lửa xanh). Trong bảng, tướng đang chọn và thú cưng ngồi bên lửa.
- **Món mang theo**: mỗi ván chọn một, Old Flame thì hai. Trail Mix (có sẵn 1 món đồ), Hot Cocoa (cú trúng đầu của mỗi wave không đau), Burnt Offering (+15% sát thương, trừ 15 máu), Canned Beans (7 giây ợ một cái, quái văng ra), Second Breakfast (gặp trùm lúc nào cũng đầy máu), Stargazy Pie (tuyệt chiêu nạp nhanh hơn 25%).
- Daily Tale và Tall Tales vẫn không tính Campfire.
- **Cân bằng tướng**: mạnh hơn: Robbin' Hood, Rule of Thumb, Luchadoom, Spin Doctor, Strumjack, Stillblade, Sixshot, Baba Yoga, Son of a Peak. Yếu hơn: Sisyphew.
- **Cân bằng map**: nhẹ hơn: Torii Story, Shell Shocked, Sky Temple (gió lốc), Cursed Sands (Sphinx Twice), Checkmate Court. Bronze Drum và Frozen Fjord giữ nguyên ở Danger 1 nhưng khó dần theo Danger.
- **Sửa lỗi**: Stupid Cupid: hai con quái vừa yêu nhau vừa bị buộc bằng Toxic Relationship thì sát thương dội qua dội lại mãi làm game khựng; giờ chỉ lây một lần.
- Đo bằng bot, mỗi mức 390 ván: Danger 1 thắng 76%, Danger 3 60%, Danger 5 54%. Ở Danger 5 map nào cũng trong khoảng 43–76% (đợt 143: từ 7% tới 83%). Campfire đầy đủ kèm hai món làm thắng thêm chừng 15%.

File mới: `js/play/camp.js` (Campfire chuyển từ `pets.js` sang). Bài mới: `campfire-snacks`.

## Sửa lỗi sau đợt 145: màn chọn nhân vật chớp tắt, mất hình (25/12/2026)

- Đổi tướng: khói và ánh chớp trắng trước đây phủ kín nhân vật gần một giây, giờ bay phía sau lưng.
- Bấm chọn chỉ thay chỗ nào đổi (`patch` trong `ui.js`), không dựng lại cả menu nên mấy chục tấm hình không phải nạp lại, dải tướng đang vuốt cũng không bị giật.
- Hình cho màn chọn tướng được vẽ sẵn lúc còn ở màn hình chính (`warmIcons`): điện thoại yếu mở ra không còn ô trống.
- Cảnh nền vừa xem được giữ lại (8 cảnh), bấm qua lại không phải vẽ lại.
- Trình duyệt xoá trắng hình nhân vật hay cảnh nền ngoài menu thì game tự vẽ lại trong một giây (`stageCheck`). Bài mới: `pick-steady`.

## Đợt 146 — Fusion Confusion (25/12/2026)

Blind Date giữ đòn gốc, thêm chuỗi đạn theo nguyên liệu, tối đa bốn món phụ. Năm đột biến, 1% Abomination và bốn công thức bí mật. Kiểm tra bằng wild-fusion.

## Đợt 147 — The Black Bazaar (25/12/2026)

Black Pearl mua tám món Forbidden ở màn chính. Ô riêng trong ván thường và Endless. Awakening I–IV theo nhiệm vụ, ba lần đạt IV mở nhánh Gilded vĩnh viễn.

## Đợt 148 — Forbidden Fusion (25/12/2026)

Món Forbidden cấp IV hấp thụ một vũ khí trong shop tới hết ván, có năm cặp đặc biệt. Giữ lại sticker và món dán. Bài wild-fusion kiểm cả trạng thái đã ghép.

## Đợt 149 — Weapons of Mass Discussion (25/12/2026)

Vũ khí có linh hồn sau hai lần Fuse hoặc đạt Forbidden IV. Tám tính cách, bốn mức Bond, bốn cặp đặc biệt. Tắt lời thoại ở Settings → Weapon talk.

## Đợt 150 — The Big Fix (25/12/2026)

- Giữ đặc tính khi Merge từ phía món thường. Đạn phụ có thêm cách đánh theo món, gồm sét lan, vùng lửa, đòn kéo và đạn quay về. Lưu số phát Russian Roulette trên vũ khí. Tách lời thoại thành bóng chữ, giới hạn tần suất.
- Giảm sát thương đầu ván của Forbidden, chỉnh nhiệm vụ khó lên cấp. Loan Sword nay cần đánh trúng 18 lần để lên II. Cho bot thử cả tám món và tự chọn Blind Date, Forbidden Fusion.
- Sửa nút Sell tràn ở 340×640 và 667×375, bảng Settings cao quá khung 1280×720. Thu gọn danh sách hấp thụ, cho xem tác dụng trước khi chốt. Thêm hình người bán và màu riêng của nhánh Gilded.
- Đo thử khi cân bằng, Sprout ở Torii Story Danger 5, cùng hạt giống ban đầu, 16 ván mỗi bên. Bot thường thắng 4, bot thử chợ và ghép mới thắng 6. Mẫu nhỏ, chưa đại diện cho mọi tướng.
- Đã chạy bộ 139 bài. Hai bài Settings và widths báo lỗi, sửa rồi chạy lại cùng wild-fusion và info-dialogs đều qua. monsters-local-2 và save-size qua khi chạy riêng. Fuzz 61 ván, monkey 717 lần bấm không báo lỗi. Đã xem giao diện qua năm cỡ khung Chromium, chưa thử điện thoại thật.

**Vá sau đợt 150.** Đổi tên Myth của Conical Hat thành *Nonstop Hat* để thẻ shop và bảng chi tiết hiển thị tên tiếng Anh.

**Vá khung xem trước ở màn chọn tướng.** Campfire và Outfits bắt đầu vẽ sau khi bảng đã hiện, nên hình xuất hiện ngay lần mở đầu tiên và khi mở lại. Bài `campfire-snacks` kiểm tra bằng cách bấm hai nút thật ở màn chọn tướng.

**Dời nút nhận xu trong Book.** Phần thưởng 60 xu ở mốc nửa trang có nút riêng bên phải thanh tiến độ. Quà trọn trang vẫn ở cuối thanh.

## Đợt 151 — Joint Venture (25/12/2026)

- Tướng thứ 31, lấy cảm hứng từ Cây tre trăm đốt. Thuộc lớp Perfect Timing, mở bằng 550 xu. Đi thẳng nối tối đa 8 đốt tre. Bẻ ngoặt quét theo hướng rẽ rồi rã sào. Chạy qua đốt rơi để ráp lại.
- **Roll Call** gọi đốt tre bay xuyên quái về người rồi lắp thành cây tre quét một vòng. Continue giữ nguyên tiến độ của cú quét lẫn các đốt đang bay. Fan Favorite có thêm cặp Stalk Market với Joint Venture và tuyệt chiêu đôi Bamboo for Two.
- Có hình tướng và cảnh rừng tre riêng, ba tài năng thường, tài năng hạng Legend và huy hiệu Going Against the Grain. Đã xem màn chọn tướng và màn trận ở năm cỡ khung Chromium.
- Bot ở Bronze Drum, Danger 3, thắng 9/16 ván khi bật nội tại và tuyệt chiêu, so với 7/16 ván khi tắt cả hai, cùng hạt giống ban đầu. Mẫu nhỏ, chỉ đo một map.
- Bài mới: `hero-bamboo`. Bộ kiểm tra đạt 140/140 sau khi chạy lại các bài liên quan. `save-size` quá giờ khi chạy chung và qua khi chạy riêng. Fuzz chạy 55 ván và monkey bấm 651 lần, đều qua.

## Đợt 152 — Stall Tactics (25/12/2026)

- Thêm **Pole Position**, **Basket Case**, **Stick Shift** và **Grill Power**. Đòn gánh đánh hai đầu, thúng giữ quái nhỏ, xiên gom quái thành hàng và quạt than thổi tàn lửa.
- **Handle with Care** thay phiên ném quái sang hai phía. **Full Steam Ahead** lao xuyên hàng quái rồi phun lửa rộng theo số con đã xâu được.
- Bài `stall-tactics` kiểm sáu đòn, hai công thức và Continue khi thúng đang giữ quái.
- Bot ở Bronze Drum, Danger 3, thắng 9/10 ván với đòn gánh và xiên khởi đầu. Với Ivory Bamboo và Katana cũng thắng 9/10, cùng hạt giống ban đầu.

## Đợt 153 — Hem and Haw (25/12/2026)

- Tướng thứ 32, lấy cảm hứng từ Chú thợ may dũng cảm. Tự đánh dấu tối đa bảy quái. Đứng yên một nhịp để rút chỉ. Đủ bảy thì cả cụm nổ bung thành cúc. Trùm chịu thêm sát thương theo số quái kéo tới cạnh nó.
- Tuyệt chiêu **Seams Legit** đánh dấu rồi rút ngay. Đi cùng Spin Doctor thì có cặp Thread Count và tuyệt chiêu đôi Pattern Recognition.
- Bài `hero-hem` kiểm rút chỉ sớm, đủ bảy dấu, trùm, tuyệt chiêu và Continue giữa lúc đang rút.
- Bot thường ở Bronze Drum, Danger 3, thắng 4/10 ván khi bật bộ chiêu và 6/10 khi tắt, cùng hạt giống ban đầu. Đây là mẫu nhỏ và bot chưa chủ động đứng lại để rút chỉ đủ bảy.

## Đợt 154 — One Good Turn (25/12/2026)

- **Yo-Yo** chọn neo đầu dây để kéo dây qua đám quái, hoặc quấn một con rồi ném nó vào con kế tiếp.
- **Tiki Turret** chọn cặp trụ nối bằng lửa, hoặc trụ biết chạy theo đám đông và bắn từng loạt. **Hot Sauce** chọn vệt sốt cháy trên sàn hoặc ba vũng nổ nối tiếp. **Voodoo Doll** chọn ba mục tiêu chịu đòn theo nhịp hoặc búp bê dụ quái rồi nổ bung kim.
- Mỗi kiểu có cảnh diễn trên thẻ. Bài `one-good-turn` kiểm tám đòn, sticker, và Continue giữa lúc hiệu ứng còn chạy.
- Bot ở Torii Story, Danger 5, cầm sẵn cả bốn món cấp IV: kiểu thường thắng 8/10, cả bốn kiểu thứ nhất thắng 9/10, cả bốn kiểu thứ hai thắng 10/10. Ba nhóm dùng cùng hạt giống ban đầu.

## Đợt 155 — Dye Another Day (25/12/2026)

- **Dye Hard** để lại dấu chân nhuộm. Chạy qua dấu cũ thì màu bắn sang hai bên.
- **Glaze of Glory** có bốn mảng gốm bảo vệ. Mất một mảng khi trúng đòn, nhặt mảnh rơi để vá lại một điểm giáp. Bộ toàn Legend có 1,5 điểm giáp trên mỗi mảng.
- **Print Charming** lấy cảm hứng từ tranh Đông Hồ. Quái vừa hạ để lại bản in. Quái khác giẫm lên thì bản in bật dậy đánh.
- Thêm chín món giáp vào shop và Book. Bài `dye-another-day` thử chiêu của ba bộ và Continue khi dấu chân, mảnh gốm hoặc bản in còn trên sân.
- Bot ở Torii Story, Danger 5, mặc trọn bộ từ đầu: Dye Hard 3/10, Glaze of Glory 6/10, Print Charming 6/10, Feat of Clay để đối chiếu 5/10. Các nhóm dùng cùng hạt giống ban đầu.
- Đã xem bốn đợt ở năm cỡ khung Chromium, gồm cảnh trong trận, thẻ kiểu đánh và bảng giáp.
- Kiểm tra cuối: 143 bài qua, tính cả các bài chạy lại riêng. Fuzz qua 56 ván, monkey qua 1.010 lượt bấm. `save-size` chạy 4.031 lần đóng băng và dựng lại trong 136 giây. Đối chiếu từng trường phát hiện lịch và danh sách đội quái có thể lệch, tái hiện được cả trên đợt 151. Giới hạn riêng của bài này tăng lên 180 giây.

## Đợt 156 — Soát lỗi và cân bằng (25/12/2026)

- Continue giữ lịch đội quái, kể cả khi không còn đội nào. Giữ đồng hồ Roll Call và Seams Legit, khôi phục liên kết giữa đòn đang chạy với linh hồn vũ khí chính hoặc phụ. Thử cả bản lưu trước đợt 156.
- Mỗi xe hàng và xiên chỉ bắt quái dọc phần đường nó vừa đi qua. Hai món Handle with Care dán chung vẫn luân phiên riêng. Kiểm tra quái bị giữ biến mất đúng lúc hết wave, không được tính thêm hạ gục.
- Sửa túi thứ ba của Three Bags Full rơi tim thiếu giá trị hồi máu. Tim tương tự trong bản lưu cũ vẫn nhặt được.
- Joint Venture nối tre nhanh hơn, thêm máu và tốc độ. Hem and Haw kéo cụm quái ra xa chân tướng để dễ nhìn và đỡ tự vây mình, bớt tia khi tuyệt chiêu đánh dấu nhiều con. Giảm giáp của Glaze of Glory và sát thương bản in của Print Charming.
- Bot Danger 3, 12 ván mỗi nhóm trên từng map: Joint Venture từ 5 lên 6 trận thắng ở Bronze Drum và từ 1 lên 3 ở Torii Story. Hem and Haw từ 9 xuống 7 ở Bronze Drum và từ 6 xuống 5 ở Torii Story. Đòn gánh và xiên thắng 6/12 so với 5/12 của Ivory Bamboo và Katana ở Torii Story. Kiểu đánh cấp IV ở Danger 5 thắng 9/12 khi giữ kiểu thường, 8/12 với kiểu thứ nhất, 10/12 với kiểu thứ hai.
- Bot mặc trọn bộ từ đầu ở Torii Story, Danger 4. Dye Hard và Feat of Clay đều thắng 7/12. Glaze of Glory từ 11 xuống 8/12. Print Charming từ 11 xuống 6/12. Cùng hạt giống ban đầu, mỗi nhóm còn ít ván.
- Bài `round-156` thử lưu giữa cảnh hỗn hợp và giả lập xoá trắng hình tướng/quái ở wave 6. Kho hình phục hồi trong Chromium, đã soi sân đông ở năm cỡ khung. Còn chờ thử trên điện thoại thật.
- Tổng cộng 145/145 bài qua sau khi chạy lại bài Extra Cheese. Bản cuối đạt 4.051 lần lưu rồi dựng lại, fuzz 123 ván, fuzz nhắm đúng đội hình từng lỗi 333 ván và monkey 1.261 lượt bấm.

## Bổ sung Book cho đợt 146–149 (25/12/2026)

- **Recipes** có Blind Date, năm đột biến, Abomination, bốn công thức bí mật và năm cặp Forbidden Fusion. Công thức bí mật hiện khi ghép được và giữ qua các ván.
- **Weapons** có đủ tám vũ khí Forbidden, nhiệm vụ Awakening, điều kiện Gilded, tám tính cách Living Weapons, bốn bậc Bond và bốn cặp linh hồn đặc biệt.
- Book nhận lại công thức bí mật nếu vũ khí vẫn nằm trong bản lưu cũ. Tiến độ nhận quà của từng trang giữ theo các mục sưu tầm cũ. Bài `book-arsenal` kiểm các mục mới, tải lại trang và bản lưu cũ.

## Chỉnh giao diện Reactions trong Book

- Mỗi thẻ hiện tên, hình, hai hiệu ứng cần ghép và ba vạch cấp. Critical Mass có thẻ riêng đầu mục. Thẻ chưa gặp có màu dịu hơn và vẫn mở được phần giải thích.
- Danh sách xếp lại theo chiều rộng màn hình. Bài `bad-chemistry` kiểm đủ 16 phản ứng, kích thước nút, phần chi tiết và thao tác bằng bàn phím.

## Bounty Office

- Nemesis thưởng 1, 2, 3 hoặc 5 Bounty Tokens theo chức. Tiêu token ở nút **Bounties** ngoài màn chính. Xu đã kiếm từ bản cũ vẫn dùng như trước.
- **Pink Slip Party** rải giấy thôi việc khi hạ Nemesis. **Gold File** thêm khung vàng cho hồ sơ Nemesis trong Book.
- **Foam Padding** giảm 15% máu tối đa của Nemesis. **Fine Print** bỏ kháng hệ vũ khí trong lần tái đấu. Chọn tối đa một món lúc nhận hẹn. Bài `bounty-office` thử mua, bỏ hẹn, dùng món và tiếp tục từ bản lưu.
- Bot Samurai ở Bronze Drum, Danger 3, thử 10 ván mỗi nhóm với Nemesis cấp Manager kháng Blade. Hạ được 5/9 lần gặp khi để trống, 8/10 với Foam Padding và 10/10 với Fine Print.

## Thu gọn shop ngoài ván vào Market (25/12/2026)

- Gom nút **Black Bazaar** và **Bounties** ngoài màn chính thành một nút **Market** duy nhất với biểu tượng sạp hàng riêng.
- Bên trong Market chia theo từng tab (**Bazaar**, **Bounties**), nhớ tab mở gần nhất và sẵn chỗ nối thêm các quầy ngoài ván về sau.
- Đã kiểm tra lại giao diện ở 5 cỡ khung Chromium, `widths` (21 cỡ màn hình), `home-shelf`, `bounty-office`, `wild-fusion`, `book-arsenal`, `round-100`, cùng `monkey` (938 lượt bấm) và `fuzz` (88 ván), đều sạch.

## Blurry Mart — Quầy Cryptids trong Market (đợt 156, 25/12/2026)

- **Tích Xu Cryptid (kiểu B):** Bắt được sinh vật bí ẩn trong trận cộng ngay **+1 Xu Cryptid** vào quỹ Market; đồng xu còn giữ chưa tiêu tới hết ván (thắng hay thua) sẽ tự động bỏ ống đem về thêm **+1 xu mỗi đồng** (có báo ở màn cuối ván, không cộng lặp khi Continue sang Endless).
- **Tab Cryptids (Blurry Mart)** trong Market gồm hai kệ:
  - *Souvenirs & keepsakes* (mua 1 lần): **Blurry Photo** (đạn địch chậm 28%, +6% né), **Foil Cap** (chặn 1 đòn mỗi 12 giây và giật quái xung quanh), **Porch Light** (cứ 11 giây thả đèn dụ quái thường rồi chớp choáng), **Fourth Sack** (tăng trần giữ xu trong ván lên 4, mỗi lần bắt rơi thêm ngọc và tim) mở khóa vào shop ván thường & Endless (viền tím, có mục riêng trong Book → Items); cùng **Gold Film** (khung vàng cho trang Cryptids trong Book và tấm ảnh chụp trong trận).
  - *Field gear* (đồ nghề tiêu hao, trang bị tối đa 1 món cho ván thường kế tiếp): **Cryptid Bait** (chắc chắn gặp ở wave 2, ưu tiên con chưa bắt), **Flash Bulb** (chụp bắt được thì chớp choáng quái xung quanh 2,5 giây và hút hết ngọc), **Double Print** (lần bắt đầu tiên trong ván rơi 2 đồng xu cả trong ván lẫn Market).
- Sửa kèm lỗi nhãn thưởng trên màn cuối ván ép hẹp nút "sắp mở" khi xoay ngang điện thoại (do `monkey` bắt được).
- Bot Samurai ở Bronze Drum, Danger 3 (12 ván mỗi bên): không mở kỷ vật thắng 67% (8/12), mở đủ 4 kỷ vật thắng 67% (8/12).
- Bài mới: `blurry-mart`; chạy qua 9/9 bài liên quan (`blurry-mart`, `cryptids`, `bounty-office`, `wild-fusion`, `cook`, `round-100`, `round-130`, `home-shelf`, `widths` 21 cỡ), soi 5 cỡ ảnh Chromium, `fuzz` 87 ván và `monkey` 942 lượt bấm đều sạch.

## Đợt 157 — Tools of the Trade (25/12/2026)

- Thêm **4 vũ khí gốc mới và 2 món hợp thể**: **Cymbal Crash** (hai nắp đồng kẹp choáng đám đông), **Paper Fan** (quạt gió quét quái và phản đạn địch ngược lại), **Spindle** (bắn con thoi kéo sợi chỉ, chạy cắt ngang sợi chỉ để kích nổ dọc đường dây), **Oil Lamp** (thả đám khói gom quái rồi bùng lửa). Ghép thành **Clash of Fans** (quạt lốc phản đạn + đập choáng) và **Smoke & Mirrors** (sợi chỉ lửa hút quái rồi nổ theo đường dây).
- Thêm **2 bộ giáp mới** (6 mảnh, tổng cộng 15 bộ): **Mirror Mail** (đứng yên một nhịp bật khiên gương phản đạn địch và chặn một đòn) và **Clockwork Coat** (chạy để lên dây cót, đầy cót tăng 45% tốc đánh trong 3 giây và phát sóng đồng). Cập nhật huy hiệu *Fashion Week* lên đủ 15 bộ.
- Trạng thái sợi chỉ, khói và cú đập nằm trong `W.trade` (`FROZEN`), lưu và Continue sạch giữa trận.
- Bot Samurai ở Bronze Drum, Danger 3 (10 ván mỗi nhóm): Mirror Mail thắng 7/10, Clockwork Coat thắng 6/10, cầm thử 4 vũ khí mới thắng 9/10 (so với 67% thường).
- Bài mới: `round-157`; chạy qua cùng `armor`, `stickers`, `fusions`, `round-100`, `round-130`.

## Đợt 158 — Three's a Charm (25/12/2026)

- Thêm **4 cặp Split Decision** cho các vũ khí cấp 4 (nâng tổng từ 28 lên **32**):
  - **Big Brolly**: *Gust Front* (phản đạn mọi hướng + quạt gió xuyên đám đông) vs *Storm Spire* (cắm ô gọi sét đánh và chắn đạn quanh nó).
  - **Lucky Cards**: *Stacked Deck* (chia 5 lá với lá Át Bích chính giữa luôn chí mạng) vs *Orbiting Deck* (4 lá xoay quanh người cắt quái rồi bắn tung ra khi hết vòng).
  - **Cartoon Anvil**: *Heavy Traffic* (thả liên tiếp 3 chiếc đe dọc hướng địch) vs *Iron Magnet* (hút quái gom lại rồi thả một cú đe khổng lồ).
  - **Reel Deal**: *Tackle Box* (quăng 3 dây câu kéo nhẹ và giật sét nối giữa các mục tiêu) vs *Sinker Swinger* (vung mồi câu nặng xoay vòng quét quái và nổ sóng nước).
- Thêm **4 món ghép ba (Triple Threat)** mới (nâng tổng từ 4 lên **8**): **Thunderclap** (`Bamboom + Cymbal Crash`), **Fanfare** (`New Year Revolver + Paper Fan`), **Loom & Doom** (`Sole Flare + Spindle`, mang đủ 3 hệ), và **Genie in a Pot** (`Take-Out + Oil Lamp`).
- Cập nhật `goodTurnWork` để kiểm tra bản lưu cho toàn bộ 6 trạng thái mới, và điều chỉnh sát thương các kiểu Split sau khi đo bằng bot.
- Bài mới: `round-158`; chạy qua cùng `split-decision`, `duct-tales`, `fusions`, `stickers`, `round-100`.

## Đợt 159 — Mix & Match + Myth II (25/12/2026)

- Thêm **Mix & Match** cho hệ thống giáp: mặc 3 món từ 3 bộ khác nhau kích hoạt combo riêng thay vì chỉ gom đủ 1 bộ. Gồm **5 tổ hợp đặt tên** phủ trọn 15 bộ giáp (**Jet Pack**, **Kintsugi**, **Craft Fair**, **Bramble Coat**, **Timepiece**) cộng thêm **Thrift Shop** cho mọi kiểu trộn 3 bộ khác nhau còn lại; đều có bản tăng cường khi cả 3 món từ Legend trở lên, hiện xem trước ngay trong bảng giáp và có kệ riêng trong Book → Armor.
- Thêm **8 vũ khí Myth II** (nâng tổng vũ khí Myth từ 12 lên **20**), mỗi món có tên chơi chữ, hình và cơ chế riêng: **Star Treatment** (`Shuriken`), **Extra Cheesy** (`Pizza Disc`), **Axe to Grind** (`Viking Axe`), **Ton of Fun** (`Cartoon Anvil`), **Bang for Your Buck** (`Bamboo Firecracker`), **Wild Card** (`Lucky Cards`), **Wish Fulfilled** (`Paper Lantern`), và **Pin Cushion** (`Voodoo Doll`).
- Bài mới: `round-159`; chạy qua cùng `rarity`, `armor`, `round-100`, `round-130`, `book-arsenal`.

## Đợt 160 — The Big 160 (25/12/2026)

- **Cân bằng quái và map qua toàn bộ 13 map (Danger 3, bot Samurai 10 ván/map):**
  - Hãm các quái gây sát thương vượt trội: **Dokkaebi** (giới hạn `max: 3`, giảm nhẹ sát thương & giãn nhịp ném chùy), **All Cracked Up / Humpty** (giảm sát thương, thu gọn vòng nhảy & thời gian lòng đỏ, chỉnh nhẹ HP map Checkmate Court), **Blew Its Top / Volc** (giới hạn `max: 3`, dịu đạn đá + giãn nhẹ dung nham Dragon Crater), **Sphinx Twice** (giãn nhịp tia sáng & báo trước rõ hơn), **Oni Joking** (giảm nhẹ sát thương & thu gọn vòng nổ thật), và **Goose Bumps** (giảm nhẹ sát thương chạm).
  - Trước → sau (Samurai, Danger 3, 10 ván/map): Bronze Drum `40% → 80%`, Checkmate Court `30% → 70%`, Dragon Crater `40% → 90%`, Torii Story `50% → 60%`, Cursed Sands `60% → 50%` (sát thương Sphinx `75 → 45`).
- Cập nhật `AGENTS.md`, `STRUCTURE.md`, sửa số đếm cố định ở `weapons-2` và `weapons-3` theo tổng mới (48 vũ khí gốc, 32 vũ khí hợp thể/ghép ba).
- Bài mới: `round-160` kiểm tra chéo toàn bộ hệ thống đợt 157–159 cùng băng keo, sticker, Blurry Mart, lưu/Continue và 5 cỡ màn hình.
- Kiểm tra toàn diện: trọn bộ **152/152** bài qua (gồm `round-157`–`160`, `weapons-2`, `weapons-3`, `widths` 21 cỡ, `save-size`), `fuzz` **65 ván** sạch, `monkey` **1.201 lượt bấm** sạch, và đã soi ảnh ở 5 cỡ khung hình.

## Bổ sung trang Pets trong Book (26/12/2026)

- Thêm trang **Pets** (trang thứ 14) vào **Book**, chia hai mục *Companions* (8 thú cưng mua bằng xu) và *Book Rewards* (3 thú cưng quà Book).
- Bấm vào từng ô thú cưng để xem xuất xứ, mô tả, số wave đã đồng hành (`META.st.pw`) và mua/dắt theo hoặc cất về trại ngay trong sổ.
- Thêm quà nửa trang (**60 xu**) và quà trọn trang là bộ trang phục thứ 15 **Best in Show** (*Treats All Around*: thú cưng ra chiêu nhanh hơn 25%, mỗi 25 quái hạ rơi 1 tim hồi máu, kèm hạt dấu chân riêng).
- Bài mới: `book-pets`; chạy qua cùng `book-tabs`, `book-arsenal`, `round-130`, `pets`, `outfits`, `outfit-perks`, `round-100`, `widths`.

## Tối ưu hiệu năng map Shell Shocked (Cổ Loa) và kiểm tra thời tiết trên điện thoại (26/12/2026)

- **Giảm giật lag map 13 (Shell Shocked / Cổ Loa):**
  - Bỏ 3 lượt `setLineDash` dày trên cung tròn lớn và lượt `setLineDash` động khi xoay tường trong `drawWalls()` (`js/maps/loa.js`), gom mỗi lớp tường thành một path duy nhất, thay mạch gạch bằng các nét thẳng xoay theo tường và vệt xoay bằng viền vàng nhấp nháy nhẹ.
  - Bỏ qua các đoạn tường, mạch gạch, trụ cổng và nỏ thần nằm ngoài khung nhìn camera (`drawWalls(ox, oy, vw, vh)`), giảm tải vẽ trên màn hình điện thoại (chi phí vẽ tường giảm khoảng 6 lần, từ ~10ms xuống ~1,6ms mỗi khung ở DPR=2; thời gian vẽ lúc tường xoay với đàn quái giảm từ 44,2ms xuống 32,3ms).
  - Loại bỏ việc cấp phát mảng tạm trong `wallGap()` và `gateway()` ở mỗi bước mô phỏng 120 Hz.
- **Kiểm tra thời tiết trên điện thoại:** đã đo và soi ảnh trên 4 cỡ màn hình điện thoại dọc & ngang (`390×844`, `360×640`, `844×390`, `640×360`); nút dự báo trong shop (`.skyb`), ô báo thời tiết trong trận (`#ills .sky`) và hiệu ứng mưa/tuyết/gió/nắng/sét/cầu vồng đều hiện đầy đủ, không tràn viền.
- Kiểm tra 9/9 bài (`map-loa`, `map-sky`, `sky`, `smooth`, `slow-frames`, `round-100`, `round-156`, `widths`, `book-pets`) qua sạch, `NO DUPS`.

## Bảng Quests riêng (26/12/2026)

- Dời ba nhiệm vụ từ Awards sang **Quests → Ongoing**, giữ tiến độ và cách nhận xu tự động.
- Thêm ba nhiệm vụ **Daily** và ba nhiệm vụ **Weekly**. Đổi ngày lúc 0 giờ và đổi tuần vào thứ Hai theo giờ địa phương. Cả hai nhóm tự trả xu, tính vào huy hiệu Errand Runner và bỏ qua Practice.
- Bài `quest-board` kiểm đổi ngày, đổi tuần, tải lại, gộp bản lưu và đủ ô trên bảng Quests.
- Sửa mốc số trang trong bài `nemesis` theo Book hiện tại đã có 14 trang.
- Bot Samurai ở Bronze Drum, Danger 3, thắng 7/10 ở cả hai lượt chạy cùng hạt giống; lượt bật nhiệm vụ ngày và tuần hoàn thành đủ sáu mục, được thêm 157 xu.
- Tổng cộng 154/154 bài qua sau khi chạy lại bài Nemesis. Fuzz qua 44 ván, monkey qua 488 lượt bấm và đã soi bảng Quests ở năm cỡ khung.

## Súng Tune Up (26/12/2026)

- **Run of the Mill** lên đạn xuyên khi chạy liên tục. **Back Pay** bắn thêm vào quái ở phía đối diện mục tiêu. **Rubber Stamp** đóng dấu lên quái, phát thứ hai kích nổ quanh nó.
- Ba khẩu thuộc hệ Ranged, lên cấp II–IV bằng **Tune Up** trong shop với giá gốc 22, 40 và 65 ngọc. Không Merge, Fuse, Blind Date hay bị hút bởi Forbidden Fusion. Dán băng keo vẫn được.
- Có hình riêng và thẻ trong Book. Bài `tune-up` kiểm đòn, dấu trong bản lưu, nâng món chính và phụ, cùng các đường ghép bị khóa.
- Bot Samurai ở Bronze Drum, Danger 3, thắng 8/10 ván khi khởi đầu với ba súng mới và dùng Tune Up, so với 9/10 khi khởi đầu với Revolver, Magic Crossbow và Snow Globe. Hai nhóm dùng cùng hạt giống ban đầu.
- 155/155 bài qua sau khi cập nhật bài kiểm công thức để chừa ba súng Tune Up. Fuzz qua 60 ván, monkey qua 448 lượt bấm và đã soi bảng Tune Up ở năm cỡ khung.

## Thưởng tiền Market trong Quests (26/12/2026)

- **Daily:** chụp một cryptid để nhận thêm 1 Cryptid Coin. **Weekly:** thắng hai ván thường từ Danger 3 để nhận 1 Black Pearl. **Ongoing:** mỗi ba quái truy nã bị hạ tặng 1 Bounty Token.
- Thưởng tự cộng vào từng ví Market. Cập nhật chỗ hướng dẫn kiếm tiền trong Book và Market. Bài `quest-board` kiểm đủ thẻ, ví, đổi kỳ, gộp bản lưu và tiến độ nhiệm vụ truy nã.
- Bot Samurai qua 10 ván Bronze Drum, Danger 3, nhận thêm 1 Cryptid Coin, 1 Black Pearl và 4 Bounty Tokens từ nhiệm vụ. Hai lượt dùng cùng hạt giống và đều thắng 10/10. Fuzz qua 28 ván, monkey qua 552 lượt bấm.
- Toàn bộ 155 bài qua, có chạy lại Blurry Mart. Bài này đã được cố định ngày và tách kiểm tra Foil Cap khỏi hiệu ứng né ngẫu nhiên của Blurry Photo. Ba lượt chạy riêng sau đó đều qua.

## 161 · Practice Exit & Run Actions (26/12/2026)

- Thoát Practice ngay trên HUD hoặc trong Pause. Nếu vào từ Book, quay lại đúng trang đang đọc. Ván lưu và tiến trình thật vẫn giữ nguyên.
- Trong Pause của trận thật, **Restart** bắt đầu lại theo chế độ đang chơi và **End the Run** đóng ván hiện tại. Hai nút đều hỏi xác nhận. Xu Cryptid chưa dùng được gửi vào Market như khi kết thúc ván.
- Bài `run-actions` kiểm quay lại Book, giữ ván thật trong lúc tập, hủy xác nhận, chơi lại và xóa ván đã kết thúc. Đã xem giao diện ở năm cỡ khung.

## 162 · Tune Up V (26/12/2026)

- **Run of the Mill**, **Back Pay** và **Rubber Stamp** có cấp V với giá gốc 165 ngọc. Từ IV lên V tăng 50% sát thương cơ bản và giảm khoảng 12% thời gian giữa hai lần bắn.
- **Overdrive** bắn xuyên xa và rộng hơn khi chạy. **Triple Entry** bắn ngược mạnh hơn và trúng tối đa ba quái phía sau. **Seal of Approval** giữ dấu 4 giây và làm cú nổ rộng, mạnh hơn.
- Ba ngoại hình mới xuất hiện trong trận, shop, Practice và Book. Book hiện giá gốc, tác dụng và cấp cao nhất đã đạt. Súng dán làm món phụ vẫn nâng V và lưu được.
- Bài `tune-up` kiểm ba hiệu ứng cấp V, giá, số ngọc thiếu, bản lưu, Book và túi đồ Practice có nhiều loại vũ khí.
- Bot Samurai ở Bronze Drum, Danger 3, mua được cấp V trong cả 10 ván và thắng 9/10. Lượt so sánh giới hạn ở cấp IV thắng 10/10. Hai lượt dùng cùng hạt giống ban đầu.
- Toàn bộ 156 bài qua sau khi chạy lại các bài trượt ở lượt đầu. Monkey qua 789 lượt bấm. Fuzz hạt `527361` qua 53 ván. Hạt `39986986` vượt ngưỡng kiểm tra 400 viên đạn ở Endless wave 21, tái hiện cùng số đạn (405) trên bản trước đợt 161.

## 163 · Lucky Draw (26/12/2026)

- Mở **Market → Lucky Draw**. Banner đổi vào 00:00 thứ Bảy theo UTC+7. Kỳ đầu là **Neon Overdrive** cho Run of the Mill, tiếp theo là **Midnight Ledger** cho Back Pay và **Cherry Seal** cho Rubber Stamp. Viền Passport **Marquee Frame** và hiệu ứng hạ trùm **Curtain Call** có trong cả ba kỳ.
- Qua mỗi wave trước trùm trong ván thường nhận 1 điểm và hạ trùm nhận 3. Cứ 10 điểm tự đổi 1 vé, tối đa 2 vé mỗi tuần. Giữ vé và tối đa 9 điểm lẻ qua tuần. Điểm được lưu ngay và cùng một wave trong một ván chỉ tính một lần.
- Mỗi vé quay một lượt. Tỉ lệ món nổi bật 20%, hai món còn lại mỗi món 40%. Lượt thứ tám bảo đảm món nổi bật sau bảy lượt hụt. Bộ đếm đi qua kỳ mới. Đồ trùng nhận 1 tem, 3 tem đổi một skin từ kỳ đã qua.
- Thêm **Book → Limited** để xem bộ sưu tập, trang bị và đổi tem. Các phần thưởng là ngoại hình.
- Bài `lucky-draw` kiểm mốc thứ Bảy, điểm khi qua wave và hạ trùm, tải lại, hạn mức, mốc bảo đảm, đổi tem và gộp biên nhận. Đã xem banner ở năm cỡ khung.
- Bot Samurai ở Bronze Drum, Danger 3, kiếm đủ hai vé sau hai ván thắng. Hai lượt đo trước và sau với cùng hạt giống đều thắng 10/10. Toàn bộ 157 bài qua sau khi cập nhật bài kiểm 15 trang Book. Fuzz qua 44 ván, monkey qua 749 lượt bấm.

## Book tab labels (26/12/2026)

- Hiện tên dưới biểu tượng của từng tab Book ở mọi cỡ khung. Nhóm đầu trang Items có tiêu đề Shop Items.

## Sửa lỗi NaN trong trận (27/12/2026)

- Sau 99 giây đứng yên, tướng không có nội tại Iaido từng kích nhầm đòn tích lực của Samurai. Đòn đánh dùng hệ số không có, làm máu quái và số sát thương hiện NaN. Chỉ tướng có nội tại này mới được tích lực và dùng hệ số của nó.
- Chặn sát thương NaN hoặc vô hạn trước khi trừ máu, kể cả khi giá trị sai phát sinh sau khi tính hệ số. Đòn lỗi không còn làm quái kẹt máu hoặc khiến người chơi thua ngay.
- Bài `combat-nan` tái hiện ca đứng yên lâu trên Chromium giả lập điện thoại, kiểm đòn tích lực của Samurai vẫn hoạt động và đòn hợp lệ vẫn trừ máu.
- Toàn bộ 158 bài kiểm tra qua. Fuzz qua 51 ván với hạt `527361`. Monkey qua 543 lượt bấm.

## Character Stats trong Settings (27/12/2026)

- Thêm **Pause → Settings → Character Stats** để xem máu hiện tại và tối đa, tốc độ chạy, chí mạng, giáp, sát thương, tốc độ đánh, tầm đánh, hồi máu, tầm nhặt và cơ hội hồi máu khi hạ quái.
- Trong trận đọc chỉ số và hiệu ứng đang có trên tướng. Giữa các wave tính lại từ trang bị, tài năng và các hiệu ứng theo ván. Phần thưởng riêng theo vũ khí hoặc mục tiêu áp dụng khi ra đòn.
- Bài `character-stats` kiểm số liệu từ đồ và buff, cập nhật khi đổi trang bị tại Shop, cùng năm cỡ màn hình. Bot Samurai ở Checkmate Court, Danger 3, cho kết quả giống nhau trước và sau trong kịch bản cố định, thắng 8/10 ván mỗi lượt. Toàn bộ 159 bài qua, fuzz qua 53 ván và monkey qua 691 lượt bấm.
## Myth Mastery (27/12/2026)

- Cả 20 vũ khí Myth dùng dạng cố định với sức mạnh cơ bản tương đương cấp III cũ. Myth không Merge, Fuse, Blind Date hay bị Forbidden hấp thụ. Ván lưu cũ tự đổi về dạng cố định và giữ các thuộc tính đi kèm như sticker và băng keo.
- Mỗi món có một thử thách riêng trong ván thường và Endless. Hoàn thành sẽ mở vĩnh viễn một cách đánh thay cho hiệu ứng Myth ban đầu. Chọn **Original** hoặc kiểu mới trong bảng chi tiết của món đang cầm ở Shop. Lựa chọn và nhịp đòn thay thế đi theo ván đang chơi.
- **Book → Weapons → Myths** hiện mục tiêu, tiến độ, mô tả kiểu đánh và dấu đã mở Mastery. Tỉ lệ gặp Myth giữ nguyên. Giá mua bán của Myth dùng cùng một mốc cố định.
- Bài `myth-mastery` kiểm cả 20 thử thách bằng đòn đánh trong trận, chặn ghép, mở và đổi kiểu đánh, Continue, Book và năm cỡ màn hình. Bot Samurai ở Bronze Drum, Danger 3, với Edge Lord có sẵn thắng 9/10 trên bản trước, 10/10 với Original và 9/10 với Long Shadow.
- Toàn bộ 160 bài qua, gồm `start-menu` và `save-size` khi chạy lại riêng. Fuzz qua 46 ván với hạt `527361`, monkey qua 618 lượt bấm và `widths` qua 21 cỡ màn hình.
## Lucky Draw · Ticket Tear (28/12/2026)

- Thêm lối vào **Lucky Draw** ngay trên màn chính, cạnh các nút Market và Book. Banner hiện rõ món nổi bật, thời gian đổi kỳ, vé, tem, tỉ lệ và tiến độ vé tuần.
- Bấm **Draw** để xé vé rồi bật thẻ thưởng. Món nổi bật có ánh vàng riêng, món trùng hiện số tem nhận được. Bấm hình món vừa nhận để mở chi tiết trong Limited.
- Lượt quay ghi biên nhận trước hiệu ứng. **Skip** cho xem thưởng ngay, đóng bảng giữa chừng vẫn giữ kết quả, và chế độ giảm chuyển động hiện thưởng tức thì.
- Bài `lucky-draw` kiểm lối vào từ màn chính lẫn Market, mở và bỏ qua hiệu ứng, bấm liên tiếp, đóng giữa chừng, Limited và tải lại.
- Đã xem banner và lối vào ở năm cỡ màn hình. Bot Samurai ở Bronze Drum, Danger 3, với cùng chuỗi ngẫu nhiên thắng 10/10 trước và sau. Fuzz qua 74 ván với hạt `527361`, monkey qua 757 lượt bấm.
- Đủ 160 bài kiểm tra qua sau khi chạy lại. Bài `widths` kiểm 21 cỡ màn hình, gồm nút Continue ở 340px. Sửa bài `round-160` để tính cả quái đã bị hạ và xoá khỏi sân.
## Sửa tiến độ Strangers trong Book (28/12/2026)

- Số ở tiêu đề, thanh tiến độ và điều kiện nhận quà nay cùng đếm các ô Strangers đã mở. Bỏ qua khóa cũ không tương ứng với ô nào và ô chưa ghi nhận đã gặp.
- Sửa trường hợp 18 ô đã mở nhưng tiêu đề hiện **20/19**. Dữ liệu lần gặp và quà đã nhận được giữ nguyên.
- Bài `round-130` tái hiện số đếm dư, rồi kiểm bộ đếm, thanh tiến độ và quà ở cả 18/19 và 19/19.
- Đã xem trang ở năm cỡ màn hình. Bot Samurai ở Bronze Drum, Danger 3, cho cùng kết quả 10/10 trước và sau. Fuzz qua 59 ván với hạt `527361`. Monkey qua 995 lượt bấm.
- Đủ 160 bài kiểm tra qua sau khi chạy lại bài `doors`.
