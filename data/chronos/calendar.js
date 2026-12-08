window.WORLDS = window.WORLDS || { ouroboros: {}, chronos: {} };

window.WORLDS.chronos.calendar = {
  id: 'calendar',
  theme: 'calendar',
  icon: '◷',
  navTitle: 'Hệ thống niên đại',
  title: 'Hệ Thống Lịch Pháp & Niên Đại Lịch Sử',
  subtitle: 'Trục thời gian tuyến tính 1.200 năm được đánh dấu bằng ba hệ thống lịch pháp qua ba kỷ nguyên',
  bannerQuote:
    'Từ dương lịch chuẩn xác trên vòng tay Bio-Link thời tiền tận thế, tới hai mùa khí quyển khắc nghiệt thời Thiên Khải, và nhịp 4 mùa sinh thái vô hạn của nền văn minh Cộng Sinh.',
  subTabs: [
    {
      id: 'aeterna',
      label: 'Lịch Aeterna',
      blocks: [
        {
          type: 'calendar-almanac',
          title: 'Tuyến 1 · Lịch Aeterna (2145–2148+)',
          hint: 'Kéo đĩa tròn hoặc chạm vào số mốc để xem từng cột mốc thời gian',
          eras: [
            {
              id: 'cal-chro-1',
              navTitle: 'Lịch Aeterna',
              sheetTitle: 'BIO-LINK SYNC // LỊCH AETERNA ĐA NĂM',
              sheetSub: 'Dương lịch 12 tháng · Đồng bộ vòng tay sinh học',
              initialIndex: 0,
              footerNote:
                'Sử dụng dương lịch 12 tháng tiêu chuẩn (`Ngày/Tháng/Năm`), đồng bộ hóa tự động trên vòng tay sinh học *Bio-Link* của toàn bộ công dân.',
              milestones: [
                {
                  code: '01',
                  shortTag: '2145–2146',
                  dateLabel: 'NĂM 2145 – 2146',
                  tone: 'cyan',
                  badge: 'GIAI ĐOẠN TIỀN KHỦNG HOẢNG',
                  title: 'Tự Chọn Mốc Khởi Đầu Sớm Trước Thảm Họa',
                  paragraphs: [
                    'Trong CHRONOS, người chơi có thể tự chọn khởi đầu sớm từ nhiều tháng hoặc **nhiều năm trước biến cố** (như năm `2145` hoặc `2146`), trải nghiệm nhịp sống thế giới cũ trước khi bóng đen đại dịch ập tới.'
                  ]
                },
                {
                  code: '02',
                  shortTag: '01/11/2147',
                  dateLabel: '01/11/2147',
                  tone: 'amber',
                  badge: 'VÍ DỤ MỐC ĐẾM NGƯỢC · CÒN 30 NGÀY',
                  title: 'Khởi Đầu Tiết Cuối Thu Trước Ngày Số 0',
                  paragraphs: [
                    'Mốc tham chiếu 30 ngày trước thảm họa bắt đầu từ **Ngày 01/11/2147** — giữa tiết trời cuối thu lạnh giá của tầng đáy *The Roots*, đối lập hoàn toàn với bầu trời 24°C trên *Eden*.'
                  ]
                },
                {
                  code: '03',
                  shortTag: '01/12/2147',
                  dateLabel: '01/12/2147',
                  tone: 'danger',
                  badge: 'MỐC 00:00:00 · NGÃ RẼ LỊCH SỬ',
                  title: 'Ngày Số 0 — Điểm Phân Nhánh 1A & 1B',
                  paragraphs: [
                    'Biến cố **Ngày Số 0** được ấn định vào thời điểm chuyển giao đầu mùa đông (**Ngày 01/12/2147 Lịch Aeterna**).',
                    'Nếu đại dịch bùng phát (Nhánh 1A), lịch sử bước sang **Năm Thứ 1 Niên Lịch Thiên Khải**; còn nếu ngăn chặn thành công (Nhánh 1B), thời đại cũ tiếp tục chuyển sang giai đoạn Hậu Khủng Hoảng.'
                  ]
                },
                {
                  code: '04',
                  shortTag: '2148+',
                  dateLabel: 'NĂM 2148+',
                  tone: 'mint',
                  badge: 'NHÁNH 1B · HẬU KHỦNG HOẢNG',
                  title: 'Lịch Aeterna Tiếp Diễn Tự Do Không Giới Hạn',
                  paragraphs: [
                    'Khi biến cố Ngày Số 0 bị ngăn chặn thành công ở Nhánh 1B, dương lịch trên *Bio-Link* không bị đứt gãy mà tiếp tục nối dài sang **Năm 2148+** mở ra dòng lịch sử tự do không giới hạn.'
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
              id: 'cal-chro-2',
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
                    'Chu kỳ các *Mẫu Thể* sinh sản mạnh nhất trong năm. Những trận *Mưa Bào Tử Đỏ* trút xuống dày đặc và thảm thực vật ăn thịt tại *Rừng Huyết Thực* phát triển hung hãn.'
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
                  shortTag: 'Tiền 01/12',
                  dateLabel: 'TRƯỚC 01/12 · NĂM 10',
                  tone: 'amber',
                  badge: 'GIAI ĐOẠN ĐẾM NGƯỢC TỰ CHỌN',
                  title: 'Chuẩn Bị Trước Thời Điểm Kích Hoạt Tháp',
                  paragraphs: [
                    'Trong CHRONOS, người chơi tự chọn số ngày đếm ngược trong năm trước mốc kích hoạt Tháp Thanh Tẩy giữa thời tiết khắc nghiệt của *Mùa Tro Lạnh*.'
                  ]
                },
                {
                  code: '04',
                  shortTag: '01/12 · N10',
                  dateLabel: '01/12 · NĂM THỨ 10',
                  tone: 'danger',
                  badge: 'MỐC THÁP THANH TẨY',
                  title: 'Kích Hoạt Tháp Thanh Tẩy Trên Đỉnh 600m',
                  paragraphs: [
                    'Sự kiện kích hoạt **Tháp Thanh Tẩy** trên đỉnh tháp gãy 600 mét được ấn định vào **Ngày 01/12, Năm Thứ 10 Thiên Khải**.',
                    'Tùy việc Thượng Viện tráo lõi có bị ngăn hay không, lịch sử sẽ bước sang **Kỷ Nguyên Tái Thiết** hoặc mở đường nối tới **Lịch Cộng Sinh**.'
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
          title: 'Tuyến 3 · Lịch Cộng Sinh (Năm 1.200+)',
          hint: 'Kéo đĩa tròn hoặc chạm vào số mốc để xem 4 Mùa Sinh Thái & Đại Lễ Rạng Đông',
          eras: [
            {
              id: 'cal-chro-3',
              navTitle: 'Lịch Cộng Sinh',
              sheetTitle: 'LỊCH CỘNG SINH · 4 MÙA SINH THÁI',
              sheetSub: '12 Tháng × 30 Ngày · Nhịp điệu thiên nhiên',
              initialIndex: 0,
              footerNote:
                'Tính Năm 01 từ thời điểm *Sóng Dung Hợp Sinh Quyển* lắng xuống và mầm *Cây Thế Giới* đầu tiên đâm chồi. Thay vì gọi tên tháng bằng những con số khô khan của người cổ đại, **Chủng Cộng Sinh (Homo Symbiosis)** chia một năm thành **4 Mùa Sinh Thái (12 Tháng × 30 ngày/tháng)** gắn liền với nhịp điệu của thiên nhiên.',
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
                    'Ba tháng mở đầu một năm mới của **Chủng Cộng Sinh (Homo Symbiosis)**, bắt đầu từ **Ngày 01 Tháng Chồi Non** sau khi khép lại Tuần Lễ Bình Minh.'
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
                    'Chu kỳ mùa hạ trong hệ thống 12 tháng × 30 ngày gắn liền với nhịp điệu sinh thái của nền văn minh Cộng Sinh.'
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
                    'Chu kỳ mùa thu kết tinh của hệ lịch sinh thái 4 mùa trước khi bước vào kỳ tĩnh dưỡng cuối năm.'
                  ]
                },
                {
                  code: '04',
                  shortTag: 'Đông',
                  dateLabel: 'MÙA TĨNH DƯỠNG (ĐÔNG)',
                  tone: 'cyan',
                  badge: 'MÙA SINH THÁI IV · 3 THÁNG × 30 NGÀY',
                  title: 'Mùa Tĩnh Dưỡng — Ba Tháng Cuối Năm',
                  months: ['Tháng Mưa Ngọc (T10)', 'Tháng Tuyết Trắng (T11)', 'Tháng Rễ Sâu (T12)'],
                  paragraphs: [
                    'Chu kỳ mùa đông tĩnh dưỡng khép lại tại **Tháng Rễ Sâu (T12)** — tháng diễn ra lễ hội lớn nhất trong năm của toàn Thánh Đô.'
                  ]
                },
                {
                  code: '05',
                  shortTag: 'Rạng Đông',
                  dateLabel: '26–30 THÁNG RỄ SÂU',
                  tone: 'aurora',
                  badge: '✦ LỄ HỘI THƯỜNG NIÊN · 5 NGÀY CUỐI NĂM',
                  title: 'Tuần Lễ Bình Minh & Đại Lễ Cộng Hưởng "Rạng Đông"',
                  paragraphs: [
                    'Năm ngày cuối cùng của năm (**Từ Ngày 26 đến Ngày 30 Tháng Rễ Sâu**) là dịp lễ hội giao hòa thiêng liêng nhất khi vòng cộng hưởng *Giếng Trời* đạt độ cực quang rực rỡ nhất. Cư dân khắp Thánh Đô cùng thả hàng ngàn con thuyền hoa chở *Hạt Quang Hợp* trôi kín mặt *Hồ Gương Tinh Thể*, hòa nhạc chuông pha lê tại *Điện Cộng Hưởng* và cử hành **Đại Lễ Cộng Hưởng "Rạng Đông"** để điều hòa từ trường, xoa dịu *Hội chứng "Tiếng Vọng Cổ Đại"* trước khi bước sang **Ngày 01 Tháng Chồi Non** của năm mới.'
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