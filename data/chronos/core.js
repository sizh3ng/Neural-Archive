window.WORLDS = window.WORLDS || { ouroboros: {}, chronos: {} };

window.WORLDS.chronos.core = {
  id: 'core',
  theme: 'core',
  icon: '❖',
  navTitle: 'Quy Tắc Cốt Lõi',
  title: 'Hệ Thống Thần Kinh Thực Tế Ảo — Chronos',
  subtitle: 'Cẩm nang Thế giới × Hồ sơ Kỷ nguyên · Thế giới mở thuần túy',
  kaomoji: 'ദ്ദിˉ͈̀꒳ˉ͈́ )✧',
  bannerQuote:
    'Người chơi nằm trong Khoang Kết Nối Thần Kinh Toàn Phần đồng bộ 100% sóng não với siêu máy chủ lượng tử sinh học CHRONOS. Tự do chọn mốc ngày khởi đầu, sinh tồn và chuyển tiếp trực tiếp qua các kỷ nguyên lịch sử.',
  subTabs: [
    {
      id: 'rules',
      label: 'Quy tắc vận hành',
      blocks: [
        {
          type: 'cards',
          title: 'Ba Quy Tắc Vận Hành Cốt Lõi',
          hint: 'Nhấn vào từng thẻ để mở quy tắc chi tiết ↗',
          items: [
            {
              id: 'chro-rule-1',
              badge: '01 · CƠ CHẾ',
              title: 'Full-Dive VR',
              summary:
                'Kết nối toàn phần với máy chủ CHRONOS: không kho đồ ảo, không giảm đau; tử vong sẽ ngắt đồng bộ chứ không khóa tuyến.',
              kaomoji: '(˵˃ ᗜ ˂˵)',
              popup: {
                sections: [
                  {
                    bullets: [
                      'Trong thế giới thực, người chơi nằm trong **Khoang Kết Nối Thần Kinh Toàn Phần (Full-Dive Neural Pod)** đồng bộ hóa 100% sóng não và hệ thần kinh cảm giác với siêu máy chủ lượng tử sinh học **CHRONOS**. Toàn bộ thế giới vận hành với độ khắc nghiệt vật lý và sinh học 100% như đời thực.',
                      '**Không có kho đồ không gian ảo:** Mọi vũ khí, đạn dược, lương thực, nước uống hay vật phẩm đều có trọng lượng thực và phải được mang vác bằng ba lô, túi đeo hoặc giắt trên người.',
                      '**Không có cơ chế giảm đau hay kỹ năng gian lận:** Mất máu, đói khát, nhiễm trùng, kiệt sức hay chấn thương tinh thần sẽ bào mòn trực tiếp khả năng sinh tồn của nhân vật.',
                      '**Cơ chế Ngắt Đồng Bộ khi tử vong:** Mỗi nhân vật khởi tạo chỉ có 1 mạng duy nhất. Khi nhân vật tử vong, hệ thống ngắt đồng bộ sóng não đưa người chơi trở về **Sảnh Khoang Kết Nối Thực Tế Ảo** để tự do khởi tạo nhân vật mới ở bất kỳ tuyến thời gian nào **(các tuyến thời gian không bao giờ bị khóa)**.'
                    ]
                  }
                ]
              }
            },
            {
              id: 'chro-rule-2',
              badge: '02 · THỜI GIAN',
              title: 'Trục thời gian tuyến tính',
              summary:
                'Tuyến 1 và 2 cho tự chọn ngày đếm ngược và chuyển tiếp trực tiếp sang kỷ nguyên sau khi chạm 00:00:00; Tuyến 3 mở rộng vô hạn.',
              kaomoji: '(੭˃ᴗ˂)੭',
              popup: {
                sections: [
                  {
                    bullets: [
                      'Ba tuyến thời gian trong **CHRONOS** là ba kỷ nguyên lịch sử nối tiếp nhau theo dòng chảy nhân quả tuyến tính.',
                      'Tại **Tuyến 1** và **Tuyến 2**, người chơi được tự do lựa chọn **số ngày đếm ngược** trước biến cố lớn nhất của thời đại đó. Khi đồng hồ đếm ngược chạm mốc `00:00:00`, thế giới không kết thúc mà sẽ **chuyển tiếp trực tiếp sang giai đoạn lịch sử tiếp theo** dựa trên kết quả hành động của người chơi.',
                      'Tại **Tuyến 3**, hệ thống không áp dụng đồng hồ đếm ngược sinh tử; thời gian mở rộng vô hạn để người chơi tự do trải nghiệm nền văn minh hậu tận thế.'
                    ]
                  }
                ]
              }
            },
            {
              id: 'chro-rule-3',
              badge: '03 · KHÔNG GIAN',
              title: 'Lưu Vực Địa Lý Đồng Tâm',
              summary:
                'Kết xuất ở mật độ phân tử tối đa trên cùng một lưu vực bán kính 25km, biến đổi diện mạo qua 1.200 năm lịch sử.',
              kaomoji: '( • ̀ω•́ )✧',
              popup: {
                sections: [
                  {
                    paragraphs: [
                      'Cả ba tuyến thời gian đều diễn ra trên cùng một vùng lòng chảo địa lý bán kính **25km** được máy chủ kết xuất ở mật độ phân tử tối đa, biến đổi diện mạo qua **1.200 năm lịch sử**, phân tầng rõ rệt theo cả chiều cao lẫn khoảng cách từ tâm ra ngoại ô:'
                    ],
                    bullets: [
                      '**Trục Trung Tâm `(0,0)`:** Công trình lõi thẳng đứng (*Tháp Aeterna* cao 1.200m, sau gãy còn 600m rồi hóa thành *Cây Thế Giới*) **đâm xuyên từ tầng hầm sâu 300m dưới lòng đất lên quá đỉnh vòm trời**, xuyên thẳng qua chính giữa tầng trên và tầng đáy.',
                      '**Tầng Thượng & Tầng Đáy:** Các trụ chống khổng lồ cao 800 mét nâng đỡ thành phố trên không (*Thượng Đô Eden* / *Tân Eden*) vây quanh thân tháp; còn nằm ngay dưới gầm chân đế của nó trong bán kính 0–8km là vùng tầng đáy khuất bóng mặt trời (*The Roots*, sau sụp thành *Hố Sâu* rồi mở toang thành *Thung Lũng Pha Lê*).',
                      '**Vành Đai Ngoại Ô Phía Đông:** Tỏa ra xa khỏi khu đô thị lõi khoảng 15–20km về hướng Đông là đại ngàn rừng sinh thái và miệng hố sụt sâu 120m (*Hố Sụt Lượng Tử* / *Thánh Địa Đêm Trường* / *Giếng Trời*).'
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
      id: 'basin',
      label: 'Sơ lược biến đổi lưu vực',
      blocks: [
        {
          type: 'evolution',
          title: 'Bốn Tọa Độ Trọng Yếu Qua 1.200 Năm Lịch Sử',
          hint: 'Xoay kim đồng hồ để xem các biến đổi của bản đồ qua từng kỷ nguyên',
          items: [
            {
              coord: 'Trục Trung Tâm',
              position: 'Tọa độ (0,0)',
              stages: [
                { era: 't1', label: '☽ Tuyến 1 · Biopunk', text: 'Tháp Aeterna (1.200m), Tartarus và Bunker Số 0' },
                { era: 't2', label: '✦ Tuyến 2 · Apocalypse', text: 'Tàn tích Tháp Aeterna (600m), Tháp Thanh Tẩy và Bunker Số 0' },
                { era: 't3', label: '☼ Tuyến 3 · Solarpunk', text: 'Thánh Đô "Cây Thế Giới" (650m) và Thánh Địa Trái Tim' }
              ]
            },
            {
              coord: 'Tầng Thượng',
              position: 'Độ cao 800 mét',
              stages: [
                { era: 't1', label: '☽ Tuyến 1 · Biopunk', text: 'Thượng Đô Eden (mái vòm lọc khí và trần hologram)' },
                { era: 't2', label: '✦ Tuyến 2 · Apocalypse', text: 'Pháo đài Tân Eden (nửa mái vòm còn sót lại)' },
                { era: 't3', label: '☼ Tuyến 3 · Solarpunk', text: 'Phế Tích Vòm Trời "Eden" (khu khảo cổ Nhánh Ký Ức)' }
              ]
            },
            {
              coord: 'Tầng Đáy & Phía Nam',
              position: 'Bán kính 0–8km · Sâu 40–100m',
              stages: [
                { era: 't1', label: '☽ Tuyến 1 · Biopunk', text: 'Xứ Nod / Khu Rễ (The Roots), Cống ngầm Rừng Nấm' },
                { era: 't2', label: '✦ Tuyến 2 · Apocalypse', text: 'Chợ Đen "Hố Sâu" (Ga Đèn Đỏ, Dây Cót Đen, Nhà Kính)' },
                { era: 't3', label: '☼ Tuyến 3 · Solarpunk', text: 'Thung Lũng Pha Lê "Cội Nguồn", Hồ Gương Tinh Thể' }
              ]
            },
            {
              coord: 'Vành Đai Ngoại Ô Phía Đông',
              position: 'Cách tâm 15–20km',
              stages: [
                { era: 't1', label: '☽ Tuyến 1 · Biopunk', text: 'Rừng Vành Đai Xanh, Thị trấn Đá Đen, Hố Sụt Lượng Tử' },
                { era: 't2', label: '✦ Tuyến 2 · Apocalypse', text: 'Vùng Đất Chết, Rừng Huyết Thực, Thánh Địa Đêm Trường' },
                { era: 't3', label: '☼ Tuyến 3 · Solarpunk', text: 'Rừng Cộng Sinh, Làng Sương Mai, Vòng Cộng Hưởng Giếng Trời' }
              ]
            }
          ]
        }
      ]
    }
  ]
};