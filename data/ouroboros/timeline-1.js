window.WORLDS = window.WORLDS || { ouroboros: {}, chronos: {} };

window.WORLDS.ouroboros.timeline1 = {
  id: 'timeline-1',
  theme: 'biopunk',
  icon: '☽',
  navTitle: 'Tuyến 1 · Địa Đàng',
  title: 'Khúc Chạng Vạng Nơi Địa Đàng',
  subtitle: 'Kỷ Nguyên Tiền Tận Thế — Biopunk',
  metaChips: [
    { label: 'Mốc thời gian', value: '30 ngày trước Ngày Số 0 (đại dịch bùng phát)' },
    { label: 'Chủng loài', value: 'Homo Sapiens (Người thường)' }
  ],
  bannerQuote:
    'Nhiệm Vụ Chính: Điều tra dự án "Thuốc Trường Sinh" tuyệt mật của Tập đoàn Sinh học Aeterna và ngăn chặn thảm họa phát tán virus.',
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
              id: 't1-biolink',
              badge: 'ĐỊNH DANH & PHÂN TẦNG',
              title: 'Bio-Link và G-Score',
              summary:
                'Mọi công dân đều cấy vòng Bio-Link trực tiếp vào mạch máu cổ tay — vừa là căn cước DNA, ví Tín tệ A-Cred, vừa hiển thị Chỉ số Thuần Khiết Gen (G-Score).',
              kaomoji: '( ꩜ ᯅ ꩜;)⁭',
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
                      '**Dưới 60%:** Có nguy cơ bị Cục Kiểm Soát Di Truyền và Thanh Lọc đày thẳng xuống Khu Rễ (The Roots).'
                    ]
                  }
                ]
              }
            },
            {
              id: 't1-biomod',
              badge: 'CẤY GHÉP MÔ SỐNG',
              title: 'Cơ chế Bio-Mod',
              summary:
                'Nâng cấp cơ thể bằng cơ quan nuôi cấy nhân tạo, phân chia rõ rệt giữa dòng "Chrysalis" tinh hoa và dòng "Chimera" chợ đen đầy rủi ro.',
              kaomoji: '(｡•́︿•̀｡)',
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
              id: 't1-slang',
              badge: 'VĂN HÓA & TIẾNG LÓNG',
              title: 'Đời Sống Hai Tầng Thế Giới',
              summary:
                'Từ bầu trời sương ngọc hoa lệ của "Búp Bê Sứ" tới chợ đêm rỉ máu và những giọt ảo giác nhìn nắng ấm của "Chuột Rễ".',
              kaomoji: '( ˘ ▽ ˘ )',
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
              id: 't1-eden',
              badge: 'TẦNG THƯỢNG · +800M',
              title: 'Thượng Đô Eden',
              brief: 'Mái vòm lọc khí 24°C trên các trụ chống cao 800m',
              subtitle: 'Kiến trúc San hô Canxi Sinh học · Thủy tinh Chitin tự liền vết xước',
              overview:
                'Nằm trên các trụ chống khổng lồ cao 800 mét dưới mái vòm lọc khí tuyệt đối. Bầu trời tại đây là **Trần Quang Học Hologram** luôn giữ nhiệt độ 24°C hoàn hảo với nắng vàng ban ngày và trăng tím dịu nhẹ ban đêm. Kiến trúc được "nuôi trồng" từ *San hô Canxi Sinh học* và *Thủy tinh Chitin* tự liền vết xước, tỏa hương **Thực vật Quang sinh học** an thần 24/7 và thấp thoáng những đàn **Thú cưng Chimera** thanh nhã (hồ ly phát quang, bướm pha lê) đã bị cắt bỏ gen hung dữ.',
              spots: [
                {
                  id: 'eden-ivory',
                  tabLabel: 'Đại Lộ Bạch Ngọc',
                  title: 'Đại Lộ Bạch Ngọc (The Ivory Promenade)',
                  paragraphs: [
                    'Trục phố thượng lưu lát đá cẩm thạch phát quang tự nhiên, hai bên là dinh thự vỏ sò và thác nước nhân tạo nơi đàn *Bướm Pha Lê* vỗ cánh phát nhạc âm tần thấp và những chiếc *Aero-Pod* lướt êm dưới sự giám sát của drone an ninh ngụy trang thành chim hạc thủy tinh.'
                  ]
                },
                {
                  id: 'eden-ambrosia',
                  tabLabel: 'Vườn Treo Ambrosia',
                  title: 'Khu Vườn Treo "Ambrosia"',
                  paragraphs: [
                    'Tổ hợp nhà hát opera và sảnh tiệc xa hoa treo lơ lửng bằng dây leo phát quang khổng lồ. Trong tiếng hát đa âm sắc của các ca sĩ cấy ghép *Thanh quản Sơn Ca*, giới thượng lưu vừa hít *"Sương Ngọc"*, nhấm nháp rượu vang huyết thanh vừa bình thản bàn chuyện thanh lọc gen tầng đáy và lén lút chuyền tay nhau những ống thuốc **Nectar** thử nghiệm đầu tiên.'
                  ]
                },
                {
                  id: 'eden-chrysalis',
                  tabLabel: 'Thẩm Mỹ Viện Chrysalis',
                  title: 'Thẩm Mỹ Viện Di Truyền "Chrysalis"',
                  paragraphs: [
                    'Trung tâm trẻ hóa tế bào dành riêng cho giới tinh hoa, nơi khách hàng ngâm mình trong bồn dịch ối nhân tạo ấm áp để thay thế nội tạng và cấy ghép *Bio-Mod* quý tộc không để lại vết khâu.'
                  ]
                },
                {
                  id: 'eden-square',
                  tabLabel: 'Quảng Trường Thiên Thang',
                  title: 'Quảng Trường Thiên Thang',
                  paragraphs: [
                    'Cửa ngõ kiểm soát trục thang máy trọng lực **Thiên Thang** nối xuống tầng đáy, canh gác 24/7 bởi **Vệ Binh Tinh Tuyển Aeterna** trong bộ giáp vỏ sừng trắng toát và đàn **Chó Săn Sinh Học (Bio-Hounds)** không mắt có khả năng đánh hơi mã DNA lỗi hoặc *Bio-Mod* lậu từ khoảng cách 200 mét.'
                  ]
                }
              ]
            },
            {
              id: 't1-roots',
              badge: 'TẦNG ĐÁY · 0–8KM',
              title: 'Xứ Nod / The Roots (Khu Rễ)',
              brief: 'Dưới gầm trụ chống 800m, chìm trong Mưa Axit Nhẹ',
              subtitle: 'Tên quý tộc Eden gọi: Xứ Nod · Tên dân bản địa tự gọi: The Roots (Khu Rễ)',
              overview:
                'Nằm vĩnh viễn dưới bóng râm của đáy kim loại Thượng Đô Eden, không bao giờ thấy mặt trời. "Ban ngày" được đánh dấu bằng tiếng còi báo ca và dàn đèn cao áp công nghiệp màu vàng đục bật sáng dưới bụng trụ cột; "Ban đêm" (Giờ giới nghiêm) chìm vào bóng tối ẩm ướt của **Mưa Axit Nhẹ**, khói hơi nước và ánh sáng lập lòe từ các đường ống dẫn dịch sinh học xanh-tím.',
              spots: [
                {
                  id: 'roots-vein',
                  tabLabel: 'Chợ Đêm Mạch Máu',
                  title: 'Chợ Đêm "Mạch Máu" (The Vein Market)',
                  paragraphs: [
                    'Khu chợ sầm uất bám dọc ống dẫn dịch chính dưới ánh đèn lồng nấm, nơi giao dịch từ xiên nấm nướng, **Ống Huyết Thanh Miễn Dịch** pha loãng, thuốc nhỏ mắt *"Giọt Lệ Hồng"*, linh kiện tháo xác cho tới dịch vụ *"Rửa Gen"*.'
                  ]
                },
                {
                  id: 'roots-scalpel',
                  tabLabel: 'Phố Dao Mổ',
                  title: 'Phố Dao Mổ (Scalpel Alley)',
                  paragraphs: [
                    'Hẻm nhỏ nồng nặc mùi cồn và máu tươi nơi các **"Ripperdoc Sinh Học"** mở phòng khám cấy ghép chui sau rèm nhựa đục; xen lẫn giữa các tiệm dao mổ chợ đen là những trạm y tế từ thiện ngụy trang do hội **Người Gác Đêm** âm thầm vận hành để cứu chữa dân nghèo.'
                  ]
                },
                {
                  id: 'roots-bar',
                  tabLabel: 'Quán Bar Bào Tử Đêm',
                  title: 'Quán Bar "Bào Tử Đêm"',
                  paragraphs: [
                    'Khoét sâu vào thân một cây nấm hóa thạch cao 30 mét dưới chân Trụ Cột Số 4 — điểm tập kết trung lập của lính đánh thuê, thám tử tư, kẻ buôn tin tức bên những ly rượu *"Máu Rễ"*, nơi giao thoa giữa các thế lực đường phố như **Băng "Ký Sinh"** (chuyên đục trộm ống dẫn dịch và bắt cóc người vô gia cư bán làm vật thí nghiệm) và **Đội Tự Vệ Khu Rễ** (những cựu binh *Bio-Mod* bảo vệ khu chung cư công nhân).'
                  ]
                },
                {
                  id: 'roots-sewer',
                  tabLabel: 'Cống Ngầm Rừng Nấm',
                  title: 'Hệ Thống Cống Ngầm Rừng Nấm (Độ sâu 50–100m)',
                  paragraphs: [
                    'Mê cung cống thoát nước khổng lồ nơi nước thải nhiễm hợp chất *Nectar* từ Aeterna nuôi dưỡng rừng nấm phát sáng cao 15–20 mét. Đây là chốn dung thân của dân vô gia cư (nhiều người gần đây mất tích bí ẩn), nơi râm ran lời đồn về **"Bóng Ma Máu Trắng"** (một cá thể trốn thoát bị mất trí nhớ có máu tự chữa lành mọi vết thương), và cũng là nơi bắt đầu xuất hiện các sinh vật biến dị hung tợn đời đầu như quạ 3 mắt, đỉa ống dẫn, cá sấu bạch tạng mù và chó hoang mọc gai xương.'
                  ]
                }
              ]
            },
            {
              id: 't1-aeterna',
              badge: 'TRỤC TRUNG TÂM · (0,0)',
              title: 'Tháp Aeterna (Cao 1.200m)',
              brief: 'Chuỗi Xoắn Kép DNA đâm xuyên lòng đất tới đỉnh Eden',
              subtitle: 'Đầu não Tập đoàn Sinh học Aeterna & Ba Phân Cục Quyền Lực',
              overview:
                'Trụ sở của **Tập đoàn Sinh học Aeterna** mang hình dáng **Chuỗi Xoắn Kép DNA** khổng lồ đâm xuyên từ lòng đất lên đỉnh *Thượng Đô Eden*.',
              spots: [
                {
                  id: 'aet-structure',
                  tabLabel: 'Cấu trúc theo chiều dọc',
                  title: 'Cấu Trúc Theo Chiều Dọc Của Tháp',
                  bullets: [
                    '**Đỉnh tháp (800 – 1.200m):** **Cung Điện Trường Sinh** của *Hội đồng Trường Sinh*.',
                    '**Thân tháp (0 – 800m):** Các viện nghiên cứu dược phẩm và trung tâm điều hành *Bio-Link*.',
                    '**Tầng Âm "Tartarus" (Từ 150m trở xuống dưới lòng đất):** Nhà ngục giải phẫu tuyệt mật — nơi có một lượng điện năng khổng lồ đang bị tiêu thụ bất thường.'
                  ]
                },
                {
                  id: 'aet-divisions',
                  tabLabel: 'Ba Phân Cục Quyền Lực',
                  title: 'Ba Phân Cục Quyền Lực Nội Bộ Aeterna',
                  bullets: [
                    '**1. Khối Nghiên Cứu Sinh Mệnh "Huyết Dương" (Helios Bio-Division):** Phụ trách y học thương mại trên mặt đất nhưng ngầm điều hành dự án huyết thanh *Nectar* dưới ngục *Tartarus*.',
                    '**2. Cục Kiểm Soát Di Truyền & Thanh Lọc (Eugenics Bureau):** Quản lý mạng lưới *Bio-Link*, *Trạm Quét Mã DNA* và đội *Vệ Binh Tinh Tuyển*, nắm quyền giáng cấp bất kỳ ai có *G-Score* tụt xuống dưới 60% đày xuống *The Roots*.',
                    '**3. Ban Xử Lý Đặc Nhiệm "Ám Ảnh" (Black-Ops Containment Unit):** Đơn vị mật chuyên phong tỏa *Hố Sụt Lượng Tử*, săn lùng cá thể trốn thoát dưới cống ngầm và truy sát các thành viên **Người Gác Đêm**.'
                  ]
                }
              ]
            },
            {
              id: 't1-east',
              badge: 'NGOẠI Ô ĐÔNG · 15–20KM',
              title: 'Hố Sụt Lượng Tử & Vành Đai Đông',
              brief: 'Rừng Vành Đai Xanh, Đá Đen & miệng hố sâu 120m',
              subtitle: 'Vành đai thử nghiệm gen & Khu phong tỏa quân sự phía Đông',
              overview:
                'Vùng ngoại ô cách trung tâm 15–20km, bao gồm vành đai rừng thử nghiệm sinh học của Aeterna, thị trấn khai khoáng bỏ hoang và miệng Hố Sụt Lượng Tử bị phong tỏa nghiêm ngặt.',
              spots: [
                {
                  id: 'east-greenbelt',
                  tabLabel: 'Rừng Vành Đai Xanh',
                  title: 'Khu Rừng Bảo Tồn Sinh Học & Trạm Nghiên Cứu Ngoại Vi "Vành Đai Xanh"',
                  paragraphs: [
                    'Vành đai rừng thử nghiệm gen rộng lớn với những cây cổ thụ xanh thẫm cao 40–50 mét có bộ rễ nổi cuộn tròn như trăn và nhựa cây ăn mòn nhẹ (tiền thân của *Rừng Huyết Thực* ở Tuyến 2). Giữa rừng là các trạm nghiên cứu sinh thái có rào điện bảo vệ, nơi Aeterna nuôi cấy thực vật biến dị và huấn luyện các bầy *Chó Săn Sinh Học (Bio-Hounds)* cùng thú *Chimera* quân sự.'
                  ]
                },
                {
                  id: 'east-blackrock',
                  tabLabel: 'Thị Trấn Đá Đen',
                  title: 'Thị Trấn Khai Khoáng Bỏ Hoang "Đá Đen" (Rìa phía Tây Hố Sụt)',
                  paragraphs: [
                    'Khu mỏ khoáng sản cũ đã ngừng hoạt động sau sự kiện chấn động không gian, trở thành điểm tập kết ngầm của giới buôn lậu ngoại ô, lính đánh thuê tự do và các thành viên **Người Gác Đêm** tìm cách vượt qua lưới tuần tra để tiếp cận khu phong tỏa.'
                  ]
                },
                {
                  id: 'east-sinkhole',
                  tabLabel: 'Hố Sụt Lượng Tử',
                  title: 'Hố Sụt Lượng Tử (Khu Phong Tỏa Quân Sự Số 9)',
                  paragraphs: [
                    'Miệng hố sâu 120 mét bị thủy tinh hóa đen nhánh sau một vụ chấn động không gian bí ẩn vài tháng trước. Toàn bộ miệng hố bị Aeterna phong tỏa bằng hàng rào laser và **Trạm Thu Sóng Lượng Tử**, dưới đáy hố sương mù vẫn còn hiện tượng nhiễu loạn trọng lực cục bộ làm đá vụn lơ lửng.'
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
    }
  ]
};