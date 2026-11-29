window.WORLDS = window.WORLDS || { ouroboros: {}, chronos: {} };

window.WORLDS.chronos.timeline1 = {
  id: 'timeline-1',
  theme: 'biopunk',
  icon: '☽',
  navTitle: 'Tuyến 1 · Địa Đàng',
  title: 'Khúc Chạng Vạng Nơi Địa Đàng',
  subtitle: 'Kỷ Nguyên Tiền Tận Thế — Biopunk & Bước Chuyển Giao Đại Dịch',
  kaomoji: '( •̀ ω •́ )✧',
  metaChips: [
    { label: 'Mốc thời gian', value: 'Tự chọn số ngày đếm ngược trước Ngày Số 0' },
    { label: 'Chủng loại khởi đầu', value: 'Người thường (Homo Sapiens + Bio-Mod)' }
  ],
  bannerQuote:
    'Định hướng Trải nghiệm: Tự do sinh tồn giữa đô thị Biopunk, điều tra dự án "Thuốc Trường Sinh (Nectar)" tuyệt mật của Tập đoàn Sinh học Aeterna để ngăn chặn thảm họa hoặc chuẩn bị hành trang bước vào kỷ nguyên tận thế.',
  subTabs: [
    {
      id: 'society',
      label: 'Xã hội & Bio-Mod',
      blocks: [
        {
          type: 'callout',
          tone: 'lore',
          title: 'Bối cảnh Công nghệ Sinh học & Di truyền',
          text: 'Trong kỷ nguyên này, nhân loại đã vượt qua thời kỳ máy móc cơ khí thô kệch để bước vào đỉnh cao của Công nghệ Sinh học & Di truyền, nhưng lại mục ruỗng bởi sự phân hóa giai cấp tàn khốc giữa Thượng Đô Eden trên cao và Khu Rễ (The Roots) dưới bóng tối.'
        },
        {
          type: 'cards',
          title: 'Cấu Trúc Giai Cấp, Công Nghệ & Văn Hóa',
          hint: 'Nhấn vào thẻ để mở hồ sơ chi tiết ↗',
          items: [
            {
              id: 'c1-biolink',
              badge: 'ĐỊNH DANH & PHÂN TẦNG',
              title: 'Vòng Sinh Học Bio-Link & Chỉ số G-Score',
              summary:
                'Mọi công dân đều cấy vòng Bio-Link trực tiếp vào mạch máu cổ tay — vừa là căn cước DNA, ví Tín tệ A-Cred, vừa hiển thị Chỉ số Thuần Khiết Gen (G-Score).',
              kaomoji: '( •̀ ω •́ )✧',
              popup: {
                subtitle: 'Hệ thống phân tầng mã gen khắc nghiệt của Aeterna',
                sections: [
                  {
                    title: 'Chức năng của Bio-Link',
                    paragraphs: [
                      'Cấy trực tiếp vào mạch máu cổ tay mỗi công dân, tích hợp ba chức năng: **Căn cước DNA**, ví tiền điện tử **Tín tệ A-Cred**, và hiển thị **Chỉ số Thuần Khiết Gen (G-Score)**.'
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
              title: 'Hai Phân Cấp Bio-Mod & Đào Thải Mô',
              summary:
                'Nâng cấp cơ thể bằng cơ quan nuôi cấy nhân tạo, phân chia rõ rệt giữa dòng "Chrysalis" tinh hoa và dòng "Chimera" chợ đen đầy rủi ro.',
              kaomoji: '(｡•́︿•̀｡)',
              popup: {
                subtitle: 'Võng mạc nhiệt, phổi lọc mưa axit, cơ tổng hợp, thanh quản đa âm sắc...',
                sections: [
                  {
                    title: 'Các mô cấy ghép phổ biến',
                    paragraphs: [
                      'Con người nâng cấp cơ thể bằng các cơ quan nuôi cấy nhân tạo: võng mạc phân tích nhiệt nhìn xuyên bóng tối, phổi lọc khí độc và mưa axit, sợi cơ tổng hợp cường hóa cận chiến, tuyến thượng thận kích thích phản xạ, dây thanh quản đa âm sắc, biểu bì ngụy trang quang học...'
                    ]
                  },
                  {
                    title: 'So sánh 2 phân cấp Bio-Mod',
                    bullets: [
                      '**Bio-Mod Thượng Đô (Dòng "Chrysalis" — Chuẩn Tinh Hoa):** Nuôi cấy vô trùng từ tế bào gốc tự thân, bề mặt liền mạch hoàn hảo không một vết sẹo, tích hợp mã định danh hợp pháp của Aeterna nên giữ nguyên chỉ số *G-Score*, nhưng đòi hỏi chi phí bảo dưỡng và khí dung dinh dưỡng đắt đỏ.',
                      '**Bio-Mod Chợ Đen (Dòng "Chimera / Phố Dao Mổ" — Chuẩn Tầng Đáy):** Cắt ghép trực tiếp từ mô cơ, tuyến độc, vảy sừng hoặc mắt sinh vật biến dị. Mang lại uy lực chiến đấu hung bạo, lộ rõ đường gân và vết khâu sinh học dưới da. Mỗi bộ phận cấy lậu làm tụt **10%–25% chỉ số G-Score** khi đi qua các **Trạm Quét Mã DNA** (phải mua thẻ giả *"Rửa Gen"* hoặc đi ống ngầm).'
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
      label: 'Kinh tế A-Cred',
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
      label: 'Bản đồ 4 Khu vực',
      blocks: [
        {
          type: 'cards',
          title: 'Bốn Tọa Độ Trọng Yếu Tại Tuyến 1',
          hint: 'Nhấn vào từng khu vực để xem các địa danh & thế lực chi tiết ↗',
          items: [
            {
              id: 'c1-eden',
              badge: 'TẦNG THƯỢNG · +800M',
              title: 'Thượng Đô Eden',
              summary:
                'Nằm trên các trụ chống khổng lồ cao 800 mét dưới mái vòm lọc khí tuyệt đối, bầu trời hologram 24°C vĩnh cửu.',
              popup: {
                subtitle: 'Kiến trúc San hô Canxi Sinh học · Thủy tinh Chitin tự liền vết xước',
                sections: [
                  {
                    title: 'Không gian sinh thái thượng lưu',
                    paragraphs: [
                      'Bầu trời là **Trần Quang Học Hologram** luôn giữ nhiệt độ 24°C hoàn hảo với nắng vàng ban ngày và trăng tím dịu nhẹ ban đêm. Kiến trúc được "nuôi trồng" từ *San hô Canxi Sinh học* và *Thủy tinh Chitin* tự liền vết xước, tỏa hương **Thực vật Quang sinh học** an thần 24/7 cùng đàn **Thú cưng Chimera** thanh nhã (hồ ly phát quang, bướm pha lê) đã cắt bỏ gen hung dữ.'
                    ]
                  },
                  {
                    title: 'Các địa danh tiêu biểu',
                    bullets: [
                      '**Đại Lộ Bạch Ngọc (The Ivory Promenade):** Trục phố thượng lưu lát đá cẩm thạch phát quang tự nhiên, dinh thự vỏ sò và thác nước nhân tạo nơi đàn *Bướm Pha Lê* vỗ cánh phát nhạc âm tần thấp và những chiếc *Aero-Pod* lướt êm dưới sự giám sát của drone an ninh ngụy trang thành chim hạc thủy tinh.',
                      '**Khu Vườn Treo "Ambrosia":** Tổ hợp nhà hát opera và sảnh tiệc xa hoa treo lơ lửng bằng dây leo phát quang khổng lồ. Trong tiếng hát đa âm sắc của ca sĩ cấy *Thanh quản Sơn Ca*, giới thượng lưu hít *"Sương Ngọc"*, nhấm nháp rượu vang huyết thanh, bàn chuyện thanh lọc gen và lén chuyền tay những ống thuốc **Nectar** thử nghiệm đầu tiên.',
                      '**Thẩm Mỹ Viện Di Truyền "Chrysalis":** Trung tâm trẻ hóa tế bào dành riêng cho giới tinh hoa, ngâm mình trong bồn dịch ối nhân tạo ấm áp để thay nội tạng và cấy ghép *Bio-Mod* quý tộc không vết khâu.',
                      '**Quảng Trường Thiên Thang:** Cửa ngõ kiểm soát trục thang máy trọng lực **Thiên Thang** nối xuống tầng đáy, canh gác 24/7 bởi **Vệ Binh Tinh Tuyển Aeterna** trong giáp vỏ sừng trắng toát và đàn **Chó Săn Sinh Học (Bio-Hounds)** không mắt có khả năng đánh hơi mã DNA lỗi hoặc *Bio-Mod* lậu từ cách 200 mét.'
                    ]
                  }
                ]
              }
            },
            {
              id: 'c1-roots',
              badge: 'TẦNG ĐÁY · 0–8KM',
              title: 'Xứ Nod / The Roots (Khu Rễ)',
              summary:
                'Vĩnh viễn dưới bóng râm đáy kim loại của Thượng Đô Eden, chìm trong Mưa Axit Nhẹ và ánh đèn ống dẫn dịch sinh học.',
              popup: {
                subtitle: 'Tên quý tộc gọi: Xứ Nod · Tên dân bản địa gọi: The Roots (Khu Rễ)',
                sections: [
                  {
                    title: 'Nhịp sống dưới bóng tối vĩnh cửu',
                    paragraphs: [
                      'Không bao giờ thấy mặt trời. "Ban ngày" đánh dấu bằng tiếng còi báo ca và dàn đèn cao áp công nghiệp vàng đục bật sáng dưới bụng trụ cột; "Ban đêm" (Giờ giới nghiêm) chìm vào bóng tối ẩm ướt của **Mưa Axit Nhẹ**, khói hơi nước và ánh sáng lập lòe từ các đường ống dẫn dịch sinh học xanh-tím.'
                    ]
                  },
                  {
                    title: 'Các địa danh & thế lực đường phố',
                    bullets: [
                      '**Chợ Đêm "Mạch Máu" (The Vein Market):** Khu chợ sầm uất bám dọc ống dẫn dịch chính dưới ánh đèn lồng nấm — giao dịch xiên nấm nướng, *Ống Huyết Thanh Miễn Dịch* pha loãng, thuốc nhỏ mắt *"Giọt Lệ Hồng"*, linh kiện tháo xác và dịch vụ *"Rửa Gen"*.',
                      '**Phố Dao Mổ (Scalpel Alley):** Hẻm nhỏ nồng nặc mùi cồn và máu tươi nơi các **"Ripperdoc Sinh Học"** mở phòng khám cấy ghép chui sau rèm nhựa đục; xen lẫn giữa các tiệm chợ đen là trạm y tế từ thiện ngụy trang do hội **Người Gác Đêm** âm thầm vận hành.',
                      '**Quán Bar "Bào Tử Đêm":** Khoét sâu vào thân cây nấm hóa thạch cao 30 mét dưới chân Trụ Cột Số 4 — điểm tập kết trung lập của lính đánh thuê, thám tử tư, kẻ buôn tin tức bên ly rượu *"Máu Rễ"*, nơi giao thoa giữa **Băng "Ký Sinh"** (chuyên đục trộm ống dẫn dịch, bắt cóc người vô gia cư bán làm vật thí nghiệm) và **Đội Tự Vệ Khu Rễ** (cựu binh *Bio-Mod* bảo vệ chung cư công nhân).',
                      '**Hệ Thống Cống Ngầm Rừng Nấm (Độ sâu 50–100m):** Mê cung cống thoát nước nơi nước thải nhiễm hợp chất *Nectar* nuôi dưỡng rừng nấm phát sáng cao 15–20 mét. Chốn dung thân của dân vô gia cư (nhiều người gần đây mất tích bí ẩn), nơi râm ran lời đồn về **"Bóng Ma Máu Trắng"** (một cá thể **Mẫu vật X** trốn thoát bị mất trí nhớ có máu tự chữa lành mọi vết thương), và xuất hiện sinh vật biến dị đời đầu: quạ 3 mắt, đỉa ống dẫn, cá sấu bạch tạng mù và chó hoang mọc gai xương.'
                    ]
                  }
                ]
              }
            },
            {
              id: 'c1-aeterna',
              badge: 'TRỤC TRUNG TÂM · (0,0)',
              title: 'Tháp Aeterna (Cao 1.200m)',
              summary:
                'Trụ sở Aeterna hình Chuỗi Xoắn Kép DNA: tầng Tartarus (150m) rút máu Mẫu vật X, và Bunker Số 0 (300m) của hội Người Gác Đêm.',
              popup: {
                subtitle: 'Đầu não Aeterna, Ngục Tartarus & Căn Cứ Ngầm Người Gác Đêm',
                sections: [
                  {
                    title: 'Cấu trúc theo chiều dọc của Tháp',
                    bullets: [
                      '**Đỉnh tháp (800 – 1.200m):** **Cung Điện Trường Sinh** của *Hội đồng Trường Sinh*.',
                      '**Thân tháp (0 – 800m):** Các viện nghiên cứu dược phẩm và trung tâm điều hành *Bio-Link*.',
                      '**Tầng Âm "Tartarus" (Sâu 150m dưới lòng đất):** Nhà ngục giải phẫu tuyệt mật — nơi giam giữ, rút máu các cá thể **Mẫu vật X** để tổng hợp huyết thanh **Nectar** và đặt **Trạm Phát Sóng Ổn Định Từ Trường**.',
                      '**Căn Cứ Ngầm "Bunker Số 0" (Độ sâu 300m dưới lòng đất):** Tổng hành dinh tuyệt mật của hội **Người Gác Đêm** (liên minh các nhà khoa học và bác sĩ có lương tri đang âm thầm nghiên cứu thuốc giải *Nectar*, lưu giữ kho tri thức y sinh nhân loại và thu thập bằng chứng lật đổ Aeterna).'
                    ]
                  },
                  {
                    title: 'Ba Phân Cục Quyền Lực Nội Bộ Aeterna',
                    bullets: [
                      '**1. Khối Nghiên Cứu Sinh Mệnh "Huyết Dương" (Helios Bio-Division):** Phụ trách y học thương mại trên mặt đất nhưng ngầm điều hành dự án huyết thanh *Nectar* dưới ngục *Tartarus*.',
                      '**2. Cục Kiểm Soát Di Truyền & Thanh Lọc (Eugenics Bureau):** Quản lý mạng lưới *Bio-Link*, *Trạm Quét Mã DNA* và đội *Vệ Binh Tinh Tuyển*, nắm quyền giáng cấp bất kỳ ai có *G-Score* tụt xuống dưới 60% đày xuống *The Roots*.',
                      '**3. Ban Xử Lý Đặc Nhiệm "Ám Ảnh" (Black-Ops Containment Unit):** Đơn vị mật chuyên phong tỏa *Hố Sụt Lượng Tử*, săn lùng *Mẫu vật X* trốn thoát dưới cống ngầm và truy sát các thành viên **Người Gác Đêm**.'
                    ]
                  }
                ]
              }
            },
            {
              id: 'c1-east',
              badge: 'NGOẠI Ô ĐÔNG · 15–20KM',
              title: 'Hố Sụt Lượng Tử & Vành Đai Đông',
              summary:
                'Rừng Vành Đai Xanh, Thị trấn Đá Đen và Hố Sụt sâu 120m — nơi các sinh vật cộng sinh bí ẩn (Mẫu vật X) lần đầu xuất hiện.',
              popup: {
                subtitle: 'Chấn động địa chất lượng tử dị thường & Khu phong tỏa số 9',
                sections: [
                  {
                    title: 'Ba địa điểm tại Vành Đai Phía Đông',
                    bullets: [
                      '**Khu Rừng Bảo Tồn Sinh Học & Trạm Nghiên Cứu Ngoại Vi "Vành Đai Xanh":** Vành đai rừng thử nghiệm gen rộng lớn với cổ thụ xanh thẫm cao 40–50 mét có rễ nổi cuộn tròn như trăn và nhựa cây ăn mòn nhẹ (tiền thân của *Rừng Huyết Thực* ở Tuyến 2). Giữa rừng có các trạm nghiên cứu rào điện bảo vệ để nuôi cấy thực vật biến dị và huấn luyện *Chó Săn Sinh Học* cùng thú *Chimera* quân sự.',
                      '**Thị Trấn Khai Khoáng Bỏ Hoang "Đá Đen" (Rìa phía Tây Hố Sụt):** Khu mỏ ngừng hoạt động sau sự kiện chấn động không gian, trở thành điểm tập kết ngầm của giới buôn lậu ngoại ô, lính đánh thuê tự do và các thành viên **Người Gác Đêm** tìm cách vượt lưới tuần tra.',
                      '**Hố Sụt Lượng Tử (Khu Phong Tỏa Quân Sự Số 9):** Miệng hố sâu 120 mét bị thủy tinh hóa đen nhánh sau một vụ **chấn động địa chất lượng tử dị thường** — nơi các cá thể sinh vật cộng sinh bí ẩn có dòng máu tự chữa lành (**Mẫu vật X**) lần đầu tiên xuất hiện trước khi bị Aeterna vây bắt. Toàn bộ miệng hố bị phong tỏa bằng hàng rào laser và **Trạm Thu Sóng Lượng Tử**; dưới đáy hố sương mù vẫn còn hiện tượng nhiễu loạn trọng lực cục bộ làm đá vụn lơ lửng.'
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
      id: 'transitions',
      label: 'Chuyển tiếp Ngày Số 0',
      blocks: [
        {
          type: 'callout',
          tone: 'info',
          title: 'Chuyển Tiếp Lịch Sử Tuyến Tính Khi Chạm Mốc 00:00:00',
          text: 'Trong CHRONOS, khi đồng hồ đếm ngược chạm mốc **Ngày Số 0**, thế giới không kết thúc mà rẽ trực tiếp sang một trong hai giai đoạn lịch sử tiếp theo dựa hoàn toàn trên kết quả hành động của người chơi.'
        },
        {
          type: 'cards',
          title: 'Hai Nhánh Nhân Quả Sau Ngày Số 0',
          hint: 'Nhấn vào từng nhánh để đọc chi tiết quá trình chuyển tiếp ↗',
          items: [
            {
              id: 'c1-branch-a',
              badge: 'NHÁNH 1A · ĐẠI DỊCH BÙNG PHÁT',
              title: 'Chuyển Tiếp Sang "Những Năm Đầu Tận Thế (Năm 1 – 10)"',
              summary:
                'Tháp Aeterna gãy đôi ở 600m, làn sóng Zombie Đời Đầu bùng phát và nhân vật tự động biến đổi theo Cơn Sốt Huyết Tinh mà không có bảng chọn lại chủng loài.',
              kaomoji: '(｡•́︿•̀｡)',
              popup: {
                subtitle: 'Nối liền mạch lịch sử sang Tuyến 2 (Năm thứ 10)',
                sections: [
                  {
                    title: 'Sự Sụp Đổ Cấu Trúc',
                    paragraphs: [
                      'Nếu dự án *Nectar* không được vô hiệu hóa an toàn, *Trạm Phát Sóng Ổn Định Từ Trường* dưới tầng Tartarus quá tải phát nổ. Vụ nổ dây chuyền làm **Tháp Aeterna (1.200m) gãy đôi ở độ cao 600 mét**, đập vỡ một mảng lớn mái vòm lọc khí của Thượng Đô Eden.',
                      'Hàng ngàn quý tộc đã tiêm *Nectar* đồng loạt phát bệnh và biến dị ngay giữa các sảnh tiệc; trục thang máy *Thiên Thang* đứt cáp khóa chết. Lực lượng *Vệ Binh Tinh Tuyển* còn sống dựng tường thép phong tỏa nửa mái vòm còn nguyên (lập tiền thân của *Pháo đài Tân Eden*), trong khi dân tầng đáy *The Roots* rút xuống ga tàu điện ngầm (*Ga Đèn Đỏ* sơ khai) cố thủ trước làn sóng **Zombie Đời Đầu (Feral Infected)** — những xác sống còn máu thịt tươi, di chuyển cuồng loạn theo bầy và bắt đầu kết tinh những viên **Phôi Hạch (Cấp 1)** đầu tiên trong lồng ngực.'
                    ]
                  },
                  {
                    title: 'Cơn Sốt Huyết Tinh & Biến Đổi Cơ Thể Theo Nhân Quả',
                    paragraphs: [
                      'Hệ thống **không cung cấp bảng chọn lại chủng loài**. Dựa hoàn toàn vào mức độ phơi nhiễm, trang bị bảo hộ và hành động trước đó, nhân vật tự động chuyển hóa theo một trong bốn hướng:'
                    ],
                    bullets: [
                      '**(1) Giữ nguyên là Người thường:** Nếu bảo hộ hô hấp kín kẽ, ở trong hầm lọc khí hoặc dùng *Ống Huyết Thanh Miễn Dịch* chuẩn.',
                      '**(2) Dị năng giả Đời Đầu:** Trải qua **Cơn Sốt Huyết Tinh (24–48 giờ)** thức tỉnh dị năng (nếu từng tiếp xúc với *Nectar* tinh chế hoặc xung từ trường lõi).',
                      '**(3) Người biến dị Đời Đầu:** Đột biến nếu phơi nhiễm *Nectar* thô, máu thú biến dị hoặc cấy nhiều *Bio-Mod dòng Chimera*.',
                      '**(4) Zombie Có Ý Thức Đời Đầu:** Tỉnh lại nếu trúng độc chí mạng nhưng có ý chí sinh tồn cực hạn.'
                    ]
                  },
                  {
                    callout: {
                      tone: 'lore',
                      title: 'Dòng chảy thời gian tiếp diễn',
                      text: 'Đồng hồ hệ thống chuyển sang đếm tiến qua các năm tận thế, nối liền mạch lịch sử tới Năm thứ 10 (Tuyến 2).'
                    }
                  }
                ]
              }
            },
            {
              id: 'c1-branch-b',
              badge: 'NHÁNH 1B · NGĂN CHẶN THÀNH CÔNG',
              title: 'Kỷ Nguyên Biopunk Hậu Khủng Hoảng',
              summary:
                'Triệt phá dự án Nectar & ổn định nguồn phát tán trước giờ G: Hội đồng Trường Sinh sụp đổ, mở ra kỷ nguyên chính trị mới không giới hạn ngày.',
              kaomoji: '٩(ˊᗜˋ )و',
              popup: {
                subtitle: 'Thảm họa sinh học được ngăn chặn hoàn toàn',
                sections: [
                  {
                    paragraphs: [
                      'Nếu người chơi triệt phá thành công dự án *Nectar* và ổn định được nguồn phát tán trước giờ G, thảm họa sinh học được ngăn chặn.',
                      '*Hội đồng Trường Sinh Aeterna* sụp đổ, đồng hồ hệ thống chuyển sang **chế độ đếm ngày mở rộng không giới hạn** để người chơi tiếp tục sống và định hình trật tự chính trị mới giữa Thượng Đô Eden và The Roots.'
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
      id: 'network',
      label: 'Mạng xã hội & Diễn đàn',
      blocks: [
        {
          type: 'callout',
          tone: 'lore',
          title: 'Mạng Thần Kinh Quang Học "Bio-Net" (Aether & Mạch Ngầm)',
          text: 'Công dân truy cập mạng thông qua màn hình Hologram chiếu từ vòng cổ tay *Bio-Link* hoặc hiển thị trực tiếp lên võng mạc *Bio-Mod*, bị phân hóa thành hai tầng mạng đối lập:'
        },
        {
          type: 'cards',
          title: 'Hạ Tầng Truyền Thông Kỷ Nguyên Biopunk',
          hint: 'Nhấn vào từng thẻ để xem cơ chế phân quyền, kênh chính & bài đăng mẫu ↗',
          items: [
            {
              id: 'net1-aether',
              badge: 'THƯỢNG ĐÔ EDEN',
              title: 'Mạng Xã Hội Thượng Lưu "AETHER"',
              summary:
                'Mọi tài khoản liên kết DNA thật và hiển thị công khai huy hiệu G-Score cạnh tên; dân tầng đáy dưới 60% bị khóa ở chế độ Khán Giả Câm.',
              popup: {
                subtitle: 'Mạng xã hội thượng lưu phân tầng theo Chỉ số Thuần Khiết Gen',
                sections: [
                  {
                    title: 'Cơ chế Phân quyền Mã Gen',
                    paragraphs: [
                      'Mọi tài khoản bắt buộc liên kết với mã DNA thật và hiển thị công khai huy hiệu **Chỉ số Thuần Khiết Gen (G-Score)** ngay cạnh tên:'
                    ],
                    bullets: [
                      '`⟡ Hào Quang Bạch Kim | G-Score > 95%`: Giới quý tộc và Hội đồng Aeterna — bài đăng luôn được thuật toán ưu tiên đẩy lên đầu và có quyền xóa bài của cấp thấp hơn.',
                      '`◈ Lam Ngọc | G-Score: 80%–94%`: Nhân sự cấp cao, bác sĩ *Chrysalis*, nghệ sĩ.',
                      '`▫ Bạc Xám | G-Score: 60%–79%`: Tầng lớp hầu cận.',
                      '**G-Score dưới 60%:** Cư dân tầng đáy bị khóa ở chế độ *Khán Giả Câm (Chỉ đọc)*, không có quyền bình luận trừ khi sử dụng chip bẻ khóa lậu.'
                    ]
                  },
                  {
                    title: 'Các kênh chính',
                    bullets: [
                      '**#Nhật-Ký-Vòm-Trời:** Nơi giới thượng lưu phô trương thú cưng *Chimera*, các buổi dạ tiệc ở *Khu Vườn Treo Ambrosia* và các ca trẻ hóa tế bào tại *Chrysalis*.',
                      '**#Bản-Tin-Aeterna:** Kênh thông báo chính thống và lệnh truy nã của *Cục Kiểm Soát Di Truyền*.',
                      '**#Hội-Trường-Sinh:** Phòng thảo luận kín chỉ dành cho *G-Score ≥ 96%* hoặc có mã mời — nơi giới tinh hoa bí mật bàn luận về thuốc thử nghiệm **Nectar** cùng những phản ứng phụ kỳ lạ.'
                    ]
                  }
                ]
              }
            },
            {
              id: 'net1-mycelium',
              badge: 'TẦNG ĐÁY · THE ROOTS / XỨ NOD',
              title: 'Diễn Đàn Ngầm "MẠCH NGẦM (The Mycelium)"',
              summary:
                'Vận hành trên trạm phát sóng lậu gắn dọc đường ống dịch sinh học và rừng nấm ngầm để trốn tránh kiểm duyệt của Aeterna.',
              popup: {
                subtitle: 'Diễn đàn ẩn danh của thế giới ngầm Khu Rễ',
                sections: [
                  {
                    title: 'Cơ chế Ẩn danh',
                    paragraphs: [
                      'Vận hành trên các trạm phát sóng lậu gắn ký sinh dọc đường ống dẫn dịch sinh học và rừng nấm ngầm nhằm trốn tránh sự kiểm duyệt của Aeterna. Người dùng sử dụng biệt danh ẩn danh kèm nhãn uy tín chợ đen (`★ Ripperdoc / Thợ Săn / Trung Gian / Ẩn Danh`).'
                    ]
                  },
                  {
                    title: 'Các kênh chính',
                    bullets: [
                      '**#Bảng-Máu:** Sàn giao nhận ủy thác của lính đánh thuê, thám tử tư, tìm người mất tích dưới cống ngầm hoặc treo thưởng ám sát.',
                      '**#Chợ-Dao-Mổ:** Mua bán *Bio-Mod dòng Chimera* tháo xác, *Ống Huyết Thanh Miễn Dịch*, dịch vụ *"Rửa Gen"* và đánh giá các phòng khám *Ripperdoc* tại *Phố Dao Mổ*.',
                      '**#Tiếng-Thì-Thầm-Khu-Rễ:** Diễn đàn chia sẻ lộ trình tuần tra của *Vệ Binh Tinh Tuyển*, cảnh báo nạn bắt cóc của *Băng "Ký Sinh"* và tin đồn về *"Bóng Ma Máu Trắng"*.'
                    ]
                  }
                ]
              }
            },
            {
              id: 'net1-sample',
              badge: '🌐 BÀI ĐĂNG MẪU · MẠCH NGẦM',
              title: 'Kênh: #Tiếng-Thì-Thầm-Khu-Rễ',
              summary:
                '[@ĐènLồngNấm_04]: "Đêm qua dưới Cống Ngầm Nhánh 4 lại có thêm 3 người nhặt nấm mất tích không dấu vết..."',
              kaomoji: '(｡•́︿•̀｡)',
              popup: {
                subtitle: 'Bản chụp luồng thảo luận trực tiếp trên Diễn Đàn Ngầm',
                sections: [
                  {
                    thread: {
                      network: '🌐 DIỄN ĐÀN NGẦM: MẠCH NGẦM',
                      channelLabel: 'Kênh:',
                      channel: '#Tiếng-Thì-Thầm-Khu-Rễ',
                      author: '@ĐènLồngNấm_04',
                      badge: '★ Cựu Binh Khu Rễ',
                      time: '12 phút trước',
                      body: '"Đêm qua dưới Cống Ngầm Nhánh 4 lại có thêm 3 người nhặt nấm mất tích không dấu vết. Đừng ai xuống đó một mình, đội đặc nhiệm Ám Ảnh của Aeterna vừa thả Chó Săn Sinh Học xuống lùng sục suốt từ nửa đêm."',
                      stats: '💬 14 Bình luận ︱ ⚡ 38 Tín hiệu đồng tình',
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
            }
          ]
        }
      ]
    }
  ]
};