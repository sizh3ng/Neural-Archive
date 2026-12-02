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
      id: 'almanac',
      label: 'Niên đại ba kỷ nguyên',
      blocks: [
        {
          type: 'calendar-almanac',
          title: 'Tra Cứu Tờ Lịch Ba Kỷ Nguyên',
          hint: 'Bấm trực tiếp vào ngày, tháng hoặc năm trên tờ lịch để tương tác',
          eras: [
            {
              id: 'cal-chro-1',
              kind: 'aeterna',
              allowMultiYear: true,
              yearTag: 'TUYẾN 1 · 2145–2148+',
              navTitle: 'Lịch Aeterna',
              sheetTitle: 'BIO-LINK SYNC // LỊCH AETERNA ĐA NĂM',
              sheetSub: 'Chọn năm & tháng để thử mốc đếm ngược tới Ngày Số 0',
              cards: [
                {
                  label: 'ĐỒNG BỘ SINH HỌC',
                  title: 'Dương Lịch 12 Tháng Trên Bio-Link',
                  paragraphs: [
                    'Sử dụng dương lịch 12 tháng tiêu chuẩn (`Ngày/Tháng/Năm`), đồng bộ hóa tự động trên vòng tay sinh học *Bio-Link* của toàn bộ công dân.'
                  ]
                },
                {
                  label: 'MỐC NGÀY SỐ 0 & ĐA NĂM TRONG CHRONOS',
                  title: 'Tự Chọn Mốc Khởi Đầu Trước 01/12/2147 & Hậu Khủng Hoảng (2148+)',
                  paragraphs: [
                    'Biến cố **Ngày Số 0** ấn định vào thời điểm chuyển giao đầu mùa đông (**Ngày 01/12/2147 Lịch Aeterna**). Trong CHRONOS, người chơi có thể tự chọn khởi đầu sớm từ nhiều tháng hoặc **nhiều năm trước đó** (như `2145`, `2146` hoặc mốc 30 ngày từ `01/11/2147` giữa tiết trời cuối thu lạnh giá của *The Roots* đối lập bầu trời 24°C trên *Eden*).',
                    'Từ mốc `01/12/2147`: nếu đại dịch bùng phát lịch chuyển sang **Năm Thứ 1 Thiên Khải**; còn nếu ngăn chặn thành công (Nhánh 1B), Lịch Aeterna tiếp tục sang **Năm 2148+** không giới hạn.'
                  ]
                }
              ]
            },
            {
              id: 'cal-chro-2',
              kind: 'apocalypse',
              yearTag: 'TUYẾN 2 · NĂM THỨ 10',
              navTitle: 'Niên Lịch Thiên Khải',
              sheetTitle: 'NIÊN LỊCH THIÊN KHẢI · NĂM THỨ 10',
              sheetSub: 'Bấm từng tháng để xem chu kỳ khí quyển & mốc Tháp Thanh Tẩy',
              markMonth11: false,
              cards: [
                {
                  label: 'MỐC THÁP THANH TẨY',
                  title: 'Ngày 01/12, Năm Thứ 10 Thiên Khải',
                  paragraphs: [
                    'Sau khi thế giới cũ sụp đổ vào Ngày Số 0, giới thống trị trên *Pháo đài Tân Eden* thiết lập **Niên Lịch Thiên Khải** tính Năm Thứ 1 kể từ thời điểm đại dịch bùng phát.',
                    'Sự kiện kích hoạt **Tháp Thanh Tẩy** trên đỉnh tháp gãy 600 mét được ấn định vào **Ngày 01/12, Năm Thứ 10 Thiên Khải** (người chơi tự chọn số ngày đếm ngược trong năm trước mốc này). Tùy việc Thượng Viện tráo lõi có bị ngăn hay không, lịch sử sẽ bước sang **Kỷ Nguyên Tái Thiết** hoặc mở đường nối tới **Lịch Cộng Sinh**.'
                  ]
                },
                {
                  label: 'NHỊP SỐNG DÂN TẦNG ĐÁY & THỢ SĂN',
                  title: 'Hai Chu Kỳ Khí Quyển Khắc Nghiệt',
                  bullets: [
                    '**Mùa Bão Đỏ (Tháng 3 – Tháng 9):** Chu kỳ các *Mẫu Thể* sinh sản mạnh nhất, những trận *Mưa Bào Tử Đỏ* trút xuống dày đặc và thảm thực vật ăn thịt tại *Rừng Huyết Thực* phát triển hung hãn.',
                    '**Mùa Tro Lạnh (Tháng 10 – Tháng 2):** Chu kỳ mùa đông băng giá khi mây tro bụi che kín mặt trời và đêm **Cực Quang Đỏ** kéo dài tới 16 giờ mỗi ngày, làm nhiệt độ tụt sâu và khiến các bầy xác sống cùng *Nguyên Thể* hoạt động mạnh gấp đôi.'
                  ]
                }
              ]
            },
            {
              id: 'cal-chro-3',
              kind: 'symbiosis',
              yearTag: 'TUYẾN 3 · NĂM 1.200+',
              navTitle: 'Lịch Cộng Sinh',
              sheetTitle: 'LỊCH CỘNG SINH · 4 MÙA (12 THÁNG × 30 NGÀY)',
              sheetSub: 'Bấm chọn tên tháng bất kỳ để chuyển tờ lịch 30 ngày tương ứng',
              markDay1: false,
              requireUnlock: false,
              seasons: [
                {
                  name: 'MÙA NẢY MẦM (XUÂN)',
                  color: '#6ef3c5',
                  months: [
                    { m: 1, name: 'Tháng Chồi Non (T1)' },
                    { m: 2, name: 'Tháng Sương Mai (T2)' },
                    { m: 3, name: 'Tháng Hoa Chuông (T3)' }
                  ]
                },
                {
                  name: 'MÙA QUANG HỢP (HẠ)',
                  color: '#ffe29a',
                  months: [
                    { m: 4, name: 'Tháng Nắng Trong (T4)' },
                    { m: 5, name: 'Tháng Vòm Sao (T5)' },
                    { m: 6, name: 'Tháng Mật Hoa (T6)' }
                  ]
                },
                {
                  name: 'MÙA KẾT HẠT (THU)',
                  color: '#f4be7e',
                  months: [
                    { m: 7, name: 'Tháng Gió Pha Lê (T7)' },
                    { m: 8, name: 'Tháng Quả Lưu Ly (T8)' },
                    { m: 9, name: 'Tháng Hổ Phách (T9)' }
                  ]
                },
                {
                  name: 'MÙA TĨNH DƯỠNG (ĐÔNG)',
                  color: '#8ce4ff',
                  months: [
                    { m: 10, name: 'Tháng Mưa Ngọc (T10)' },
                    { m: 11, name: 'Tháng Tuyết Trắng (T11)' },
                    { m: 12, name: 'Tháng Rễ Sâu (T12)' }
                  ]
                }
              ],
              cards: [
                {
                  label: 'NHỊP ĐIỆU THIÊN NHIÊN',
                  title: '4 Mùa Sinh Thái (12 Tháng × 30 Ngày)',
                  paragraphs: [
                    'Tính Năm 01 từ thời điểm *Sóng Dung Hợp Sinh Quyển* lắng xuống và mầm *Cây Thế Giới* đầu tiên đâm chồi. Thay vì gọi tên tháng bằng những con số khô khan của người cổ đại, **Chủng Cộng Sinh (Homo Symbiosis)** chia một năm thành **4 Mùa Sinh Thái (12 Tháng × 30 ngày/tháng)** gắn liền với nhịp điệu của thiên nhiên.'
                  ]
                }
              ],
              dawnCard: {
                label: '✦ LỄ HỘI THƯỜNG NIÊN · NGÀY 26–30 THÁNG RỄ SÂU',
                title: 'Tuần Lễ Bình Minh & Đại Lễ Cộng Hưởng "Rạng Đông"',
                paragraphs: [
                  'Năm ngày cuối cùng của năm (**Từ Ngày 26 đến Ngày 30 Tháng Rễ Sâu**) là dịp lễ hội giao hòa thiêng liêng nhất khi vòng cộng hưởng *Giếng Trời* đạt độ cực quang rực rỡ nhất. Cư dân khắp Thánh Đô cùng thả hàng ngàn con thuyền hoa chở *Hạt Quang Hợp* trôi kín mặt *Hồ Gương Tinh Thể*, hòa nhạc chuông pha lê tại *Điện Cộng Hưởng* và cử hành **Đại Lễ Cộng Hưởng "Rạng Đông"** để điều hòa từ trường, xoa dịu *Hội chứng "Tiếng Vọng Cổ Đại"* trước khi bước sang **Ngày 01 Tháng Chồi Non** của năm mới.'
                ]
              }
            }
          ]
        }
      ]
    }
  ]
};