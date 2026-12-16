window.WORLDS = window.WORLDS || { ouroboros: {}, chronos: {} };

window.WORLDS.chronos.timeline1 = {
  id: 'timeline-1',
  theme: 'biopunk',
  icon: '☽',
  navTitle: 'Tuyến 1 · Địa Đàng',
  title: 'Khúc Chạng Vạng Nơi Địa Đàng',
  subtitle: 'Kỷ Nguyên Tiền Tận Thế — Biopunk',
  metaChips: [
    { label: 'Mốc thời gian', value: 'Tự chọn số ngày đếm ngược trước Ngày Số 0' },
    { label: 'Chủng loài khởi đầu', value: 'Homo Sapiens (Người thường)' }
  ],
  bannerQuote:
    'Định hướng Trải nghiệm: Tự do sinh tồn giữa đô thị Biopunk, điều tra dự án "Thuốc Trường Sinh (Nectar)" tuyệt mật của Tập đoàn Sinh học Aeterna để ngăn chặn thảm họa hoặc chuẩn bị hành trang bước vào kỷ nguyên tận thế.',
  subTabs: [
    {
      id: 'society',
      label: 'Kết cấu xã hội',
      blocks: [
        {
          type: 'callout',
          tone: 'lore',
          title: 'Bối cảnh Công nghệ Sinh học - Di truyền',
          text: 'Trong kỷ nguyên này, nhân loại đã vượt qua thời kỳ máy móc cơ khí thô kệch để bước vào đỉnh cao của Công nghệ Sinh học - Di truyền, nhưng lại mục ruỗng bởi sự phân hóa giai cấp tàn khốc giữa Thượng Đô Eden trên cao và Khu Rễ (The Roots) dưới bóng tối.'
        },
        {
          type: 'cards',
          title: 'Cấu Trúc Giai Cấp, Công Nghệ, Văn Hóa',
          hint: 'Nhấn vào thẻ để mở hồ sơ chi tiết ↗',
          items: [
            {
              id: 'c1-biolink',
              badge: 'ĐỊNH DANH & PHÂN TẦNG',
              title: 'Bio-Link và G-Score',
              summary:
                'Mọi công dân đều cấy vòng Bio-Link trực tiếp vào mạch máu cổ tay — vừa là căn cước DNA, ví Tín tệ A-Cred, vừa hiển thị Chỉ số Thuần Khiết Gen (G-Score).',
              kaomoji: '(ó﹏ò｡)',
              popup: {
                subtitle: 'Hệ thống phân tầng mã gen khắc nghiệt của Aeterna',
                sections: [
                  {
                    title: 'Chức năng của Bio-Link',
                    paragraphs: [
                      'Cấy trực tiếp dưới da cổ tay dưới dạng các nút mạch phát sáng hữu cơ (không phải đồng hồ kim loại), tích hợp ba chức năng: **Căn cước DNA**, ví tiền tệ số **Tín tệ A-Cred**, và hiển thị **Chỉ số Thuần Khiết Gen (G-Score)**.',
                      '**Tiền tệ số 100%:** Giao dịch hợp pháp thực hiện qua quẹt cổ tay *Bio-Link*; tại chợ đen tầng đáy sử dụng thêm **thẻ chip tín dụng vô danh** hoặc đổi trực tiếp bằng *Ống Huyết Thanh* (tuyệt đối không dùng tiền giấy).'
                    ]
                  },
                  {
                    title: 'Thang phân tầng địa vị theo G-Score',
                    bullets: [
                      '**Trên 95%:** Nghiễm nhiên thuộc tầng lớp quý tộc thượng đẳng tại Thượng Đô Eden, được hưởng quyền miễn trừ pháp lý.',
                      '**Dưới 80% (tại tầng trên):** Chỉ được mặc đồng phục viền bạc làm hầu cận và luôn sống trong nỗi sợ bị giáng cấp xuống tầng đáy.',
                      '**Dưới 60%:** Có nguy cơ bị Cục Kiểm Soát Di Truyền & Thanh Lọc đày thẳng xuống Khu Rễ (The Roots).'
                    ]
                  }
                ]
              }
            },
            {
              id: 'c1-biomod',
              badge: 'CẤY GHÉP MÔ SỐNG',
              title: 'Cơ chế Bio-Mod',
              summary:
                'Nâng cấp cơ thể bằng cơ quan nuôi cấy nhân tạo, phân chia rõ rệt giữa dòng "Chrysalis" tinh hoa và dòng "Chimera" chợ đen đầy rủi ro.',
              kaomoji: '(ㆆ_ㆆ)',
              popup: {
                subtitle: 'Võng mạc nhiệt, phổi lọc mưa axit, cơ tổng hợp, thanh quản đa âm sắc...',
                sections: [
                  {
                    title: 'Các mô cấy ghép phổ biến',
                    paragraphs: [
                      'Con người không dùng tay chân máy kim loại thô kệch hay tròng kính cơ khí, mà nâng cấp cơ thể bằng mô sống nuôi cấy nhân tạo: võng mạc sinh học phân tích nhiệt, phổi lọc mưa axit, sợi cơ tổng hợp, tuyến thượng thận tăng phản xạ, thanh quản đa âm sắc, biểu bì ngụy trang quang học...',
                      'Mọi *Bio-Mod* đều là **mô sống thật**: khi bị va đập sẽ rách màng, co giật thớ gân hoặc chảy dịch kính thể chứ không vỡ vụn như kính máy ảnh.'
                    ]
                  },
                  {
                    title: 'So sánh 2 phân cấp Bio-Mod',
                    bullets: [
                      '**Bio-Mod Thượng Đô (Dòng "Chrysalis"):** Nuôi cấy vô trùng từ tế bào gốc tự thân, bề mặt liền mạch hoàn hảo không một vết sẹo, tích hợp mã định danh hợp pháp của Aeterna nên giữ nguyên chỉ số *G-Score*, nhưng đòi hỏi chi phí bảo dưỡng và khí dung dinh dưỡng đắt đỏ.',
                      '**Bio-Mod Chợ Đen (Dòng "Chimera"):** Cắt ghép trực tiếp từ mô cơ, tuyến độc, vảy sừng hoặc mắt sinh vật biến dị. Mang lại uy lực chiến đấu hung bạo, lộ rõ đường gân và vết khâu sinh học dưới da. Mỗi bộ phận cấy lậu làm tụt **10%–25% chỉ số G-Score** khi đi qua các **Trạm Quét Mã DNA** (phải mua thẻ giả *"Rửa Gen"* hoặc đi ống ngầm).'
                    ]
                  },
                  {
                    callout: {
                      tone: 'warn',
                      title: 'Cảnh báo: Hội chứng Đào Thải Mô',
                      text: 'Sử dụng Bio-Mod dòng Chimera nếu vận động quá tải sẽ gây sốt sinh học, đau nhức dây thần kinh và rỉ máu vết cấy, buộc phải tiêm **Ống Huyết Thanh Miễn Dịch**.'
                    }
                  }
                ]
              }
            },
            {
              id: 'c1-slang',
              badge: 'VĂN HÓA & TIẾNG LÓNG',
              title: 'Đời Sống Hai Tầng Thế Giới',
              summary:
                'Từ bầu trời sương ngọc hoa lệ của "Búp Bê Sứ" tới chợ đêm rỉ máu và những giọt ảo giác nhìn nắng ấm của "Chuột Rễ".',
              kaomoji: 'ദ്ദി( ˘̀ ֊ ˘́)',
              popup: {
                subtitle: 'Sự đối lập trần trụi giữa Thượng Đô Eden và The Roots',
                sections: [
                  {
                    title: 'Giới quý tộc Thượng Đô Eden',
                    bullets: [
                      'Gọi miệt thị dân tầng đáy là **"Dân Dưới Chân"** hoặc **"Chuột Rễ"**.',
                      'Coi việc nhai nuốt thức ăn thô là hành vi của dã thú; chỉ hít khí dung dinh dưỡng hương hoa **"Sương Ngọc (Ambrose Mist)"** hoặc dùng thịt nuôi cấy tạo hình nghệ thuật.'
                    ]
                  },
                  {
                    title: 'Cư dân tầng đáy The Roots',
                    bullets: [
                      'Gọi mỉa mai giới quý tộc là **"Búp Bê Sứ"**, gọi giấc mơ bước vào thang máy trọng lực đổi đời là **"Lên Thang"**.',
                      'Ăn xiên nấm phát quang nướng mỡ chuột đột biến rắc muối lưu huỳnh cay xè.',
                      'Uống **"Rượu Máu Rễ"** làm tê liệt dây thần kinh đau đớn và truyền tay nhau thuốc nhỏ mắt lậu **"Giọt Lệ Hồng"** để đổi lấy 15 phút ảo giác nhìn thấy bầu trời nắng ấm.'
                    ]
                  }
                ]
              }
            }
          ]
        }
      ]
    },
    {
      id: 'economy',
      label: 'Kinh tế và Tiền tệ',
      blocks: [
        {
          type: 'ledger',
          title: 'Thang Vật Giá Kinh Tế Tham Khảo (Tín tệ A-Cred)',
          hint: 'Chênh lệch giai cấp thể hiện qua từng con số',
          items: [
            {
              tier: 'bottom',
              badge: 'TẦNG ĐÁY · THU NHẬP',
              price: '40 – 60 / ngày',
              item: 'Thu nhập công nhân tầng đáy *The Roots*',
              note: 'Mức thu nhập lao động cơ bản dưới đáy trụ cột'
            },
            {
              tier: 'bottom',
              badge: 'SINH HOẠT · CHỢ ĐÊM',
              price: '10 – 25 A-Cred',
              item: 'Bữa ăn bình dân ở chợ đêm',
              note: 'Xiên nấm nướng, mì tổng hợp, ly rượu *"Máu Rễ"*'
            },
            {
              tier: 'mid',
              badge: 'Y TẾ · SỐNG CÒN',
              price: '250 – 400 A-Cred',
              item: '1 *Ống Huyết Thanh Miễn Dịch* pha loãng',
              note: 'Dùng để dập cơn sốt và rỉ máu của Hội chứng Đào Thải Mô'
            },
            {
              tier: 'blackmarket',
              badge: 'CHỢ ĐEN · PHỐ DAO MỔ',
              price: '1.500 – 5.000 A-Cred',
              item: 'Cấy 1 bộ phận *Bio-Mod dòng Chimera*',
              note: 'Thực hiện chui tại *Phố Dao Mổ*, lộ đường khâu sinh học'
            },
            {
              tier: 'blackmarket',
              badge: 'LẬU · QUA TRẠM QUÉT',
              price: '8.000 – 15.000 A-Cred',
              item: 'Dịch vụ *"Rửa Gen"* qua trạm quét DNA',
              note: 'Làm thẻ DNA giả dùng một lần qua trạm kiểm soát'
            },
            {
              tier: 'elite',
              badge: 'TINH HOA · THƯỢNG ĐÔ',
              price: '20.000 – > 100.000 A-Cred',
              item: 'Cấy *Bio-Mod Chrysalis* / Ly rượu *Ambrosia*',
              note: 'Chuẩn tinh hoa Thượng Đô, không vết sẹo, giữ nguyên G-Score'
            }
          ]
        },
        {
          type: 'callout',
          tone: 'warn',
          title: 'Áp lực sinh tồn của dân The Roots',
          text: 'Một công nhân tầng đáy cày cuốc suốt 5–8 ngày mới đủ tiền mua 1 ống Huyết Thanh Miễn Dịch pha loãng (chưa kể tiền ăn). Đó là lý do nhiều người tuyệt vọng rơi vào bẫy của Băng "Ký Sinh" hoặc chấp nhận bán mình làm vật thí nghiệm.'
        }
      ]
    },
    {
      id: 'map',
      label: 'Bản đồ',
      blocks: [
        {
          type: 'map-explorer',
          title: 'Bản Đồ Lưu Vực 25km — Kỷ Nguyên Biopunk',
          hint: 'Bản đồ của chế độ Ouroboros và Chronos có sự khác biệt nhất định',
          zones: [
            {
              id: 'c1-eden',
              badge: 'TẦNG THƯỢNG · +800M',
              title: 'Thượng Đô Eden',
              brief: 'Mái vòm lọc khí 24°C trên các trụ chống cao 800m',
              subtitle: 'Kiến trúc San hô Canxi Sinh học · Thủy tinh Chitin tự liền vết xước',
              overview:
                'Nằm trên các trụ chống khổng lồ cao 800 mét dưới mái vòm lọc khí tuyệt đối. Bầu trời tại đây là **Trần Quang Học Hologram** luôn giữ nhiệt độ 24°C hoàn hảo với nắng vàng ban ngày và trăng tím dịu nhẹ ban đêm. Kiến trúc được "nuôi trồng" từ *San hô Canxi Sinh học* và *Thủy tinh Chitin* tự liền vết xước, tỏa hương **Thực vật Quang sinh học** an thần 24/7 và thấp thoáng những đàn **Thú cưng Chimera** thanh nhã (hồ ly phát quang, bướm pha lê) đã bị cắt bỏ gen hung dữ.',
              spots: [
                {
                  id: 'c1-eden-ivory',
                  tabLabel: 'Đại Lộ Bạch Ngọc',
                  title: 'Đại Lộ Bạch Ngọc (The Ivory Promenade)',
                  paragraphs: [
                    'Trục phố thượng lưu lát đá cẩm thạch phát quang tự nhiên, hai bên là dinh thự vỏ sò và thác nước nhân tạo nơi đàn *Bướm Pha Lê* vỗ cánh phát nhạc âm tần thấp và những chiếc *Aero-Pod* lướt êm dưới sự giám sát của drone an ninh ngụy trang thành chim hạc thủy tinh.'
                  ]
                },
                {
                  id: 'c1-eden-ambrosia',
                  tabLabel: 'Vườn Treo Ambrosia',
                  title: 'Khu Vườn Treo "Ambrosia"',
                  paragraphs: [
                    'Tổ hợp nhà hát opera và sảnh tiệc xa hoa treo lơ lửng bằng dây leo phát quang khổng lồ. Trong tiếng hát đa âm sắc của các ca sĩ cấy ghép *Thanh quản Sơn Ca*, giới thượng lưu vừa hít *"Sương Ngọc"*, nhấm nháp rượu vang huyết thanh vừa bình thản bàn chuyện thanh lọc gen tầng đáy và lén lút chuyền tay nhau những ống thuốc **Nectar** thử nghiệm đầu tiên.'
                  ]
                },
                {
                  id: 'c1-eden-chrysalis',
                  tabLabel: 'Thẩm Mỹ Viện Chrysalis',
                  title: 'Thẩm Mỹ Viện Di Truyền "Chrysalis"',
                  paragraphs: [
                    'Trung tâm trẻ hóa tế bào dành riêng cho giới tinh hoa, nơi khách hàng ngâm mình trong bồn dịch ối nhân tạo ấm áp để thay thế nội tạng và cấy ghép *Bio-Mod* quý tộc không để lại vết khâu.'
                  ]
                },
                {
                  id: 'c1-eden-square',
                  tabLabel: 'Quảng Trường Thiên Thang',
                  title: 'Quảng Trường Thiên Thang',
                  paragraphs: [
                    'Cửa ngõ kiểm soát trục thang máy trọng lực **Thiên Thang** nối xuống tầng đáy, canh gác 24/7 bởi **Vệ Binh Tinh Tuyển Aeterna** trong bộ giáp vỏ sừng trắng toát và đàn **Chó Săn Sinh Học (Bio-Hounds)** không mắt có khả năng đánh hơi mã DNA lỗi hoặc *Bio-Mod* lậu từ khoảng cách 200 mét.'
                  ]
                }
              ]
            },
            {
              id: 'c1-roots',
              badge: 'TẦNG ĐÁY · 0–8KM',
              title: 'Xứ Nod / The Roots (Khu Rễ)',
              brief: 'Dưới gầm trụ chống 800m, chìm trong Mưa Axit Nhẹ',
              subtitle: 'Tên quý tộc Eden gọi: Xứ Nod · Tên dân bản địa tự gọi: The Roots (Khu Rễ)',
              overview:
                'Nằm vĩnh viễn dưới bóng râm của đáy kim loại Thượng Đô Eden, không bao giờ thấy mặt trời. "Ban ngày" được đánh dấu bằng tiếng còi báo ca và dàn đèn cao áp công nghiệp màu vàng đục bật sáng dưới bụng trụ cột; "Ban đêm" (Giờ giới nghiêm) chìm vào bóng tối ẩm ướt của **Mưa Axit Nhẹ**, khói hơi nước và ánh sáng lập lòe từ các đường ống dẫn dịch sinh học xanh-tím.',
              spots: [
                {
                  id: 'c1-roots-vein',
                  tabLabel: 'Chợ Đêm Mạch Máu',
                  title: 'Chợ Đêm "Mạch Máu" (The Vein Market)',
                  paragraphs: [
                    'Khu chợ sầm uất bám dọc ống dẫn dịch chính dưới ánh đèn lồng nấm, nơi giao dịch từ xiên nấm nướng, **Ống Huyết Thanh Miễn Dịch** pha loãng, thuốc nhỏ mắt *"Giọt Lệ Hồng"*, linh kiện tháo xác cho tới dịch vụ *"Rửa Gen"*.'
                  ]
                },
                {
                  id: 'c1-roots-scalpel',
                  tabLabel: 'Phố Dao Mổ',
                  title: 'Phố Dao Mổ (Scalpel Alley)',
                  paragraphs: [
                    'Hẻm nhỏ nồng nặc mùi cồn và máu tươi nơi các **"Ripperdoc Sinh Học"** mở phòng khám cấy ghép chui sau rèm nhựa đục; xen lẫn giữa các tiệm dao mổ chợ đen là những trạm y tế từ thiện ngụy trang do hội **Người Gác Đêm** âm thầm vận hành để cứu chữa dân nghèo.'
                  ]
                },
                {
                  id: 'c1-roots-bar',
                  tabLabel: 'Quán Bar Bào Tử Đêm',
                  title: 'Quán Bar "Bào Tử Đêm"',
                  paragraphs: [
                    'Khoét sâu vào thân một cây nấm hóa thạch cao 30 mét dưới chân Trụ Cột Số 4 — điểm tập kết trung lập của lính đánh thuê, thám tử tư, kẻ buôn tin tức bên những ly rượu *"Máu Rễ"*, nơi giao thoa giữa các thế lực đường phố như **Băng "Ký Sinh"** (chuyên đục trộm ống dẫn dịch và bắt cóc người vô gia cư bán làm vật thí nghiệm) và **Đội Tự Vệ Khu Rễ** (những cựu binh *Bio-Mod* bảo vệ khu chung cư công nhân).'
                  ]
                },
                {
                  id: 'c1-roots-sewer',
                  tabLabel: 'Cống Ngầm Rừng Nấm',
                  title: 'Hệ Thống Cống Ngầm Rừng Nấm (Độ sâu 50–100m)',
                  paragraphs: [
                    'Mê cung cống thoát nước khổng lồ nơi nước thải nhiễm hợp chất *Nectar* từ Aeterna nuôi dưỡng rừng nấm phát sáng cao 15–20 mét. Đây là chốn dung thân của dân vô gia cư (nhiều người gần đây mất tích bí ẩn), nơi râm ran lời đồn về **"Bóng Ma Máu Trắng"** (một cá thể **Mẫu vật X** trốn thoát có dòng máu trắng tự chữa lành mọi vết thương), và cũng là nơi bắt đầu xuất hiện các sinh vật biến dị hung tợn đời đầu như quạ 3 mắt, đỉa ống dẫn, cá sấu bạch tạng mù và chó hoang mọc gai xương.'
                  ]
                }
              ]
            },
            {
              id: 'c1-aeterna',
              badge: 'TRỤC TRUNG TÂM · (0,0)',
              title: 'Tháp Aeterna (Cao 1.200m)',
              brief: 'Ngục Tartarus (150m) & Căn Cứ Bunker Số 0 (300m)',
              subtitle: 'Đầu não Aeterna, Tầng Âm Tartarus & Căn cứ Người Gác Đêm',
              overview:
                'Trụ sở của **Tập đoàn Sinh học Aeterna** mang hình dáng **Chuỗi Xoắn Kép DNA** khổng lồ đâm xuyên từ lòng đất lên đỉnh *Thượng Đô Eden*.',
              spots: [
                {
                  id: 'c1-aet-structure',
                  tabLabel: 'Cấu trúc theo chiều dọc',
                  title: 'Cấu Trúc Theo Chiều Dọc (1.200m xuống -300m)',
                  bullets: [
                    '**Đỉnh tháp (800 – 1.200m):** **Cung Điện Trường Sinh** của *Hội đồng Trường Sinh*.',
                    '**Thân tháp (0 – 800m):** Các viện nghiên cứu dược phẩm và trung tâm điều hành *Bio-Link*.',
                    '**Tầng Âm "Tartarus" (Sâu 150m dưới lòng đất):** Nhà ngục giải phẫu tuyệt mật — nơi giam giữ, rút máu các cá thể **Mẫu vật X** để tổng hợp huyết thanh **Nectar** và đặt **Trạm Phát Sóng Ổn Định Từ Trường**.',
                    '**Căn Cứ Ngầm "Bunker Số 0" (Độ sâu 300m dưới lòng đất):** Tổng hành dinh tuyệt mật của hội **Người Gác Đêm** (liên minh các nhà khoa học và bác sĩ có lương tri đang âm thầm nghiên cứu thuốc giải *Nectar*, lưu giữ kho tri thức y sinh nhân loại và thu thập bằng chứng lật đổ Aeterna).'
                  ]
                },
                {
                  id: 'c1-aet-divisions',
                  tabLabel: 'Ba Phân Cục Quyền Lực',
                  title: 'Ba Phân Cục Quyền Lực Nội Bộ Aeterna',
                  bullets: [
                    '**1. Khối Nghiên Cứu Sinh Mệnh "Huyết Dương" (Helios Bio-Division):** Phụ trách y học thương mại trên mặt đất nhưng ngầm điều hành dự án huyết thanh *Nectar* dưới ngục *Tartarus*.',
                    '**2. Cục Kiểm Soát Di Truyền & Thanh Lọc (Eugenics Bureau):** Quản lý mạng lưới *Bio-Link*, *Trạm Quét Mã DNA* và đội *Vệ Binh Tinh Tuyển*, nắm quyền giáng cấp bất kỳ ai có *G-Score* tụt xuống dưới 60% đày xuống *The Roots*.',
                    '**3. Ban Xử Lý Đặc Nhiệm "Ám Ảnh" (Black-Ops Containment Unit):** Đơn vị mật chuyên phong tỏa *Hố Sụt Lượng Tử*, săn lùng *Mẫu vật X* trốn thoát dưới cống ngầm và truy sát các thành viên **Người Gác Đêm**.'
                  ]
                }
              ]
            },
            {
              id: 'c1-east',
              badge: 'NGOẠI Ô ĐÔNG · 15–20KM',
              title: 'Hố Sụt Lượng Tử & Vành Đai Đông',
              brief: 'Rừng Vành Đai Xanh, Đá Đen & nơi Mẫu vật X xuất hiện',
              subtitle: 'Vành đai thử nghiệm gen & Khu phong tỏa quân sự Số 9',
              overview:
                'Vùng ngoại ô cách trung tâm 15–20km, bao gồm vành đai rừng thử nghiệm sinh học của Aeterna, thị trấn khai khoáng bỏ hoang và miệng Hố Sụt Lượng Tử.',
              spots: [
                {
                  id: 'c1-east-greenbelt',
                  tabLabel: 'Rừng Vành Đai Xanh',
                  title: 'Khu Rừng Bảo Tồn Sinh Học & Trạm Nghiên Cứu Ngoại Vi "Vành Đai Xanh"',
                  paragraphs: [
                    'Vành đai rừng thử nghiệm gen rộng lớn với những cây cổ thụ xanh thẫm cao 40–50 mét có bộ rễ nổi cuộn tròn như trăn và nhựa cây ăn mòn nhẹ (tiền thân của *Rừng Huyết Thực* ở Tuyến 2). Giữa rừng là các trạm nghiên cứu sinh thái có rào điện bảo vệ, nơi Aeterna nuôi cấy thực vật biến dị và huấn luyện các bầy *Chó Săn Sinh Học (Bio-Hounds)* cùng thú *Chimera* quân sự.'
                  ]
                },
                {
                  id: 'c1-east-blackrock',
                  tabLabel: 'Thị Trấn Đá Đen',
                  title: 'Thị Trấn Khai Khoáng Bỏ Hoang "Đá Đen" (Rìa phía Tây Hố Sụt)',
                  paragraphs: [
                    'Khu mỏ khoáng sản cũ đã ngừng hoạt động sau sự kiện chấn động không gian, trở thành điểm tập kết ngầm của giới buôn lậu ngoại ô, lính đánh thuê tự do và các thành viên **Người Gác Đêm** tìm cách vượt qua lưới tuần tra để tiếp cận khu phong tỏa.'
                  ]
                },
                {
                  id: 'c1-east-sinkhole',
                  tabLabel: 'Hố Sụt Lượng Tử',
                  title: 'Hố Sụt Lượng Tử (Khu Phong Tỏa Quân Sự Số 9)',
                  paragraphs: [
                    'Miệng hố sâu 120 mét bị thủy tinh hóa đen nhánh sau một vụ **chấn động địa chất lượng tử dị thường** — nơi các cá thể sinh vật dị hình nửa người nửa quái vật bí ẩn không rõ nguồn gốc (**Mẫu vật X**, sở hữu dòng máu trắng tự tái tạo và sức chiến đấu áp đảo) lần đầu tiên xuất hiện trước khi bị Aeterna vây bắt. Toàn bộ miệng hố bị phong tỏa bằng hàng rào laser và **Trạm Thu Sóng Lượng Tử**, dưới đáy hố sương mù vẫn còn hiện tượng nhiễu loạn trọng lực cục bộ làm đá vụn lơ lửng.'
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
      label: 'Mạng xã hội',
      blocks: [
        {
          type: 'callout',
          tone: 'lore',
          title: 'Mạng Thần Kinh Quang Học "Bio-Net" (Aether & Mycelium)',
          text: 'Công dân truy cập mạng thông qua màn hình Hologram chiếu từ vòng cổ tay *Bio-Link* hoặc hiển thị trực tiếp lên võng mạc *Bio-Mod*, bị phân hóa thành hai tầng mạng đối lập.'
        },
        {
          type: 'network-hub',
          title: 'Hệ Thống Truyền Thông Kỷ Nguyên Biopunk',
          hint: 'Gạt chế độ để xem hạ tầng hoặc lướt bài đăng mẫu',
          infraItems: [
            {
              id: 'net1-aether',
              pillLabel: 'Aether',
              dotColor: '#ebd082',
              accentColor: '#ebd082',
              badge: 'THƯỢNG ĐÔ EDEN',
              title: 'Mạng Xã Hội Thượng Lưu "Aether"',
              rows: [
                {
                  label: 'CƠ CHẾ PHÂN QUYỀN MÃ GEN',
                  text: 'Mọi tài khoản bắt buộc liên kết với mã DNA thật và hiển thị công khai huy hiệu **Chỉ số Thuần Khiết Gen (G-Score)** ngay cạnh tên:',
                  bullets: [
                    '`⟡ Hào Quang Bạch Kim | G-Score > 95%`: Giới quý tộc và Hội đồng Aeterna — bài đăng luôn được thuật toán ưu tiên đẩy lên đầu và có quyền xóa bài của cấp thấp hơn.',
                    '`◈ Lam Ngọc | G-Score: 80%–94%`: Nhân sự cấp cao, bác sĩ *Chrysalis*, nghệ sĩ.',
                    '`▫ Bạc Xám | G-Score: 60%–79%`: Tầng lớp hầu cận.',
                    '**G-Score dưới 60%:** Cư dân tầng đáy bị khóa ở chế độ *Khán Giả Câm (Chỉ đọc)*, không có quyền bình luận trừ khi sử dụng chip bẻ khóa lậu.'
                  ]
                },
                {
                  label: 'CÁC KÊNH CHÍNH',
                  bullets: [
                    '**#Nhật-Ký-Vòm-Trời:** Nơi giới thượng lưu phô trương thú cưng *Chimera*, các buổi dạ tiệc ở *Khu Vườn Treo Ambrosia* và các ca trẻ hóa tế bào tại *Chrysalis*.',
                    '**#Bản-Tin-Aeterna:** Kênh thông báo chính thống và lệnh truy nã của *Cục Kiểm Soát Di Truyền*.',
                    '**#Hội-Trường-Sinh:** Phòng thảo luận kín chỉ dành cho *G-Score ≥ 96%* hoặc có mã mời — nơi giới tinh hoa bí mật bàn luận về thuốc thử nghiệm **Nectar** cùng những phản ứng phụ kỳ lạ.'
                  ]
                }
              ]
            },
            {
              id: 'net1-mycelium',
              pillLabel: 'Mycelium',
              dotColor: '#6ef3c5',
              accentColor: '#6ef3c5',
              badge: 'TẦNG ĐÁY · THE ROOTS / XỨ NOD',
              title: 'Diễn Đàn Ngầm "The Mycelium (Mạch Ngầm)"',
              rows: [
                {
                  label: 'CƠ CHẾ ẨN DANH',
                  text: 'Vận hành trên các trạm phát sóng lậu gắn ký sinh dọc đường ống dẫn dịch sinh học và rừng nấm ngầm nhằm trốn tránh sự kiểm duyệt của Aeterna. Người dùng sử dụng biệt danh ẩn danh kèm nhãn uy tín chợ đen (`★ Ripperdoc / Thợ Săn / Trung Gian / Ẩn Danh`).'
                },
                {
                  label: 'CÁC KÊNH CHÍNH',
                  bullets: [
                    '**#Bảng-Máu:** Sàn giao nhận ủy thác của lính đánh thuê, thám tử tư, tìm người mất tích dưới cống ngầm hoặc treo thưởng ám sát.',
                    '**#Chợ-Dao-Mổ:** Mua bán *Bio-Mod dòng Chimera* tháo xác, *Ống Huyết Thanh Miễn Dịch*, dịch vụ *"Rửa Gen"* và đánh giá các phòng khám *Ripperdoc* tại *Phố Dao Mổ*.',
                    '**#Tiếng-Thì-Thầm-Khu-Rễ:** Diễn đàn chia sẻ lộ trình tuần tra của *Vệ Binh Tinh Tuyển*, cảnh báo nạn bắt cóc của *Băng "Ký Sinh"* và tin đồn về *"Bóng Ma Máu Trắng"*.'
                  ]
                }
              ]
            }
          ],
          thread: {
            eraFeed: 't1',
            network: '🌐 DIỄN ĐÀN NGẦM: THE MYCELIUM',
            channelLabel: 'Kênh:',
            channel: '#Tiếng-Thì-Thầm-Khu-Rễ',
            author: '@ĐènLồngNấm_04',
            badge: '★ Cựu Binh Khu Rễ',
            time: '12 phút trước',
            body: '"Đêm qua dưới Cống Ngầm Nhánh 4 lại có thêm 3 người nhặt nấm mất tích không dấu vết. Đừng ai xuống đó một mình, đội đặc nhiệm Ám Ảnh của Aeterna vừa thả Chó Săn Sinh Học xuống lùng sục suốt từ nửa đêm."',
            stats: '💬 14 Bình luận ︱ ⚡ 38 Tín hiệu đồng tình',
            toggleLabel: '💬 Xem bình luận (14)',
            replies: [
              {
                author: '@DaoMổGỉSét',
                badge: '★ Ripperdoc Phố Dao Mổ',
                body: 'Không chỉ lùng người đâu. Chiều nay có kẻ mang tới tiệm tôi một mảnh áo dính thứ máu màu trắng tự kết tinh như sương. Bọn môi giới đang treo thưởng **15.000 A-Cred** cho ai chỉ điểm chỗ trốn của *"Bóng Ma Máu Trắng"*.',
                children: [
                  {
                    author: '@BóngĐêm_KhuRễ',
                    badge: '★ Thợ Săn Tự Do',
                    body: '15.000 A-Cred? Gửi tọa độ nhánh cống qua kênh mật đi, tôi nhận kèo này.',
                    children: [
                      {
                        author: '@MắtMèo_88',
                        badge: '★ Kẻ Buôn Tin',
                        body: 'Khuyên thật một câu: đừng đụng vào. Cả tiểu đội của gã Sẹo xuống Nhánh 4 từ tối qua tới giờ mất tích sạch rồi.'
                      }
                    ]
                  }
                ]
              },
              {
                author: '@ChuộtCống_Tầng3',
                badge: '★ Dân Khu Rễ',
                body: 'Thảo nào sáng nay trạm gác Quảng Trường Thiên Thang tăng gấp đôi số lượng Chó Săn. Anh em ai dùng Bio-Mod lậu nhớ né cổng chính ra nhé.'
              }
            ]
          }
        }
      ]
    },
    {
      id: 'transitions',
      label: 'Chuyển tiếp Ngày Số 0',
      blocks: [
        {
          type: 'branch-tree',
          title: 'Chuyển Tiếp Lịch Sử Tuyến Tính Khi Chạm Mốc 00:00:00',
          hint: 'Nhấn vào từng nhánh rẽ để xem kết quả tương lai',
          rootTag: 'MỐC CHUYỂN TIẾP · 00:00:00',
          rootTitle: 'Ngày Số 0 — Dự Án Nectar & Trạm Ổn Định Từ Trường',
          branches: [
            {
              id: 'c1-branch-a',
              color: '#ff8e99',
              glow: 'rgba(255, 142, 153, 0.25)',
              shortTag: 'NHÁNH 1A',
              shortTitle: 'Đại Dịch Bùng Phát',
              shortSub: 'Nối sang Tuyến 2 (Năm 1–10)',
              badge: 'NHÁNH 1A · THẢM HỌA BÙNG NỔ',
              title: 'Chuyển Tiếp Sang "Những Năm Đầu Tận Thế (Năm 1 – Năm 10)"',
              subtitle: 'Nếu dự án Nectar không được vô hiệu hóa an toàn trước giờ G',
              sections: [
                {
                  title: 'Sự Sụp Đổ Cấu Trúc',
                  paragraphs: [
                    'Nếu dự án *Nectar* không được vô hiệu hóa an toàn, *Trạm Phát Sóng Ổn Định Từ Trường* dưới tầng Tartarus quá tải phát nổ. Vụ nổ dây chuyền làm **Tháp Aeterna (1.200m) gãy đôi ở độ cao 600 mét**, đập vỡ một mảng lớn mái vòm lọc khí của Thượng Đô Eden.',
                    'Hàng ngàn quý tộc đã tiêm *Nectar* đồng loạt phát bệnh và biến dị ngay giữa các sảnh tiệc; trục thang máy *Thiên Thang* đứt cáp khóa chết. Lực lượng *Vệ Binh Tinh Tuyển* còn sống sót dựng tường thép phong tỏa nửa mái vòm còn nguyên vẹn (lập nên tiền thân của *Pháo đài Tân Eden*), trong khi dân tầng đáy *The Roots* rút xuống các ga tàu điện ngầm (*Ga Đèn Đỏ* sơ khai) cố thủ trước làn sóng **Zombie Đời Đầu (Feral Infected)** — những xác sống còn máu thịt tươi, di chuyển cuồng loạn theo bầy và bắt đầu kết tinh những viên **Phôi Hạch (Cấp 1)** đầu tiên trong lồng ngực.'
                  ]
                },
                {
                  title: 'Cơn Sốt Huyết Tinh & Sự Biến Đổi Cơ Thể Theo Nhân Quả Hành Động',
                  paragraphs: [
                    'Hệ thống **không cung cấp bảng chọn lại chủng loài**. Dựa hoàn toàn vào mức độ phơi nhiễm, trang bị bảo hộ và hành động trước đó, nhân vật của người chơi sẽ tự động chuyển hóa theo một trong bốn hướng:'
                  ],
                  subOutcomes: [
                    {
                      label: '(1) GIỮ NGUYÊN LÀ NGƯỜI THƯỜNG',
                      text: 'Nếu bảo hộ hô hấp kín kẽ, ở trong hầm lọc khí hoặc dùng *Ống Huyết Thanh Miễn Dịch* chuẩn.'
                    },
                    {
                      label: '(2) DỊ NĂNG GIẢ ĐỜI ĐẦU',
                      text: 'Trải qua **Cơn Sốt Huyết Tinh (24–48 giờ)** thức tỉnh thành Dị năng giả Đời Đầu (nếu từng tiếp xúc với *Nectar* tinh chế hoặc xung từ trường lõi).'
                    },
                    {
                      label: '(3) NGƯỜI BIẾN DỊ ĐỜI ĐẦU',
                      text: 'Đột biến thành Người biến dị Đời Đầu (nếu phơi nhiễm *Nectar* thô, máu thú biến dị hoặc cấy nhiều *Bio-Mod dòng Chimera*).'
                    },
                    {
                      label: '(4) ZOMBIE CÓ Ý THỨC ĐỜI ĐẦU',
                      text: 'Tỉnh lại thành Zombie Có Ý Thức Đời Đầu (nếu trúng độc chí mạng nhưng có ý chí sinh tồn cực hạn).'
                    }
                  ]
                }
              ],
              destination:
                '➔ **Dòng chảy thời gian tiếp diễn:** Đồng hồ hệ thống chuyển sang đếm tiến qua các năm tận thế, nối liền mạch lịch sử tới **Năm thứ 10 (Tuyến 2)**.'
            },
            {
              id: 'c1-branch-b',
              color: '#6ef3c5',
              glow: 'rgba(110, 243, 197, 0.24)',
              shortTag: 'NHÁNH 1B',
              shortTitle: 'Ngăn Chặn Thành Công',
              shortSub: 'Hậu khủng hoảng vô hạn',
              badge: 'NHÁNH 1B · NGĂN CHẶN ĐẠI DỊCH',
              title: 'Kỷ Nguyên Biopunk Hậu Khủng Hoảng',
              subtitle: 'Triệt phá dự án Nectar & ổn định nguồn phát tán trước giờ G',
              sections: [
                {
                  title: 'Trật Tự Chính Trị Mới',
                  paragraphs: [
                    'Nếu người chơi triệt phá thành công dự án *Nectar* và ổn định được nguồn phát tán trước giờ G, thảm họa sinh học được ngăn chặn.',
                    '*Hội đồng Trường Sinh Aeterna* sụp đổ, đồng hồ hệ thống chuyển sang **chế độ đếm ngày mở rộng không giới hạn** để người chơi tiếp tục sống và định hình trật tự chính trị mới giữa Thượng Đô Eden và The Roots.'
                  ]
                }
              ],
              destination:
                '➔ **Kỷ Nguyên Biopunk Hậu Khủng Hoảng:** Mở khóa thời gian tự do không giới hạn ngày.'
            }
          ]
        }
      ]
    }
  ]
};