window.WORLDS = window.WORLDS || { ouroboros: {}, chronos: {} };

window.WORLDS.ouroboros.calendar = {
  id: 'calendar',
  theme: 'calendar',
  icon: '◷',
  navTitle: 'Hệ thống niên đại',
  title: 'Hệ Thống Lịch Pháp & Niên Đại Lịch Sử',
  subtitle: 'Sự biến đổi của nền văn minh qua 1.200 năm được đánh dấu bằng ba hệ thống lịch pháp riêng biệt',
  bannerQuote:
    'Từ dương lịch chuẩn xác trên vòng tay Bio-Link thời tiền tận thế, tới hai mùa khí quyển khắc nghiệt thời Thiên Khải, và nhịp 4 mùa sinh thái của nền văn minh Cộng Sinh.',
  subTabs: [
    {
      id: 'aeterna',
      label: 'Lịch Aeterna',
      blocks: [
        {
          type: 'calendar-almanac',
          title: 'Tuyến 1 · Lịch Aeterna (Năm 2147)',
          hint: 'Kéo đĩa tròn hoặc chạm vào số mốc để xem từng cột mốc thời gian',
          eras: [
            {
              id: 'cal-ouro-1',
              navTitle: 'Lịch Aeterna',
              sheetTitle: 'BIO-LINK SYNC // LỊCH AETERNA 2147',
              sheetSub: 'Dương lịch 12 tháng tiêu chuẩn · Vòng lặp 30 ngày cuối',
              initialIndex: 0,
              footerNote:
                'Sử dụng dương lịch 12 tháng tiêu chuẩn (`Ngày/Tháng/Năm`), đồng bộ hóa tự động trên vòng tay sinh học *Bio-Link* của toàn bộ công dân.',
              milestones: [
                {
                  code: '01',
                  shortTag: 'Bio-Link',
                  dateLabel: 'TIỀN BIẾN CỐ · 2147',
                  tone: 'cyan',
                  badge: 'ĐỒNG BỘ SINH HỌC',
                  title: 'Dương Lịch 12 Tháng Trên Bio-Link',
                  paragraphs: [
                    'Mọi công dân trong thế giới cũ đều vận hành theo dương lịch 12 tháng tiêu chuẩn được đồng bộ hóa tự động trên vòng tay sinh học *Bio-Link*, trước khi vòng đếm ngược 30 ngày cuối cùng khởi phát.'
                  ]
                },
                {
                  code: '02',
                  shortTag: '01/11/2147',
                  dateLabel: '01/11/2147',
                  tone: 'amber',
                  badge: 'KHỞI ĐẦU 30 NGÀY CUỐI CÙNG',
                  title: 'Ngày 01/11/2147 — Đếm Ngược Trước Thảm Họa',
                  paragraphs: [
                    'Khoảng thời gian 30 ngày trước thảm họa bắt đầu từ **Ngày 01/11/2147** — thời điểm tiết trời cuối thu lạnh giá khiến sương mù công nghiệp và mưa axit dưới tầng đáy *The Roots* trở nên ngột ngạt hơn bao giờ hết, đối lập hoàn toàn với bầu trời giả lập 24°C vĩnh cửu trên *Thượng Đô Eden*.'
                  ]
                },
                {
                  code: '03',
                  shortTag: '01/12/2147',
                  dateLabel: '01/12/2147',
                  tone: 'danger',
                  badge: 'MỐC 00:00:00 · NGÀY SỐ 0',
                  title: 'Ngày 01/12/2147 — Đại Dịch Bùng Phát Toàn Cầu',
                  paragraphs: [
                    'Biến cố **Ngày Số 0** ấn định bùng phát vào thời điểm chuyển giao đầu mùa đông (**Ngày 01/12/2147 Lịch Aeterna**), chấm dứt kỷ nguyên cũ và mở ra **Năm Thứ 1 Niên Lịch Thiên Khải**.'
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'apocalypse',
      label: 'Niên Lịch Thiên Khải',
      blocks: [
        {
          type: 'calendar-almanac',
          title: 'Tuyến 2 · Niên Lịch Thiên Khải (Năm Thứ 10)',
          hint: 'Kéo đĩa tròn hoặc chạm vào số mốc để tra cứu chu kỳ khí quyển & mốc Tháp Thanh Tẩy',
          eras: [
            {
              id: 'cal-ouro-2',
              navTitle: 'Niên Lịch Thiên Khải',
              sheetTitle: 'NIÊN LỊCH THIÊN KHẢI · NĂM THỨ 10',
              sheetSub: 'Đếm từ Ngày Số 0 · Hai chu kỳ khí quyển',
              initialIndex: 0,
              footerNote:
                'Sau khi thế giới cũ sụp đổ vào Ngày Số 0, giới thống trị trên *Pháo đài Tân Eden* thiết lập **Niên Lịch Thiên Khải** tính Năm Thứ 1 kể từ thời điểm đại dịch bùng phát.',
              milestones: [
                {
                  code: '01',
                  shortTag: 'Bão Đỏ',
                  dateLabel: 'THÁNG 3 – THÁNG 9',
                  tone: 'danger',
                  badge: 'CHU KỲ KHÍ QUYỂN I · MÙA BÃO ĐỎ',
                  title: 'Mùa Bão Đỏ & Mưa Bào Tử Đỏ',
                  paragraphs: [
                    'Chu kỳ các *Mẫu Thể* sinh sản mạnh nhất. Những trận *Mưa Bào Tử Đỏ* trút xuống dày đặc và thảm thực vật ăn thịt tại *Rừng Huyết Thực* phát triển hung hãn.'
                  ]
                },
                {
                  code: '02',
                  shortTag: 'Tro Lạnh',
                  dateLabel: 'THÁNG 10 – THÁNG 2',
                  tone: 'frost',
                  badge: 'CHU KỲ KHÍ QUYỂN II · MÙA TRO LẠNH',
                  title: 'Mùa Tro Lạnh & Đêm Cực Quang Đỏ 16 Giờ',
                  paragraphs: [
                    'Chu kỳ mùa đông băng giá khi mây tro bụi che kín mặt trời và đêm **Cực Quang Đỏ** kéo dài tới 16 giờ mỗi ngày, làm nhiệt độ tụt sâu và khiến các bầy xác sống cùng *Nguyên Thể* hoạt động mạnh gấp đôi.'
                  ]
                },
                {
                  code: '03',
                  shortTag: '01/11 · N10',
                  dateLabel: '01/11 · NĂM THỨ 10',
                  tone: 'amber',
                  badge: 'MỐC 30 NGÀY CUỐI CÙNG',
                  title: 'Ngày 01/11, Năm Thứ 10 Thiên Khải',
                  paragraphs: [
                    'Thời điểm khởi đầu chu kỳ **30 ngày cuối cùng** giữa tiết trời băng giá của *Mùa Tro Lạnh* trước khi *Tháp Thanh Tẩy* được kích hoạt.'
                  ]
                },
                {
                  code: '04',
                  shortTag: '01/12 · N10',
                  dateLabel: '01/12 · NĂM THỨ 10',
                  tone: 'danger',
                  badge: 'MỐC KÍCH HOẠT THÁP THANH TẨY',
                  title: 'Ngày 01/12, Năm Thứ 10 — Đỉnh Tháp Gãy 600m',
                  paragraphs: [
                    'Sự kiện kích hoạt **Tháp Thanh Tẩy** trên đỉnh tháp gãy 600 mét được ấn định vào **Ngày 01/12, Năm Thứ 10 Thiên Khải** (tròn đúng một thập kỷ kể từ Ngày Số 0).'
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'symbiosis',
      label: 'Lịch Cộng Sinh',
      blocks: [
        {
          type: 'calendar-almanac',
          title: 'Tuyến 3 · Lịch Cộng Sinh (Năm 1.200)',
          hint: 'Kéo đĩa tròn hoặc chạm vào số mốc để xem 4 Mùa Sinh Thái & Tuần Lễ Bình Minh',
          eras: [
            {
              id: 'cal-ouro-3',
              navTitle: 'Lịch Cộng Sinh',
              sheetTitle: 'LỊCH CỘNG SINH · 4 MÙA SINH THÁI',
              sheetSub: 'Tính Năm 01 từ lúc mầm Cây Thế Giới đâm chồi',
              initialIndex: 0,
              requireUnlock: true,
              footerNote:
                'Tính Năm 01 từ thời điểm *Sóng Dung Hợp Sinh Quyển* lắng xuống và mầm *Cây Thế Giới* đầu tiên đâm chồi. Thay vì gọi tên tháng bằng con số khô khan, **Chủng Cộng Sinh (Homo Symbiosis)** chia một năm thành **4 Mùa Sinh Thái (12 Tháng × 30 ngày/tháng)**.',
              milestones: [
                {
                  code: '01',
                  shortTag: 'Xuân',
                  dateLabel: 'MÙA NẢY MẦM (XUÂN)',
                  tone: 'mint',
                  badge: 'MÙA SINH THÁI I · 3 THÁNG × 30 NGÀY',
                  title: 'Mùa Nảy Mầm — Ba Tháng Đầu Xuân',
                  months: ['Tháng Chồi Non (T1)', 'Tháng Sương Mai (T2)', 'Tháng Hoa Chuông (T3)'],
                  paragraphs: [
                    'Ba tháng mở đầu chu kỳ một năm trong hệ thống **12 Tháng × 30 ngày/tháng** của Chủng Cộng Sinh.'
                  ]
                },
                {
                  code: '02',
                  shortTag: 'Hạ',
                  dateLabel: 'MÙA QUANG HỢP (HẠ)',
                  tone: 'amber',
                  badge: 'MÙA SINH THÁI II · 3 THÁNG × 30 NGÀY',
                  title: 'Mùa Quang Hợp — Ba Tháng Mùa Hạ',
                  months: ['Tháng Nắng Trong (T4)', 'Tháng Vòm Sao (T5)', 'Tháng Mật Hoa (T6)'],
                  paragraphs: [
                    'Chu kỳ mùa hạ trong nhịp 4 mùa sinh thái gắn liền với sự sinh trưởng tự nhiên của nền văn minh Cộng Sinh.'
                  ]
                },
                {
                  code: '03',
                  shortTag: 'Thu',
                  dateLabel: 'MÙA KẾT HẠT (THU)',
                  tone: 'coral',
                  badge: 'MÙA SINH THÁI III · 3 THÁNG × 30 NGÀY',
                  title: 'Mùa Kết Hạt — Ba Tháng Mùa Thu',
                  months: ['Tháng Gió Pha Lê (T7)', 'Tháng Quả Lưu Ly (T8)', 'Tháng Hổ Phách (T9)'],
                  paragraphs: [
                    'Chu kỳ mùa thu trước khi toàn bộ Thánh Đô bước vào mùa tĩnh dưỡng cuối năm.'
                  ]
                },
                {
                  code: '04',
                  shortTag: '01 T12',
                  dateLabel: 'ĐÔNG · MỐC 01 THÁNG RỄ SÂU',
                  tone: 'cyan',
                  badge: 'MÙA TĨNH DƯỠNG · KHỞI ĐẦU 30 NGÀY TUYẾN 3',
                  title: 'Mùa Tĩnh Dưỡng & Ngày 01 Tháng Rễ Sâu, Năm 1.200',
                  months: ['Tháng Mưa Ngọc (T10)', 'Tháng Tuyết Trắng (T11)', 'Tháng Rễ Sâu (T12)'],
                  paragraphs: [
                    'Cấu trúc **30 ngày của Tuyến 3** bắt đầu từ **Ngày 01 Tháng Rễ Sâu, Năm 1.200 Lịch Cộng Sinh** — tháng cuối cùng của *Mùa Tĩnh Dưỡng*.'
                  ]
                },
                {
                  code: '05',
                  shortTag: '26–30 T12',
                  dateLabel: '26–30 THÁNG RỄ SÂU',
                  tone: 'aurora',
                  badge: '✦ TUẦN LỄ BÌNH MINH · 5 NGÀY CUỐI NĂM',
                  title: 'Tuần Lễ Bình Minh & Lễ Hội Giao Hòa',
                  paragraphs: [
                    '**Tuần Lễ Bình Minh (5 ngày cuối cùng của năm — Từ Ngày 26 đến Ngày 30 Tháng Rễ Sâu):** Dịp lễ hội giao hòa thiêng liêng nhất trong năm khi vòng *Giếng Trời* đạt độ cộng hưởng cực quang rực rỡ nhất; cư dân khắp Thánh Đô cùng thả hàng ngàn con thuyền hoa chở *Hạt Quang Hợp* trôi kín mặt *Hồ Gương Tinh Thể* và tổ chức những buổi hòa nhạc chuông pha lê tại *Điện Cộng Hưởng*.'
                  ]
                },
                {
                  code: '06',
                  shortTag: '01/T1 · N01',
                  lockedTag: 'Niêm phong',
                  dateLabel: '01 THÁNG CHỒI NON · NĂM 01',
                  tone: 'dawn',
                  requireUnlock: true,
                  badge: '★ ĐẠI KẾT CỤC · TUYẾN: HẬU OUROBOROS',
                  title: 'Mốc Chuyển Giao Sang "Kỷ Nguyên Bình Minh"',
                  sealedTitle: 'Mốc Chuyển Giao Sau Ngày 30 Tháng Rễ Sâu',
                  sealedText:
                    'Nội dung mốc chuyển giao đặc biệt này sẽ tự động hiển thị sau khi bạn giải mã xong mục **Lưu Trữ Tối Cao**.',
                  paragraphs: [
                    'Trong cấu trúc 30 ngày của Tuyến 3 (bắt đầu từ **Ngày 01 Tháng Rễ Sâu, Năm 1.200 Lịch Cộng Sinh**), khoảnh khắc vòng lặp nhân quả được hóa giải ở Đại Kết Cục để đón những sinh mệnh tái sinh bước ra dưới ánh nắng thực tại sẽ rơi đúng vào bình minh đầu xuân của năm mới — mở ra **Ngày 01 Tháng Chồi Non, Năm 01 Kỷ Nguyên Bình Minh** (trạng thái hệ thống chính thức chuyển sang **Tuyến: Hậu Ouroboros**).'
                  ]
                }
              ]
            }
          ]
        }
      ]
    }
  ]
};