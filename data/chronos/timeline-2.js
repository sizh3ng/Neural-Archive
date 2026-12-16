window.WORLDS = window.WORLDS || { ouroboros: {}, chronos: {} };

window.WORLDS.chronos.timeline2 = {
  id: 'timeline-2',
  theme: 'apocalypse',
  icon: '✦',
  navTitle: 'Tuyến 2 · Hải Đăng',
  title: 'Ngọn Hải Đăng Giữa Trời Sao',
  subtitle: 'Năm Thứ 10 Kỷ Nguyên Tận Thế — Apocalypse',
  metaChips: [
    { label: 'Mốc thời gian', value: 'Tự chọn số ngày đếm ngược' },
    { label: 'Chủng loài', value: 'Bốn nhóm' }
  ],
  bannerQuote:
    'Định hướng Trải nghiệm: Sinh tồn qua vùng đất chết, thu thập Nguyên Hạch (Tinh hạch Cấp 5) và tiến lên đỉnh Tàn tích Tháp Aeterna (độ cao 600 mét) để quyết định vận mệnh của Tháp Thanh Tẩy và tương lai của bốn chủng loài.',
  subTabs: [
    {
      id: 'species',
      label: 'Chủng loài',
      blocks: [
        {
          type: 'species-codex',
          title: 'Hệ Sinh Thái Sinh Tồn & Săn Mồi (Năm Thứ 10)',
          hint: 'Gạt giữa Bốn Nhóm Sinh Tồn và Bầy Đàn Zombie tiến hóa',
          racesCallout: {
            tone: 'warn',
            title: 'Khí quyển Thời Tận Thế (Năm thứ 10)',
            text: 'Mười năm sau Ngày Số 0, bầu trời bị che kín bởi mây tro bụi xám xịt và những cơn **Mưa Bào Tử Đỏ** tanh nồng; đêm xuống là cái lạnh cắt da dưới ánh **Cực quang đỏ máu** từ bức xạ Tinh hạch.'
          },
          zombiesCallout: {
            tone: 'lore',
            title: 'Hệ Sinh Thái Săn Mồi Tiến Hóa (Không còn xác thối chậm chạp)',
            text: 'Zombie thối rữa chậm chạp của những năm đầu đã tuyệt chủng hoàn toàn. Sau 10 năm chọn lọc tự nhiên dưới virus *Nectar*, phần thịt thối đã rụng sạch, chuyển hóa thành các bó cơ-sừng dẻo dai và mạng lưới thần kinh phát quang với vùng tim hoặc hộp sọ luôn tỏa nhiệt ấm nóng. Chúng vận hành như một hệ sinh thái săn mồi có phân công chức năng chặt chẽ.'
          },
          races: [
            {
              id: 't2-esper',
              tone: 'esper',
              badge: 'CHỦNG LOẠI 01',
              title: 'Dị năng giả (Espers)',
              summary:
                'Giữ nguyên hình dáng con người và thức tỉnh siêu năng lực (nguyên tố, không gian, tâm linh, cường hóa...). Thống trị các pháo đài an toàn với sự kiêu ngạo và đấu đá chính trị.',
              sections: [
                {
                  title: 'Cái giá sinh học & Văn hóa',
                  bullets: [
                    '**Phản phệ quá tải:** Sử dụng dị năng quá tải sẽ đốt cháy năng lượng Tinh hạch trong máu, làm nổi những đường **vân tinh thể phát sáng nóng rát dưới da**, gây chảy máu mũi/mắt và kích hoạt tiếng gào thét ảo giác từ ký ức chết chóc của viên hạch.',
                    '**Thú vui thượng lưu:** Giới thượng lưu ở *Vòm Trắng* thường ngâm *Vân Hạch* vào bình để ủ thứ **"Trà Tâm Hạch"** tỏa sóng an thần nhẹ.'
                  ]
                }
              ]
            },
            {
              id: 't2-mutant',
              tone: 'mutant',
              badge: 'CHỦNG LOẠI 02',
              title: 'Người biến dị (Mutants)',
              summary:
                'Vừa có dị năng vừa biến đổi hình thái động vật (mọc tai thú, đuôi, sừng, vảy, cánh...). Thể chất, tốc độ hồi phục và sức chiến đấu trực diện vượt trội hơn hẳn Dị năng giả.',
              sections: [
                {
                  title: 'Bản năng động vật & Các hệ thú',
                  paragraphs: [
                    'Chịu chi phối mạnh bởi **bản năng động vật, đôi lúc bộc trực, ngây ngô và thuần tính**:'
                  ],
                  bullets: [
                    '**Hệ Mèo / Báo:** Độc lập, kiêu kỳ nhưng dễ bị thu hút bởi đốm sáng hay hơi ấm nơi an toàn.',
                    '**Hệ Chó / Sói:** Thẳng thắn, không biết nói dối, trung thành bảo vệ đồng đội đến cùng và hay giấu đồ ăn.',
                    '**Hệ Chim:** Nhạy cảm với gió, thích đậu trên cao sưu tầm vật lấp lánh và yêu tự do.',
                    '**Hệ Bò sát:** Điềm tĩnh nhưng sợ rét đêm.'
                  ]
                },
                {
                  title: 'Số phận tại Tân Eden & Bộ Lạc Tự Do',
                  bullets: [
                    '**Tại Tân Eden:** Một số dễ bị *Dị năng giả* lừa đeo vòng cổ ở *Tân Eden* làm bia đỡ đạn hoặc bị săn bắt vào *Nhà Kính* (và khi bị tổn thương quá giới hạn sẽ rơi vào trạng thái **Cuồng hóa** không phân biệt địch ta).',
                    '**Các Bộ Lạc Người Biến Dị Tự Do (Rừng Huyết Thực):** Cực kỳ căm ghét vòng cổ, sống theo luật bầy đàn, thích nhai **"Cỏ Bạc Hà Huyết"** để kìm hãm cơn *Cuồng hóa*, và bày tỏ sự tin cậy hay tán tỉnh bằng cách tặng con mồi tươi hoặc viên Tinh hạch đẹp nhất chứ không biết nói lời hoa mỹ.'
                  ]
                }
              ]
            },
            {
              id: 't2-human',
              tone: 'human',
              badge: 'CHỦNG LOẠI 03',
              title: 'Người thường (Homo Sapiens)',
              summary:
                'Không có dị năng cũng không có Tinh hạch, bị chà đạp dưới đáy xã hội và đứng bên bờ tuyệt chủng — được dân chợ đen gọi là "Thịt Sạch".',
              sections: [
                {
                  title: 'Sinh tồn ranh ma bên bờ tuyệt chủng',
                  bullets: [
                    'Những kẻ sống sót sau 10 năm đều cực kỳ ranh ma, uống **"Rượu Tro (Ash-Brew)"** 70 độ để chống rét và rửa vết thương bào tử.',
                    'Sinh tồn bằng độc dược, bẫy rập, khung giáp vỏ sừng ghép và vũ khí sinh học khảm Tinh hạch chế tác từ *Tổ Hợp Dây Cót Đen*.'
                  ]
                }
              ]
            },
            {
              id: 't2-zombie',
              tone: 'zombie',
              badge: 'CHỦNG LOẠI 04',
              title: 'Zombie có ý thức / Bán Nguyên Thể',
              summary:
                'Đối với lũ Zombie tiến hóa sau 10 năm, máu thịt và Tinh hạch của Dị năng giả cùng Người biến dị là mồi ngon tuyệt đỉnh.',
              sections: [
                {
                  title: 'Sinh lý học & Đặc quyền',
                  bullets: [
                    'Giữ được ngoại hình gần như người thật với làn da trắng lạnh như cẩm thạch, đôi mắt **đồng tử kép Ouroboros** và viên Tinh hạch đập trong lồng ngực tĩnh lặng.',
                    'Sở hữu sức mạnh thể chất phi thường cùng **Sóng Não Thống Lĩnh** (nghe thấy nhịp đói khát của bầy đàn từ xa, có thể ra lệnh hoặc xua đuổi *Kẻ Trinh Sát / Thợ Gặt* cấp thấp).',
                    'Miễn nhiễm 100% với *Mưa Bào Tử Đỏ*, khí độc và thực vật ăn thịt ở *Rừng Huyết Thực*; có thể đi lại tự do giữa bầy xác sống mà không bị tấn công.'
                  ]
                },
                {
                  title: 'Cơ chế Hồi phục & Cơn Đói Huyết Thực',
                  bullets: [
                    'Dạ dày đã ngừng hoạt động nên không thể tiêu hóa thức ăn thường hay dùng thuốc y tế của con người. Để tự chữa lành vết thương hoặc nối liền cơ thể bị đứt gãy, họ buộc phải hấp thụ trực tiếp **Tinh hạch** hoặc uống **máu tươi giàu năng lượng của Dị năng giả / Người biến dị**.',
                    'Nếu nhịn đói quá lâu hoặc ngửi thấy mùi máu tươi ở cự ly gần, **Cơn Đói Huyết Thực** sẽ trỗi dậy làm đồng tử kép Ouroboros rực sáng và tỏa ra mùi tử khí lạnh lẽo.',
                    'Họ phải luôn che giấu thân phận dưới lớp áo choàng/mặt nạ khi vào chợ đen để tránh bị săn làm hàng **"Thẻ Đen"**, đồng thời luôn bị các **Nguyên Thể Cấp 4–5** coi là mục tiêu cần thôn tính Tinh hạch.'
                  ]
                }
              ]
            }
          ],
          zombies: [
            {
              id: 'z-scout',
              stepRole: '01 · RADAR CẢNH GIỚI',
              shortName: 'Kẻ Trinh Sát',
              badge: 'ĐÀI THU ÂM SỐNG',
              title: '1. Kẻ Trinh Sát (Đài Thu Âm Sống)',
              subtitle: 'Mắt thần & Còi báo động trên cao của bầy đàn',
              roleText:
                '**Hệ thống radar cảnh giới, định vị con mồi từ xa và truyền tin điều phối bầy đàn.** Chúng hầu như không trực tiếp tham chiến cận chiến mà ẩn mình ở các vị trí hiểm yếu trên cao để làm "mắt thần" và "còi báo động" cho toàn bộ khu vực.',
              anatomyText:
                'Thân hình gầy guộc, tứ chi dài ngoằng có giác bám sinh học để treo ngược trên vách tường cao hoặc gầm cầu. Đôi mắt đã tiêu biến hoàn toàn; thay vào đó hộp sọ và lồng ngực **nứt toác, nở bung ra như một đóa hoa thịt màu đỏ sẫm**, bên trong có hàng trăm sợi râu thần kinh mảnh như tơ liên tục rung rinh trong gió để "nếm" phân tử mùi máu và bức xạ Tinh hạch của Dị năng giả/Người biến dị từ cách hàng cây số. Ngay khi khóa được tọa độ con mồi, cổ họng chúng phồng to, phát ra luồng sóng âm tần số cao chói tai để dẫn đường cho các chủng săn mồi khác ập tới.'
            },
            {
              id: 'z-harvester',
              stepRole: '02 · VÂY BẮT SỐNG',
              shortName: 'Thợ Gặt',
              badge: 'BẦY SĂN DÂY CÁP',
              title: '2. Thợ Gặt (Bầy Săn Dây Cáp)',
              subtitle: 'Lực lượng truy kích tốc độ cao',
              roleText:
                '**Lực lượng truy kích tốc độ cao, vây bắt bầy đàn và thu gom "con mồi sống" về tổ.** Nhiệm vụ chính của chúng không phải là xé xác con mồi ngay tại chỗ mà là làm tê liệt, trói chặt và kéo lê những Dị năng giả hoặc Người biến dị còn thở về nộp cho *Mẫu Thể* hoặc các cá thể cấp cao hơn.',
              anatomyText:
                'Toàn bộ da ngoài đã bong tróc, phơi bày những bó cơ khô đét, đen nhánh xoắn chặt vào nhau như **dây cáp thép sinh học bện quanh khung xương xám tro**. Chúng di chuyển bằng cả bốn chi với tốc độ kinh hoàng và sự phối hợp ăn ý theo đàn. Từ cổ tay hoặc kẽ xương sườn của Thợ Gặt có thể phóng ra những sợi gân/tơ sinh học có gai ngược cực kỳ dẻo dai dùng để quấn trói, cắt đứt gân cốt và kéo con mồi về hang ổ.'
            },
            {
              id: 'z-broodmother',
              stepRole: '03 · LÒ ẤP BÀO TỬ',
              shortName: 'Mẫu Thể',
              badge: 'PHÁO ĐÀI HẬU CẦN',
              title: '3. Mẫu Thể (Lò Ấp Bào Tử Di Động)',
              subtitle: 'Trung tâm hậu cần, cải tạo khí quyển & sinh sản',
              roleText:
                '**Pháo đài sinh học di động, trạm ấp nở biến chủng mới, cải tạo môi trường khí quyển và hồi phục cho bầy đàn.** Mẫu Thể đóng vai trò là trung tâm hậu cần và sinh sản: nơi nào Mẫu Thể đi qua, nơi đó bị bao phủ bởi sương độc làm suy yếu con người và cường hóa lũ Zombie.',
              anatomyText:
                'Khổng lồ, nặng nề như sự kết hợp giữa quái vật và thực vật ăn thịt. Nửa thân dưới kéo lê những chùm rễ thịt cắm xuống đất để hút chất dinh dưỡng; phần lưng mọc đầy **những túi nang bán trong suốt màu đỏ đục đang phập phồng** (bên trong lớp màng nhầy dùng để giam giữ và đồng hóa xác của các Dị năng giả/Người biến dị mà *Thợ Gặt* kéo về, biến họ thành các *Đao Phủ* mới). Các lỗ khí khổng trên bả vai Mẫu Thể liên tục phun ra những cơn **Mưa Bào Tử Đỏ** làm giảm tầm nhìn, gây ảo giác và tiết dịch sinh học chữa lành vết thương cho các Zombie xung quanh.'
            },
            {
              id: 'z-executioner',
              stepRole: '04 · ĐỘT KÍCH NẶNG',
              shortName: 'Đao Phủ',
              badge: 'CỖ MÁY ĐỒ TỂ',
              title: '4. Đao Phủ (Cỗ Máy Đồ Tể & Xác Sống Dị Năng)',
              subtitle: 'Phân hóa hai nhánh cực đoan phá công sự',
              roleText:
                '**Lực lượng đột kích hạng nặng, phá vỡ công sự phòng thủ và đồ sát trực diện.** Khi bầy săn gặp phải các đội Dị năng giả mạnh, xe bọ giáp sinh học hoặc tường chắn kiên cố mà *Thợ Gặt* không thể xuyên thủng, Đao Phủ sẽ được điều tới như những cỗ xe tăng sống để nghiền nát mọi sự kháng cự.',
              anatomyBullets: [
                '**Nhánh Cận chiến:** Được bao bọc bởi **lớp giáp sừng trắng đục hoặc gai xương sắc lẹm** dày tới mức đạn và mũi gai sinh học thông thường không thể bắn thủng, hai cánh tay hóa thành lưỡi đao xương khổng lồ.',
                '**Nhánh Dị năng:** Chính là xác của những Dị năng giả hoặc Người biến dị bị *Mẫu Thể* đồng hóa hoàn tất, trên làn da xám tro nổi chằng chịt **mạch máu phát sáng màu lam/đỏ của Tinh hạch**, vẫn giữ được khả năng phóng tia lửa điện, lửa đen hoặc hình thái biến dị hung bạo lúc còn sống.'
              ]
            },
            {
              id: 'z-prime',
              stepRole: '05 · BỘ NÃO TỐI CAO',
              shortName: 'Nguyên Thể',
              badge: 'CHÚA TỂ ĐÊM TRƯỜNG',
              title: '5. Nguyên Thể (Chúa Tể Đêm Trường)',
              subtitle: 'Đỉnh chuỗi thức ăn & Trí tuệ hoàn chỉnh',
              roleText:
                '**Bộ não tối cao (có Tinh Hạch Cấp 4 - Cấp 5), thống lĩnh mạng lưới sóng não toàn vùng và giăng bẫy chiến thuật.** Nguyên Thể nằm ở đỉnh chuỗi thức ăn, có khả năng điều khiển đồng bộ hàng ngàn cá thể từ *Kẻ Trinh Sát* đến *Đao Phủ* như một đạo quân chính quy, thậm chí biết lợi dụng lòng tham Tinh hạch của con người để dụ các đội thợ săn vào chỗ chết.',
              anatomyText:
                'Tiến hóa ngược về hình thái nguyên vẹn, đẹp ma mị như người thật không một vết lở loét. Làn da trắng bệch mịn màng như đá cẩm thạch lạnh, đôi mắt mang **đồng tử kép Ouroboros phát sáng đỏ thẫm hoặc tím nhạt**, dưới lớp da ngực trái thấp thoáng ánh sáng ấm áp của viên *Nhãn Hạch / Nguyên Hạch*. Chúng có trí tuệ hoàn chỉnh, biết giao tiếp và đôi khi vô thức lẩm bẩm những mảnh ký ức hoặc giữ lại một thói quen cố chấp từ thời còn là con người trước tận thế.'
            }
          ]
        }
      ]
    },
    {
      id: 'cores',
      label: 'Tinh hạch',
      blocks: [
        {
          type: 'flashcards',
          title: '5 Cấp Độ Tinh Hạch & Thang Tỷ Giá Giao Dịch',
          hint: 'Chạm thẻ để lật ↻',
          items: [
            {
              level: 'CẤP 1',
              name: 'Phôi Hạch',
              symbol: '◇',
              tone: 'tier1',
              tagline: 'Nhộng thần kinh sơ khai',
              morphology: 'Hạt giống hóa thạch màu xám đục có sợi tơ thần kinh mờ ảo.',
              value:
                '1 Phôi Hạch đổi **1 chai nước lọc sạch (500ml) + 2 thanh "Lương khô xám"**, hoặc **5–8 mũi gai xương/đạn nang sinh học**, hoặc **1 đêm ngủ lều tạm** ở *Ga Đèn Đỏ*.'
            },
            {
              level: 'CẤP 2',
              name: 'Vân Hạch',
              symbol: '◈',
              tone: 'tier2',
              tagline: 'Thủy tinh xoắn kép DNA',
              morphology: 'Thủy tinh mềm trong suốt có hai sợi DNA màu trắng xoắn kép đang chảy trôi như chất lỏng.',
              value:
                '*(~15–20 Phôi Hạch)*: Đổi **1 ống Thuốc Ức Chế** tiêu chuẩn, hoặc **1 khẩu súng phóng gai/đao sinh-cơ khí cải tiến** tại *Tổ Hợp Dây Cót Đen*, hoặc **1 bộ mặt nạ lọc bào tử** loại tốt.'
            },
            {
              level: 'CẤP 3',
              name: 'Tâm Hạch',
              symbol: '✦',
              tone: 'tier3',
              tagline: 'Trái tim lam đập nhịp',
              morphology: 'Kết tinh màu lam mang hình dáng một trái tim nhỏ đập rõ rệt trong lòng bàn tay, truyền những luồng cảm xúc vụn vỡ của chủ nhân cũ.',
              value:
                '*(~15 Vân Hạch)*: Đủ làm vé vào cửa sàn đấu giá ngầm *"Nhà Kính"*, mua đứt một nô lệ *Thẻ Đỏ / Thẻ Tím*, hoặc đặt chế tác một món **Vũ khí / Giáp Sinh Học khảm Tinh hạch** cao cấp.'
            },
            {
              level: 'CẤP 4',
              name: 'Nhãn Hạch',
              symbol: '◉',
              tone: 'tier4',
              tagline: 'Con ngươi mắt Ouroboros',
              morphology: 'Khối hổ phách đỏ thẫm như máu cô đặc, ở tâm có sợi DNA tự cuộn tròn tạo thành hình "Con ngươi mắt Ouroboros", chiếu lại những thước phim ký ức trước lúc chết của vật chủ cũ.',
              value: 'Bảo vật chiến lược, đủ để mua chuộc một nghị viên *Thượng Viện* hoặc đổi lấy vật phẩm *Thẻ Đen*.'
            },
            {
              level: 'CẤP 5',
              name: 'Nguyên Hạch',
              symbol: '∞',
              tone: 'tier5',
              tagline: 'Chìa khóa Tháp Thanh Tẩy',
              morphology: 'Hai dải ánh kim - tím quấn lấy nhau thành ký hiệu vô cực (∞) lơ lửng trong giọt pha lê không bao giờ vỡ.',
              value: 'Vô giá — chìa khóa kích hoạt **Tháp Thanh Tẩy**.'
            }
          ]
        },
        {
          type: 'pill-inspector',
          title: 'Năm Phân Hệ Tinh Hạch (Từ Cấp 2 Trở Lên)',
          hint: 'Chọn từng Phân Hệ để xem sắc thái và tiền thân Tuyến 3',
          items: [
            {
              id: 'sys-carnal',
              pillLabel: 'Huyết Nhục',
              dotColor: '#ff6b78',
              accentColor: '#ff6b78',
              badge: 'SẮC ĐỎ THẪM / HỔ PHÁCH MÁU',
              title: 'Hệ Huyết Nhục / Cường Hóa (Carnal / Bio-Morph)',
              rows: [
                {
                  label: 'PHỔ BIẾN Ở',
                  text: 'Phổ biến nhất ở *Người biến dị* và *Đao Phủ*.'
                },
                {
                  label: 'NĂNG LỰC ĐẶC TRƯNG',
                  text: 'Tập trung vào đột biến cơ bắp cực hạn, tái tạo mô siêu tốc, mọc giáp sừng/gai xương hoặc kích hoạt biến hình thú hóa hoàn toàn.'
                }
              ]
            },
            {
              id: 'sys-elemental',
              pillLabel: 'Nguyên Tố',
              dotColor: '#67cbff',
              accentColor: '#67cbff',
              badge: 'SẮC LAM ĐIỆN / CAM LỬA / TRẮNG BĂNG',
              title: 'Hệ Nguyên Tố / Năng Lượng (Elemental / Kinesis)',
              rows: [
                {
                  label: 'PHỔ BIẾN Ở',
                  text: 'Phổ biến ở *Dị năng giả* chiến đấu và *Đao Phủ Dị năng*.'
                },
                {
                  label: 'NĂNG LỰC ĐẶC TRƯNG',
                  text: 'Chuyển hóa năng lượng hạch thành sấm sét, lửa plasma, băng giá, từ trường kim loại hoặc sóng chấn động.'
                }
              ]
            },
            {
              id: 'sys-psychic',
              pillLabel: 'Thần Kinh',
              dotColor: '#c79eff',
              accentColor: '#c79eff',
              badge: 'SẮC TÍM SƯƠNG MÙ / CHÀM THẪM',
              tag: 'Tiền thân Nhánh Ký Ức ở Tuyến 3',
              title: 'Hệ Thần Kinh / Tâm Linh (Neural / Psychic)',
              rows: [
                {
                  label: 'PHỔ BIẾN Ở',
                  text: 'Phổ biến ở *Kẻ Trinh Sát*, giới cầm quyền *Thượng Viện "Thiên Khải"* và *Nguyên Thể*.'
                },
                {
                  label: 'NĂNG LỰC ĐẶC TRƯNG',
                  text: 'Ngoại cảm không gian, ép trọng lực, tạo ảo giác thần kinh, ẩn thân bẻ cong nhận thức, đọc ký ức máu và phát *Sóng Não Thống Lĩnh*.'
                }
              ]
            },
            {
              id: 'sys-spore',
              pillLabel: 'Sinh Thái',
              dotColor: '#6ef3c5',
              accentColor: '#6ef3c5',
              badge: 'SẮC LỤC BẢO ĐỤC / VÀNG LƯU HUỲNH',
              tag: 'Tiền thân Nhánh Nuôi Dưỡng ở Tuyến 3',
              title: 'Hệ Sinh Thái / Độc Tố (Bio-Vital / Spore)',
              rows: [
                {
                  label: 'PHỔ BIẾN Ở',
                  text: 'Phổ biến ở *Mẫu Thể*, thợ săn *Rừng Huyết Thực* và y sư dị năng.'
                },
                {
                  label: 'NĂNG LỰC ĐẶC TRƯNG',
                  text: 'Thao túng bào tử, sương độc, axit ăn mòn, điều khiển thực vật biến dị hoặc tổng hợp kháng thể chữa lành mô sống.'
                }
              ]
            },
            {
              id: 'sys-quantum',
              pillLabel: 'Lượng Tử (Hiếm)',
              dotColor: '#7de5ff',
              accentColor: '#7de5ff',
              badge: 'SẮC BẠC ÁNH KIM / XANH LỤC LAM · CỰC HIẾM',
              tag: 'Tiền thân Nhánh Khúc Xạ ở Tuyến 3',
              title: 'Hệ Lượng Tử / Khúc Xạ (Quantum / Spatial-Light)',
              rows: [
                {
                  label: 'PHỔ BIẾN Ở',
                  text: 'Chỉ kết tinh ở những cá thể đột biến quanh tâm *Hố Sụt Lượng Tử / Thánh Địa Đêm Trường*.'
                },
                {
                  label: 'NĂNG LỰC ĐẶC TRƯNG',
                  text: 'Bẻ cong ánh sáng, dịch chuyển tức thời cự ly ngắn (Blink), lưỡi cắt không gian hoặc thao túng quang năng.'
                }
              ]
            }
          ]
        },
        {
          type: 'pill-inspector',
          title: 'Các Loại Cơ Chế Tinh Hạch',
          hint: 'Chọn từng cơ chế để xem quy tắc sinh tồn',
          items: [
            {
              id: 'mech-assimilate',
              pillLabel: '1. Hấp Thụ Tinh Hạch',
              accentColor: '#ff8e99',
              badge: 'CƠ CHẾ ĐỒNG HÓA',
              title: 'Đồng Hóa & Phản Phệ',
              rows: [
                {
                  label: 'VỊ TRÍ ÉP HẠCH',
                  text: 'Phải ép trực tiếp Tinh hạch vào **ngực trái (vùng tim), sau gáy, hoặc vết thương hở trên lòng bàn tay** để các sợi tơ DNA sống chui thẳng vào mạch máu.'
                },
                {
                  label: 'HẤP THỤ THÔ VS. MÁY LỌC',
                  text: 'Nếu **Hấp thụ Thô** (chưa qua *Máy Lọc Sóng Tinh Hạch*), toàn bộ nỗi đau tử vong và oán hận của chủ nhân cũ sẽ dội thẳng vào não gây trạng thái **"Ngáo Hạch"** — khiến *Dị năng giả* bị ảo giác phân mảnh nhân cách, còn *Người biến dị* rơi vào *Cuồng hóa* (cần dùng **Thuốc Ức Chế** đắt đỏ hoặc được người thân thiết vỗ về).'
                },
                {
                  label: 'LƯU Ý CHO NGƯỜI THƯỜNG',
                  text: 'Riêng *Người thường* nếu ép Tinh hạch vào máu sẽ hóa Zombie ngay lập tức, nên chỉ dùng Tinh hạch khảm làm lõi súng xung sinh học, cưa sừng và giáp cộng sinh.'
                }
              ]
            },
            {
              id: 'mech-hybrid',
              pillLabel: '2. Tương Thích',
              accentColor: '#c79eff',
              badge: 'TƯƠNG THÍCH PHÂN HỆ',
              title: 'Đồng Hóa Cùng Hệ vs. Khác Hệ',
              compare: [
                {
                  tone: 'safe',
                  badge: '◈ ĐỒNG HÓA CÙNG HỆ',
                  title: 'Ổn Định & Tăng Uy Lực',
                  text: 'Hấp thụ Tinh hạch **Cùng Hệ** giúp năng lượng đồng hóa trơn tru, thăng cấp mạnh uy lực dị năng gốc và giảm một nửa phản phệ tinh thần.'
                },
                {
                  tone: 'hybrid',
                  badge: '✦ KHÁC HỆ / XUNG KHẮC',
                  title: 'Dị Năng Lai (Hybrid Power)',
                  text: 'Hấp thụ Tinh hạch **Khác Hệ / Xung Khắc** sẽ gây xung đột mạch máu dữ dội và nhân đôi ảo giác, nhưng nếu sống sót vượt qua sẽ mở khóa **Dị Năng Lai Biến Dị (Hybrid Power)** độc nhất vô nhị.'
                }
              ]
            },
            {
              id: 'mech-radar',
              pillLabel: '3. Bẫy Bức Xạ',
              accentColor: '#f4be7e',
              badge: 'CẢNH BÁO DI CHUYỂN',
              title: 'Bán Kính Đánh Hơi Cự Ly Gần (15–30 Mét)',
              rows: [
                {
                  label: 'NGUY CƠ THU HÚT',
                  text: 'Vì Tinh hạch thô vừa thu hoạch vẫn đập và phát tán hơi ấm bức xạ sinh học, nếu mang nhiều Tinh hạch thô trong ba lô, nhịp đập đó sẽ thu hút *Kẻ Trinh Sát*, bầy xác sống hoặc *Dây Leo Mạch Máu* khi chúng tiến vào bán kính **15–30 mét** xung quanh.'
                },
                {
                  label: 'CÁCH CẤT GIỮ AN TOÀN',
                  text: 'Bắt buộc phải cất vào **túi da Đao Phủ thuộc kín** hoặc **hộp chì cách nhiệt** để triệt tiêu hơi ấm và nhịp bức xạ.'
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'map',
      label: 'Bản đồ',
      blocks: [
        {
          type: 'map-explorer',
          title: 'Bản Đồ Lưu Vực 25km — Kỷ Nguyên Tận Thế',
          hint: 'Bản đồ của chế độ Ouroboros và Chronos có sự khác biệt nhất định',
          zones: [
            {
              id: 'c2-neweden',
              badge: 'TẦNG THƯỢNG · +800M',
              title: 'Pháo đài Tân Eden',
              brief: 'Thượng Viện "Thiên Khải" âm mưu tráo lõi Tháp Thanh Tẩy',
              subtitle: 'Nửa mái vòm Thượng Đô Eden còn sót lại · Hiến Binh "Bạch Giáp" ("Khuyển Trắng")',
              overview:
                'Bao bọc bởi tường thép gỉ sét và lưới điện cao thế, cai trị bởi **Thượng Viện "Thiên Khải" (The Apocalypse Senate)** (nhóm Dị năng giả Cấp 4 đang ngầm âm mưu đánh tráo lõi *Tháp Thanh Tẩy*) và lực lượng **Hiến Binh "Bạch Giáp"** (bị dân bên ngoài gọi khinh miệt là *"Khuyển Trắng"*).',
              spots: [
                {
                  id: 'c2-ne-whitedome',
                  tabLabel: 'Nội Thành Vòm Trắng',
                  title: 'Khu Nội Thành "Vòm Trắng"',
                  paragraphs: [
                    'Ốc đảo xa hoa còn nguyên mái vòm lọc khí dành riêng cho Dị năng giả cấp cao, nơi có nước sạch, *Máy Lọc Sóng Tinh Hạch* và những bàn tiệc *"Trà Tâm Hạch"*.'
                  ]
                },
                {
                  id: 'c2-ne-mudbelt', 
                  tabLabel: 'Khu Vành Đai Bùn',
                  title: 'Khu Vành Đai Bùn',
                  paragraphs: [
                    'Rìa ngoài mái vòm vỡ nát hứng chịu gió bụi bào tử, nơi *Người thường* làm khổ sai 16 tiếng/ngày tại xưởng chiết dịch bào tử, lò ép gai đạn sinh học, trạm lọc nước thô và lò ép *"Lương khô xám"* dưới làn roi gân điện của Hiến Binh.'
                  ]
                },
                {
                  id: 'c2-ne-kennel',
                  tabLabel: 'Chuồng Thú / Lao Động',
                  title: '"Khu Lao Động" (Người biến dị gọi) / "Chuồng Thú" (Dị năng giả gọi sau lưng)',
                  paragraphs: [
                    'Vành đai rào lưới điện ngoài cùng. Mọi *Người biến dị* cư trú tại đây đều phải đeo **Vòng Cổ Kích Điện Cao Thế**, bị dụ dỗ bằng chút thịt tươi để làm đội quân tiên phong dọn xác sống và làm lá chắn sống bảo vệ vòng ngoài.'
                  ]
                },
                {
                  id: 'c2-ne-corepit',
                  tabLabel: 'Đấu Trường Huyết Hạch',
                  title: 'Đấu Trường "Huyết Hạch" (The Core Pit)',
                  paragraphs: [
                    'Phế tích sập một nửa của vườn treo Ambrosia cũ treo giữa những dây cáp gỉ sét, nơi tù nhân và *Người biến dị* mang Thẻ Đỏ bị ném xuống tử chiến với *Đao Phủ / Thợ Gặt* phục vụ thú vui cá cược và thu hoạch hạch tươi của giới quý tộc.'
                  ]
                }
              ]
            },
            {
              id: 'c2-abyss',
              badge: 'TẦNG HẦM · SÂU 40–100M',
              title: 'Chợ Đen "Hố Sâu"',
              brief: 'Đường hầm The Roots sập trần · 4 phân khu vật lý theo độ sâu',
              subtitle: 'Tầng 40m – 100m dưới lòng đất',
              overview:
                'Đường hầm The Roots cũ bị sập trần bê tông đè lên, chia làm 4 phân khu vật lý ở các tầng độ sâu khác nhau, nơi dòng người, thợ săn và tin đồn ngầm lưu thông liên tục.',
              spots: [
                {
                  id: 'c2-ab-redlight',
                  tabLabel: 'Ga Đèn Đỏ (40m)',
                  title: 'Ga Trung Tâm "Đèn Đỏ" (Tầng hầm nông 40m)',
                  paragraphs: [
                    'Khu chợ giao thương chính sầm uất, ngột ngạt khói thuốc dưới ánh sáng đỏ cam của hàng trăm đèn lồng khảm *Phôi Hạch*. Dọc các toa tàu trật bánh cải tạo thành sạp hàng, người ta mặc cả đổi Tinh hạch lấy nước sạch, thịt thú biến dị hun khói, đạn dược, **Thuốc Ức Chế**, xen lẫn các quầy bác sĩ chui khâu vết thương tươi tại bàn và quán bán *"Rượu Tro"*.'
                  ]
                },
                {
                  id: 'c2-ab-clockwork',
                  tabLabel: 'Tổ Hợp Dây Cót Đen',
                  title: 'Tổ Hợp Chế Tác "Dây Cót Đen" (The Black Clockwork)',
                  paragraphs: [
                    'Khoang máy phía Tây sau cổng lưới gân-thép — xưởng sinh-cơ khí rền vang tiếng máy ép áp suất, ánh lửa hàn xanh lè và mùi nhựa chitin pha dịch nuôi cấy khét lẹt của các kỹ sư *Người thường* ranh ma. Họ cải tạo xác công nghệ Biopunk tiền tận thế kết hợp mô quái vật để chế tạo súng phóng gai xương & súng xung sinh học khảm *Vân Hạch*, đạn nang tẩm độc *Mẫu Thể*, cưa răng sừng chạy bằng nhịp đập *Tâm Hạch*, nỏ bắn cáp gân *Thợ Gặt*, khung giáp cộng sinh (*Bio-Exosuit*) ghép từ phiến sừng *Đao Phủ*, và cải tạo xác *Aero-Pod* rơi rụng thành **xe bọ giáp sinh học**.'
                  ]
                },
                {
                  id: 'c2-ab-glasshouse',
                  tabLabel: 'Nhà Kính (80m)',
                  title: '"Nhà Kính" (The Glasshouse — Tầng sâu 80m)',
                  paragraphs: [
                    'Khu đấu giá biệt lập sau cửa thép bảo mật — tổ hợp đấu giá ngầm tàn nhẫn nhất Hố Sâu, nơi các lồng kính cường lực cũ của Aeterna được dùng để trưng bày và đấu giá "hàng sống" thuộc cả 4 chủng loài (phân loại qua **4 màu thẻ kim loại: Thẻ Đỏ, Thẻ Tím, Thẻ Đen, Thẻ Trắng** — phục vụ từ đấu trường sinh tử, mổ lấy hạch tươi tại chỗ cho đến những mục đích riêng tư khác của giới quyền quý). *(Vì tính chất đặc thù nên thông tin cụ thể từng phân hạng đã bị hệ thống che mờ)*.'
                  ]
                },
                {
                  id: 'c2-ab-flooded',
                  tabLabel: 'Đường Ray Cuối Hầm (100m)',
                  title: 'Khu Đường Ray Ngập Nước Cuối Hầm (Độ sâu 100m)',
                  paragraphs: [
                    'Góc tối ẩm ướt và tĩnh lặng nhất ở đáy đường hầm bỏ hoang, nơi những cụ già *Người thường* gầy gò thuộc hội **Người Gác Đêm** trải bạt rách, đem chút lương khô cuối cùng ra đổi lấy các bo mạch quang học và linh kiện máy tính cũ để **duy trì trạm lưu trữ tri thức ngầm và giải mã âm mưu của Thượng Viện "Thiên Khải"**.'
                  ]
                }
              ]
            },
            {
              id: 'c2-tower',
              badge: 'TRỤC TRUNG TÂM · (0,0)',
              title: 'Tàn tích Tháp Aeterna (Gãy 600m)',
              brief: 'Tử địa 600m, Tháp Thanh Tẩy & Đáy Hầm "Bunker Số 0"',
              subtitle: 'Nơi hội Người Gác Đêm giữ bằng chứng âm mưu đánh tráo lõi',
              overview:
                'Thân tháp gãy ngang ở độ cao 600 mét tại Trục Trung Tâm `(0,0)`, phía trên đặt giàn khung Tháp Thanh Tẩy còn sâu 300 mét dưới lòng đất là Đáy Hầm Sập Kín "Bunker Số 0".',
              spots: [
                {
                  id: 'c2-tw-body',
                  tabLabel: 'Thân tháp (0–600m)',
                  title: 'Thân Tháp Tử Địa (0 – 600m)',
                  paragraphs: [
                    'Thân tháp từ 0 đến 600 mét là tử địa thẳng đứng phủ kín tổ tơ sinh học của *Thợ Gặt* và *Đao Phủ*.'
                  ]
                },
                {
                  id: 'c2-tw-crown',
                  tabLabel: 'Đỉnh Tháp Thanh Tẩy',
                  title: 'Mặt Cắt Đỉnh Tháp Thanh Tẩy (Độ cao 600m)',
                  paragraphs: [
                    'Trên mặt cắt đỉnh tháp gãy ở độ cao 600 mét là giàn khung cộng hưởng của **Tháp Thanh Tẩy** bị bao vây bởi hàng chục *Kẻ Trinh Sát*.'
                  ]
                },
                {
                  id: 'c2-tw-bunker',
                  tabLabel: 'Bunker Số 0 (-300m)',
                  title: 'Đáy Hầm Sập Kín "Bunker Số 0" (Sâu 300m dưới lòng đất)',
                  paragraphs: [
                    'Sâu dưới đống đổ nát 300 mét dưới lòng đất là **Đáy Hầm Sập Kín "Bunker Số 0"** — nơi các học giả già nua cuối cùng của hội **Người Gác Đêm** bảo tồn kho lưu trữ y sinh, hạt giống nguyên bản và nắm giữ bằng chứng mật về âm mưu đánh tráo lõi *Tháp Thanh Tẩy* của *Thượng Viện*.'
                  ]
                }
              ]
            },
            {
              id: 'c2-deadlands',
              badge: 'NGOẠI Ô ĐÔNG · 15–20KM',
              title: 'Vùng Đất Chết & Rừng Huyết Thực',
              brief: 'Đại ngàn ăn thịt 100m, Lãnh Địa Huyết Lâm & Thánh Địa',
              subtitle: 'Ngoại ô phía Đông 15–20km — Tâm điểm tại Hố Sụt Lượng Tử cũ',
              overview:
                'Vùng tử địa ngoài trời phía Đông bản đồ, nơi rừng bảo tồn xưa đã đột biến thành đại ngàn ăn thịt đỏ thẫm và Hố Sụt Lượng Tử trở thành đại bản doanh của các Nguyên Thể.',
              spots: [
                {
                  id: 'c2-dl-ironbone', // (đổi thành 'dl-ironbone' ở bản ouroboros)
                  tabLabel: 'Trạm Xương Sắt',
                  title: 'Trạm Dừng Chân "Xương Sắt" (Rìa phía Tây)',
                  paragraphs: [
                    'Pháo đài dã chiến dựng từ xác những chiếc *Aero-Pod* vỏ chitin khổng lồ rơi xuống từ Thượng Đô, hàn ghép liền mạch với khung xương sườn quái vật biến dị và các bồn dịch sinh học khô cạn ngay rìa đường cao tốc gãy nát — trạm tiếp tế đạn nang, vá giáp vỏ sừng, thay lõi hạch cho **xe bọ giáp sinh học** và điểm tập kết cuối cùng của các đoàn thợ săn trước khi tiến vào rừng tử thần.'
                  ]
                },
                {
                  id: 'c2-dl-bloodforest',
                  tabLabel: 'Rừng Huyết Thực & Huyết Lâm',
                  title: 'Rừng Huyết Thực & Lãnh Địa Ngọn Cây "Huyết Lâm" (Độ cao 50–80m)',
                  paragraphs: [
                    'Khu rừng bảo tồn năm xưa nay đã đột biến thành đại ngàn ăn thịt đỏ thẫm cao 80–100 mét với những đàn *Huyết Nha (Quạ Hai Đầu)* trên bầu trời, dưới đất là *Dây Leo Mạch Máu* quất theo hơi ấm sinh học và những đóa *Hoa Bào Tử "Nụ Hôn Đỏ"* tỏa hương gây ảo giác.',
                    'Trên các tầng tán cây cao chót vót không nhiễm sương độc là **Lãnh Địa "Huyết Lâm"** — quần thể nhà gỗ, cầu treo dây rừng và đại bản doanh của các **Bộ Lạc Người Biến Dị Tự Do** (những tộc thú sống theo luật lệ bầy đàn hoang dã, kiểm soát bãi hái *Cỏ Bạc Hà Huyết* và sẵn sàng tiêu diệt bất kỳ kẻ buôn nô lệ nào xâm phạm).'
                  ]
                },
                {
                  id: 'c2-dl-cult',
                  tabLabel: 'Đền Giáo Phái Đêm Trường',
                  title: 'Phế Tích Đền Thờ "Giáo Phái Đêm Trường" (Thung lũng sương mù sát Hố Sụt)',
                  paragraphs: [
                    'Phế tích của *Trạm Nghiên Cứu Ngoại Vi* cũ bị chiếm giữ bởi những kẻ cuồng tín thuộc **Giáo Phái Đêm Trường** — một tà giáo gồm cả *Dị năng giả* bị *"Ngáo Hạch"* lẫn những kẻ tuyệt vọng tôn thờ các *Nguyên Thể (Cấp 4 & 5)* như thần linh, chuyên phục kích bắt người sống treo lên giàn hiến tế quanh miệng hố sụt.'
                  ]
                },
                {
                  id: 'c2-dl-sanctuary',
                  tabLabel: 'Thánh Địa Đêm Trường',
                  title: 'Thánh Địa Đêm Trường (Tại Hố Sụt Lượng Tử sâu 120m)',
                  paragraphs: [
                    'Vùng trũng bức xạ Tinh hạch đậm đặc nhất bản đồ, được canh giữ vòng ngoài bởi hàng loạt *Mẫu Thể* khổng lồ và bên trong đống đổ nát của *Trạm Thu Sóng Lượng Tử* cũ là đại bản doanh của các **Nguyên Thể (Cấp 4 & 5)**.'
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'network',
      label: 'Hệ thống liên lạc',
      blocks: [
        {
          type: 'callout',
          tone: 'warn',
          title: 'Mạng Nội Bộ Pháo Đài & Sóng Vô Tuyến Tinh Hạch',
          text: 'Sau khi mạng lưới viễn thông toàn cầu sụp đổ vào Ngày Số 0, thông tin liên lạc được duy trì qua các hệ thống vô tuyến cục bộ chạy bằng năng lượng Tinh hạch.'
        },
        {
          type: 'network-hub',
          title: 'Hệ Thống Liên Lạc Kỷ Nguyên Tận Thế',
          hint: 'Gạt chế độ để xem các mạng tần số hoặc nghe sóng vô tuyến mẫu',
          infraItems: [
            {
              id: 'net2-apoc',
              pillLabel: 'Đài Thiên Khải',
              dotColor: '#ff8e99',
              accentColor: '#ff8e99',
              badge: 'PHÁO ĐÀI TÂN EDEN',
              title: 'Mạng Nội Bộ "Đài Thiên Khải (Apocalypse Net)"',
              rows: [
                {
                  label: 'CƠ CHẾ KẾT NỐI',
                  text: 'Kết nối qua các vòng *Bio-Link* quân sự tại *Khu Nội Thành Vòm Trắng*, phân quyền theo chức vụ trong Pháo đài.'
                },
                {
                  label: 'HAI KÊNH CHÍNH',
                  bullets: [
                    '**#Sắc-Lệnh-Vòm-Trắng:** Ban hành chỉ thị của *Thượng Viện "Thiên Khải"*, hạn ngạch thu gom Tinh hạch và tiến độ lắp đặt *Tháp Thanh Tẩy*.',
                    '**#Sàn-Cược-Huyết-Hạch:** Cập nhật trực tiếp tỷ lệ đặt cược Tinh hạch cho các trận sinh tử chiến tại *Đấu Trường "Huyết Hạch"*.'
                  ]
                }
              ]
            },
            {
              id: 'net2-rust',
              pillLabel: 'Tần Số Rỉ Sét',
              dotColor: '#f4be7e',
              accentColor: '#f4be7e',
              badge: 'CHỢ ĐEN HỐ SÂU & VÙNG ĐẤT CHẾT',
              title: 'Mạng Vô Tuyến Sóng Ngắn "Tần Số Rỉ Sét (Rust-Wave)"',
              rows: [
                {
                  label: 'HẠ TẦNG SÓNG NGẮN',
                  text: 'Kết nối giữa hệ thống bảng điện tử tại *Ga Trung Tâm "Đèn Đỏ"* với các máy tính bảng cổ đại và bộ đàm sóng ngắn được thợ săn độ lại bằng pin *Phôi Hạch*.'
                },
                {
                  label: 'CÁC KÊNH CHÍNH',
                  bullets: [
                    '**#Radar-Bào-Tử & SOS:** Dự báo hướng **Mưa Bào Tử Đỏ**, cảnh báo tọa độ xuất hiện của *Mẫu Thể / Đao Phủ / Nguyên Thể* và phát tín hiệu cầu cứu từ *Rừng Huyết Thực*.',
                    '**#Sàn-Hạch-Đèn-Đỏ:** Cập nhật tỷ giá quy đổi *Tinh hạch* theo giờ, giao dịch *Thuốc Ức Chế*, nước sạch và đấu thầu vũ khí từ *Tổ Hợp Chế Tác "Dây Cót Đen"*.',
                    '**#Mật-Tần-Nhà-Kính:** Kênh mã hóa yêu cầu vé *Tâm Hạch*, chuyên gửi danh mục mặt hàng **Thẻ Đỏ, Thẻ Tím, Thẻ Đen, Thẻ Trắng** trước giờ đấu giá tại tầng hầm 80m.'
                  ]
                }
              ]
            },
            {
              id: 'net2-hive',
              pillLabel: 'Mạch Vọng Đêm Trường',
              dotColor: '#c79eff',
              accentColor: '#c79eff',
              badge: 'SÓNG NÃO SINH HỌC',
              title: 'Mạng Cộng Hưởng Sinh Học "Mạch Vọng Đêm Trường (The Hive-Pulse)"',
              rows: [
                {
                  label: 'CƠ CHẾ TIẾP NHẬN',
                  text: 'Mạng lưới sóng não sinh học truyền qua bức xạ Tinh hạch trong đêm cực quang đỏ (chỉ *Zombie có ý thức / Nguyên Thể* và một số *Dị năng giả Hệ Thần Kinh* có thể tiếp nhận), dùng để lắng nghe sóng âm định vị con mồi từ *Kẻ Trinh Sát* và cảm nhận vị trí của các *Nguyên Thể Cấp 4–5*.'
                }
              ]
            }
          ],
          thread: {
            eraFeed: 't2',
            network: '🌐 MẠNG VÔ TUYẾN: TẦN SỐ RỈ SÉT',
            channelLabel: 'Kênh:',
            channel: '#Sàn-Hạch-Đèn-Đỏ',
            author: '@LòRèn_DâyCótĐen',
            badge: '★ Chủ Xưởng Cơ Khí',
            time: 'Vừa xong',
            body: '"Vừa ra lò 2 khẩu súng xung sinh học khảm Vân Hạch Hệ Điện và 1 bộ khung giáp sừng Đao Phủ đã gia cố. Giá khởi điểm: **2 Vân Hạch** hoặc **35 Phôi Hạch** mỗi món. Giao dịch trực tiếp tại cổng lưới phía Tây, cấm rút vũ khí."',
            stats: '💬 9 Bình luận ︱ 📡 Tín hiệu: Mạnh',
            toggleLabel: '💬 Xem bình luận (9)',
            replies: [
              {
                author: '@SóiĐộcHành',
                badge: '★ Thợ Săn Vùng Đất Chết',
                body: 'Giữ cho tôi bộ giáp sừng. Đoàn chúng tôi vừa rút khỏi Rừng Huyết Thực, trên đường về có 1 con Mẫu Thể đang di chuyển về hướng Trạm Xương Sắt.',
                children: [
                  {
                    author: '@BáoĐen_TựDo',
                    badge: '★ Người Biến Dị',
                    body: 'Con Mẫu Thể đó đi kèm ít nhất hai chục con Thợ Gặt đấy, mùi bào tử nồng lắm, đừng ai đi đường cao tốc cũ!',
                    children: [
                      {
                        author: '@SóiĐộcHành',
                        badge: '★ Thợ Săn Vùng Đất Chết',
                        body: 'Cảm ơn đã báo, bọn tôi vòng xuống đường hầm cống khô rồi.'
                      }
                    ]
                  }
                ]
              },
              {
                author: '@KháchĐeoMặtNạ_77',
                badge: '★ Ẩn danh',
                body: 'Đêm nay ở tầng 80m Nhà Kính có mở phiên đấu giá hàng Thẻ Đen không?',
                children: [
                  {
                    author: '@MôiGiới_ĐènĐỏ',
                    badge: '★ Thương Nhân',
                    body: 'Có 1 kiện hàng Thẻ Đen mới sập bẫy lưới điện ở Rừng Huyết Thực chiều nay. Chuẩn bị sẵn Tâm Hạch đi.'
                  }
                ]
              }
            ]
          }
        }
      ]
    },
    {
      id: 'purification',
      label: 'Ngã rẽ Tháp Thanh Tẩy',
      blocks: [
        {
          type: 'branch-tree',
          title: 'Chuyển Tiếp Lịch Sử Tuyến Tính Khi Kích Hoạt Tháp Thanh Tẩy',
          hint: 'Chọn từng ngã rẽ để xem vận mệnh của thế giới',
          rootTag: 'MỐC CHUYỂN TIẾP · ĐỘ CAO 600M',
          rootTitle: 'Lắp Nguyên Hạch & Kích Hoạt Tháp Thanh Tẩy (00:00:00)',
          branches: [
            {
              id: 'c2-path-a',
              color: '#8ce4ff',
              glow: 'rgba(140, 228, 255, 0.26)',
              shortTag: 'HƯỚNG 2A',
              shortTitle: 'Sóng Thanh Tẩy Nguyên Bản',
              shortSub: 'Homo Sapiens được cứu',
              badge: 'HƯỚNG 2A · NGĂN CHẶN THƯỢNG VIỆN TRÁO LÕI',
              title: 'Kích Hoạt "SÓNG THANH TẨY NGUYÊN BẢN"',
              subtitle: 'Kỷ Nguyên Tái Thiết — Homo Sapiens Được Cứu',
              sections: [
                {
                  bullets: [
                    'Luồng sóng ánh sáng trắng nguyên bản từ đỉnh tháp 600 mét quét qua toàn bộ lưu vực, trung hòa vĩnh viễn bào tử virus trong khí quyển. **Mưa Bào Tử Đỏ** chấm dứt, mây tro bụi tan dần để lộ bầu trời xanh và ánh nắng tự nhiên lần đầu tiên sau một thập kỷ.',
                    'Toàn bộ xác sống vô tri (*Kẻ Trinh Sát, Thợ Gặt, Mẫu Thể* và *Đao Phủ* không có ý thức) bị sóng thanh tẩy làm rã mạch hạch và gục ngã.',
                    'Trong khi đó, **Người thường (Homo Sapiens)** được cứu thoát khỏi họa diệt chủng, còn **Dị năng giả, Người biến dị** và **Zombie có ý thức / Nguyên Thể** bảo toàn được sinh mạng với viên Tinh hạch trong cơ thể được thanh lọc ổn định vĩnh viễn (chấm dứt hoàn toàn hiện tượng ảo giác *"Ngáo Hạch"* và *Cuồng hóa*).',
                    'Chế độ độc tài của *Thượng Viện "Thiên Khải"* trên *Pháo đài Tân Eden* sụp đổ, *Người biến dị* phá bỏ vòng cổ kích điện.'
                  ]
                }
              ],
              destination:
                '➔ **Kỷ Nguyên Tái Thiết:** Thế giới bước vào **Kỷ Nguyên Tái Thiết** không giới hạn ngày tháng.'
            },
            {
              id: 'c2-path-b',
              color: '#c79eff',
              glow: 'rgba(199, 158, 255, 0.25)',
              shortTag: 'HƯỚNG 2B',
              shortTitle: 'Sóng Dung Hợp Sinh Quyển',
              shortSub: 'Cầu nối sang Tuyến 3',
              badge: 'HƯỚNG 2B · KHÔNG NGĂN ĐƯỢC TRÁO LÕI',
              title: 'Phát Tán "Sóng Dung Hợp Sinh Quyển"',
              subtitle: 'Kỷ Nguyên Đại Dung Hợp & Sự Tuyệt Chủng Dần Của Homo Sapiens',
              sections: [
                {
                  bullets: [
                    'Luồng sóng xanh tím từ lõi bị đánh tráo quét qua thế giới, thúc đẩy thực vật tại *Rừng Huyết Thực* và nấm dưới lòng đất đột biến tăng trưởng thần tốc thành các thảm thực vật phát quang phủ lên các phế tích, biến đổi vĩnh viễn bầu khí quyển theo cấu trúc năng lượng Tinh hạch.',
                    'Cơn điên loạn của xác sống lắng xuống, cấu trúc gen của **Dị năng giả** và **Người biến dị** được dung hợp ổn định để tiến hóa dần thành tổ tiên của **Chủng Cộng Sinh (Homo Symbiosis)** ở Tuyến 3.',
                    'Ngược lại, vì cơ thể không có Tinh hạch và không thể thích nghi với bầu khí quyển mới, toàn bộ giống loài **Người thường (Homo Sapiens)** mắc phải **Hội chứng Suy Kiệt Sinh Quyển** — suy giảm hô hấp, mất hoàn toàn khả năng sinh sản và **tuyệt chủng dần dần** qua thế hệ cuối cùng.'
                  ]
                }
              ],
              destination:
                '➔ **Cầu Nối Sang Tuyến 3:** Khép lại thời đại của loài người cũ để nối liền mạch lịch sử **1.200 năm sau (Tuyến 3)**.'
            }
          ]
        }
      ]
    }
  ]
};