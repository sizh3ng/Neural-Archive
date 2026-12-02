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
      id: 'almanac',
      label: 'Niên đại ba kỷ nguyên',
      blocks: [
        {
          type: 'calendar-almanac',
          title: 'Tra Cứu Tờ Lịch Ba Kỷ Nguyên',
          hint: 'Chọn từng kỷ nguyên để xem cấu trúc lịch & các mốc thời gian cốt lõi',
          eras: [
            {
              id: 'cal-ouro-1',
              kind: 'aeterna',
              yearTag: 'TUYẾN 1 · NĂM 2147',
              navTitle: 'Lịch Aeterna',
              sheetTitle: 'BIO-LINK SYNC // LỊCH AETERNA 2147',
              sheetSub: 'Dương lịch 12 tháng tiêu chuẩn',
              highlightWindow: true,
              startLegend: '01/11/2147 · Khởi đầu 30 ngày',
              cards: [
                {
                  label: 'ĐỒNG BỘ SINH HỌC',
                  title: 'Dương Lịch 12 Tháng Trên Bio-Link',
                  paragraphs: [
                    'Sử dụng dương lịch 12 tháng tiêu chuẩn (`Ngày/Tháng/Năm`), đồng bộ hóa tự động trên vòng tay sinh học *Bio-Link* của toàn bộ công dân.'
                  ]
                },
                {
                  label: 'MỐC 30 NGÀY CUỐI CÙNG',
                  title: 'Từ Ngày 01/11/2147 ➔ Ngày 01/12/2147 (Ngày Số 0)',
                  paragraphs: [
                    'Biến cố **Ngày Số 0** ấn định bùng phát vào thời điểm chuyển giao đầu mùa đông (**Ngày 01/12/2147 Lịch Aeterna**).',
                    'Khoảng thời gian 30 ngày trước thảm họa bắt đầu từ **Ngày 01/11/2147** — thời điểm tiết trời cuối thu lạnh giá khiến sương mù công nghiệp và mưa axit dưới tầng đáy *The Roots* trở nên ngột ngạt hơn bao giờ hết, đối lập hoàn toàn với bầu trời giả lập 24°C vĩnh cửu trên *Thượng Đô Eden*.'
                  ]
                }
              ]
            },
            {
              id: 'cal-ouro-2',
              kind: 'apocalypse',
              yearTag: 'TUYẾN 2 · NĂM THỨ 10',
              navTitle: 'Niên Lịch Thiên Khải',
              sheetTitle: 'NIÊN LỊCH THIÊN KHẢI · NĂM THỨ 10',
              sheetSub: 'Đếm từ Ngày Số 0 · Hai chu kỳ khí quyển',
              markMonth11: true,
              cards: [
                {
                  label: 'MỐC KÍCH HOẠT THÁP THANH TẨY',
                  title: 'Từ Ngày 01/11 ➔ Ngày 01/12, Năm Thứ 10 Thiên Khải',
                  paragraphs: [
                    'Sau khi thế giới cũ sụp đổ vào Ngày Số 0, giới thống trị trên *Pháo đài Tân Eden* thiết lập **Niên Lịch Thiên Khải** tính Năm Thứ 1 kể từ thời điểm đại dịch bùng phát.',
                    'Sự kiện kích hoạt **Tháp Thanh Tẩy** trên đỉnh tháp gãy 600 mét được ấn định vào **Ngày 01/12, Năm Thứ 10 Thiên Khải** (tròn đúng một thập kỷ kể từ Ngày Số 0), với mốc 30 ngày cuối cùng bắt đầu từ **Ngày 01/11, Năm Thứ 10 Thiên Khải**.'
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
              id: 'cal-ouro-3',
              kind: 'symbiosis',
              yearTag: 'TUYẾN 3 · NĂM 1.200',
              navTitle: 'Lịch Cộng Sinh',
              sheetTitle: 'LỊCH CỘNG SINH · 4 MÙA (12 THÁNG × 30 NGÀY)',
              sheetSub: 'Tính Năm 01 từ lúc mầm Cây Thế Giới đâm chồi',
              markDay1: true,
              requireUnlock: true,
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
                  title: 'Cách Tính Năm & Tuần Lễ Bình Minh (26–30 Tháng Rễ Sâu)',
                  paragraphs: [
                    'Tính Năm 01 từ thời điểm *Sóng Dung Hợp Sinh Quyển* lắng xuống và mầm *Cây Thế Giới* đầu tiên đâm chồi. Thay vì gọi tên tháng bằng con số khô khan, **Chủng Cộng Sinh (Homo Symbiosis)** chia một năm thành **4 Mùa Sinh Thái (12 Tháng × 30 ngày/tháng)**.',
                    '**Tuần Lễ Bình Minh (5 ngày cuối cùng của năm — Từ Ngày 26 đến Ngày 30 Tháng Rễ Sâu):** Dịp lễ hội giao hòa thiêng liêng nhất trong năm khi vòng *Giếng Trời* đạt độ cộng hưởng cực quang rực rỡ nhất; cư dân khắp Thánh Đô cùng thả hàng ngàn con thuyền hoa chở *Hạt Quang Hợp* trôi kín mặt *Hồ Gương Tinh Thể* và tổ chức những buổi hòa nhạc chuông pha lê tại *Điện Cộng Hưởng*.'
                  ]
                }
              ],
              dawnCard: {
                label: '★ ĐẠI KẾT CỤC · TUYẾN: HẬU OUROBOROS',
                title: 'Mốc Chuyển Giao Sang "Kỷ Nguyên Bình Minh"',
                paragraphs: [
                  'Trong cấu trúc 30 ngày của Tuyến 3 (bắt đầu từ **Ngày 01 Tháng Rễ Sâu, Năm 1.200 Lịch Cộng Sinh**), khoảnh khắc vòng lặp nhân quả được hóa giải ở Đại Kết Cục để đón những sinh mệnh tái sinh bước ra dưới ánh nắng thực tại sẽ rơi đúng vào bình minh đầu xuân của năm mới — mở ra **Ngày 01 Tháng Chồi Non, Năm 01 Kỷ Nguyên Bình Minh** (trạng thái hệ thống chính thức chuyển sang **Tuyến: Hậu Ouroboros**).'
                ]
              }
            }
          ]
        }
      ]
    }
  ]
};