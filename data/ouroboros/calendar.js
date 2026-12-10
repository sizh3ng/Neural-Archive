window.WORLDS = window.WORLDS || { ouroboros: {}, chronos: {} };

window.WORLDS.ouroboros.calendar = {
  id: 'calendar',
  theme: 'calendar',
  icon: '◷',
  navTitle: 'Hệ thống niên đại',
  title: 'Hệ Thống Lịch Pháp × Niên Đại Lịch Sử',
  subtitle: 'Ba kỷ nguyên có các hệ thống lịch pháp riêng biệt.',
  subTabs: [
    {
      id: 'aeterna',
      label: 'Lịch Aeterna',
      blocks: [
        {
          type: 'calendar-almanac',
          title: 'Tuyến 1 · Lịch Aeterna',
          hint: 'Kéo đĩa tròn hoặc chạm vào số mốc để xem từng cột mốc thời gian',
          eras: [
            {
              id: 'cal-ouro-1',
              navTitle: 'Lịch Aeterna',
              sheetTitle: 'LỊCH AETERNA NĂM 2147',
              initialIndex: 0,
              footerNote:
                'Sử dụng dương lịch 12 tháng tiêu chuẩn (`Ngày/Tháng/Năm`), đồng bộ hóa tự động trên vòng tay sinh học *Bio-Link* của toàn bộ công dân.',
              milestones: [
                {
                  code: '01',
                  shortTag: 'Năm 2147',
                  dateLabel: 'TIỀN BIẾN CỐ',
                  tone: 'cyan',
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
                  title: 'Đếm Ngược Trước Thảm Họa',
                  paragraphs: [
                    'Khoảng thời gian 30 ngày trước thảm họa bắt đầu từ **Ngày 01/11/2147** — thời điểm tiết trời cuối thu lạnh giá khiến sương mù công nghiệp và mưa axit dưới tầng đáy *The Roots* trở nên ngột ngạt hơn bao giờ hết, đối lập hoàn toàn với bầu trời giả lập 24°C vĩnh cửu trên *Thượng Đô Eden*.'
                  ]
                },
                {
                  code: '03',
                  shortTag: '01/12/2147',
                  dateLabel: '01/12/2147',
                  tone: 'danger',
                  title: 'Đại Dịch Bùng Phát Toàn Cầu',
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
          title: 'Tuyến 2 · Niên Lịch Thiên Khải',
          hint: 'Kéo đĩa tròn hoặc chạm vào số mốc để tra cứu chu kỳ khí quyển',
          eras: [
            {
              id: 'cal-ouro-2',
              navTitle: 'Niên Lịch Thiên Khải',
              sheetTitle: 'NIÊN LỊCH THIÊN KHẢI · NĂM THỨ 10 TẬN THẾ (TƯƠNG ỨNG 2157)',
              initialIndex: 0,
              footerNote:
                'Những năm đầu sau Ngày Số 0 nhân loại vẫn sống theo đồng hồ cũ; chỉ khi ổn định pháo đài, Thượng Viện "Thiên Khải" mới ban hành **Niên Lịch Thiên Khải** truy nguyên cộng dồn từ mốc `01/12/2147`. Một năm có 12 tháng, chia theo hai chu kỳ khí quyển: **Mùa Bão Đỏ** và **Mùa Tro Lạnh**.',
              milestones: [
                {
                  code: '01',
                  shortTag: 'Mùa Bão Đỏ',
                  dateLabel: 'THÁNG 3 – THÁNG 9',
                  tone: 'danger',
                  title: 'Chu Kỳ Khí Quyển I',
                  paragraphs: [
                    'Chu kỳ các *Mẫu Thể* sinh sản mạnh nhất. Những trận *Mưa Bào Tử Đỏ* trút xuống dày đặc và thảm thực vật ăn thịt tại *Rừng Huyết Thực* phát triển hung hãn.'
                  ]
                },
                {
                  code: '02',
                  shortTag: 'Mùa Tro Lạnh',
                  dateLabel: 'THÁNG 10 – THÁNG 2',
                  tone: 'frost',
                  title: 'Chu Kỳ Khí Quyển II',
                  paragraphs: [
                    'Chu kỳ mùa đông băng giá khi mây tro bụi che kín mặt trời và đêm **Cực Quang Đỏ** kéo dài tới 16 giờ mỗi ngày, làm nhiệt độ tụt sâu và khiến các bầy xác sống cùng *Nguyên Thể* hoạt động mạnh gấp đôi.'
                  ]
                },
                {
                  code: '03',
                  shortTag: '01/11/10',
                  dateLabel: '01/11 · NĂM THỨ 10',
                  tone: 'amber',
                  title: 'Đếm Ngược Trước Khi Kích Hoạt Tháp Thanh Tẩy',
                  paragraphs: [
                    'Thời điểm khởi đầu chu kỳ **30 ngày cuối cùng** giữa tiết trời băng giá của *Mùa Tro Lạnh* trước khi *Tháp Thanh Tẩy* được kích hoạt.'
                  ]
                },
                {
                  code: '04',
                  shortTag: '01/12/10',
                  dateLabel: '01/12 · NĂM THỨ 10',
                  tone: 'danger',
                  title: 'Kích Hoạt Tháp Thanh Tẩy',
                  paragraphs: [
                    'Sự kiện kích hoạt **Tháp Thanh Tẩy** trên đỉnh tháp gãy được ấn định vào **Ngày 01/12, Năm Thứ 10 Thiên Khải** (tròn đúng một thập kỷ kể từ Ngày Số 0).'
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
          title: 'Tuyến 3 · Lịch Cộng Sinh',
          hint: 'Kéo đĩa tròn hoặc chạm vào số mốc để xem các Mùa Sinh Thái và sự kiện',
          eras: [
            {
              id: 'cal-ouro-3',
              navTitle: 'Lịch Cộng Sinh',
              sheetTitle: 'LỊCH CỘNG SINH NĂM 1.200+',
              initialIndex: 0,
              requireUnlock: true,
              footerNote:
                'Khi nền văn minh ổn định quanh *Thánh Đô "Cây Thế Giới"*, học giả **Nhánh Ký Ức** đã đo địa tầng hóa thạch và chu kỳ quang năng để truy nguyên mốc Năm 01 về đúng ngày *Sóng Dung Hợp Sinh Quyển* quét qua (Năm 1.200 Lịch Cộng Sinh = 1.200 năm sau Tuyến 2, 1.210 năm sau Tuyến 1). Một năm chia thành **4 Mùa Sinh Thái (mỗi mùa có 3 tháng)**.',
              milestones: [
                {
                  code: '01',
                  shortTag: 'Xuân',
                  dateLabel: 'MÙA NẢY MẦM (XUÂN)',
                  tone: 'mint',
                  title: 'Mùa Nảy Mầm — Mùa Sinh Thái I',
                  paragraphs: [
                    'Ba tháng mở đầu chu kỳ một năm trong hệ thống lịch của Chủng Cộng Sinh. Bao gồm: Tháng Chồi Non (Tháng 1), Tháng Sương Mai (Tháng 2), Tháng Hoa Chuông (Tháng 3).'
                  ]
                },
                {
                  code: '02',
                  shortTag: 'Hạ',
                  dateLabel: 'MÙA QUANG HỢP (HẠ)',
                  tone: 'amber',
                  title: 'Mùa Quang Hợp — Mùa Sinh Thái II',
                  paragraphs: [
                    'Chu kỳ mùa hạ trong nhịp 4 mùa sinh thái gắn liền với sự sinh trưởng tự nhiên của nền văn minh Cộng Sinh. Bao gồm: Tháng Nắng Trong (Tháng 4), Tháng Vòm Sao (Tháng 5), Tháng Mật Hoa (Tháng 6).'
                  ]
                },
                {
                  code: '03',
                  shortTag: 'Thu',
                  dateLabel: 'MÙA KẾT HẠT (THU)',
                  tone: 'coral',
                  title: 'Mùa Kết Hạt — Mùa Sinh Thái III',
                  paragraphs: [
                    'Chu kỳ mùa thu trước khi toàn bộ Thánh Đô bước vào mùa tĩnh dưỡng cuối năm. Bao gồm: Tháng Gió Pha Lê (Tháng 7), Tháng Quả Lưu Ly (Tháng 8), Tháng Hổ Phách (Tháng 9).'
                  ]
                },
                {
                  code: '04',
                  shortTag: 'Đông',
                  dateLabel: 'MÙA TĨNH DƯỠNG (ĐÔNG)',
                  tone: 'cyan',
                  title: 'Mùa Tĩnh Dưỡng — Mùa Sinh Thái IV',
                  paragraphs: [
                    'Cấu trúc 30 ngày đếm ngược của Tuyến 3 bắt đầu từ **Ngày 01 Tháng Rễ Sâu, Năm 1.200 Lịch Cộng Sinh** — tháng cuối cùng của *Mùa Tĩnh Dưỡng*. Bao gồm: Tháng Mưa Ngọc (Tháng 10), Tháng Tuyết Trắng (Tháng 11), Tháng Rễ Sâu (Tháng 12).'
                  ]
                },
                {
                  code: '05',
                  shortTag: '26–30/12',
                  dateLabel: '26–30 THÁNG RỄ SÂU',
                  tone: 'aurora',
                  title: 'Lễ hội thường niên: Tuần Lễ Bình Minh',
                  paragraphs: [
                    '**Năm ngày cuối cùng của năm (**Từ Ngày 26 đến Ngày 30 Tháng Rễ Sâu**) là dịp lễ hội giao hòa thiêng liêng nhất khi vòng *Giếng Trời* đạt độ cộng hưởng cực quang rực rỡ nhất; cư dân khắp Thánh Đô cùng thả hàng ngàn con thuyền hoa chở *Hạt Quang Hợp* trôi kín mặt *Hồ Gương Tinh Thể* và tổ chức những buổi hòa nhạc chuông pha lê tại *Điện Cộng Hưởng*.'
                  ]
                },
                {
                  code: '06',
                  shortTag: 'Bình Minh',
                  lockedTag: 'Niêm phong',
                  dateLabel: 'HẬU OUROBOROS',
                  tone: 'dawn',
                  requireUnlock: true,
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