window.WORLDS = window.WORLDS || { ouroboros: {}, chronos: {} };

window.WORLDS.chronos.core = {
  id: 'core',
  theme: 'core',
  icon: '❖',
  navTitle: 'I. Quy Tắc Cốt Lõi',
  title: 'Hệ Thống Thần Kinh Thực Tế Ảo "CHRONOS"',
  subtitle: 'Cẩm nang Thế giới & Hồ sơ Kỷ nguyên · Thế giới mở VR thuần túy',
  kaomoji: 'ദ്ദിˉ͈̀꒳ˉ͈́ )✧',
  metaChips: [
    { label: 'Kết nối', value: 'Full-Dive Neural Pod' },
    { label: 'Luồng lịch sử', value: 'Tuyến tính 1.200 năm · Không khóa tuyến' },
    { label: 'Phạm vi', value: 'Lưu vực đồng tâm bán kính 25km' }
  ],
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
              badge: '01 · FULL-DIVE VR',
              title: '1 Mạng Duy Nhất & Ngắt Đồng Bộ',
              summary:
                'Kết nối toàn phần với máy chủ CHRONOS: không kho đồ ảo, không giảm đau; tử vong sẽ ngắt đồng bộ chứ không khóa tuyến.',
              kaomoji: '(｡･ω･)ﾉﾞ',
              popup: {
                subtitle: 'Thực Tế Ảo Toàn Phần (Full-Dive Neural VR)',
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
              badge: '02 · TUYẾN TÍNH',
              title: 'Trục 1.200 Năm & Tùy Chọn Mốc Ngày',
              summary:
                'Tuyến 1 & 2 cho tự chọn ngày đếm ngược và chuyển tiếp trực tiếp sang kỷ nguyên sau khi chạm 00:00:00; Tuyến 3 mở rộng vô hạn.',
              kaomoji: '❖',
              popup: {
                subtitle: 'Dòng chảy nhân quả tuyến tính qua ba kỷ nguyên',
                sections: [
                  {
                    bullets: [
                      'Ba tuyến thời gian trong **CHRONOS** là ba kỷ nguyên lịch sử nối tiếp nhau theo dòng chảy nhân quả tuyến tính (thời gian trong thế giới trôi qua theo từng phút thực tế với mỗi lượt hành động).',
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
              title: 'Lưu Vực Địa Lý Đồng Tâm (25km)',
              summary:
                'Kết xuất ở mật độ phân tử tối đa trên cùng một lưu vực 25km, biến đổi diện mạo qua 1.200 năm lịch sử.',
              kaomoji: '✧',
              popup: {
                subtitle: 'Bốn tọa độ trọng yếu xuyên suốt 1.200 năm',
                sections: [
                  {
                    paragraphs: [
                      'Cả ba tuyến thời gian đều diễn ra trên cùng một lưu vực địa lý bán kính **25km** được máy chủ kết xuất ở mật độ phân tử tối đa, biến đổi diện mạo qua **1.200 năm lịch sử** xoay quanh **4 tọa độ trọng yếu**:'
                    ],
                    bullets: [
                      '**Trục Trung Tâm `(0,0)`**',
                      '**Tầng Thượng (Độ cao 800 mét)**',
                      '**Tầng Đáy & Phía Nam (Bán kính 0–8km)**',
                      '**Vành Đai Ngoại Ô Phía Đông (Cách trung tâm 15–20km)**'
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
      label: 'Lưu vực 25km',
      blocks: [
        {
          type: 'evolution',
          title: 'Bốn Tọa Độ Trọng Yếu Qua 1.200 Năm Lịch Sử',
          hint: 'Cùng một lưu vực 25km biến đổi qua ba kỷ nguyên',
          items: [
            {
              coord: 'Trục Trung Tâm',
              position: 'Tọa độ (0,0)',
              stages: [
                { era: 't1', label: '☽ Tuyến 1 · Biopunk', text: 'Tháp Aeterna (1.200m) · Tartarus & Bunker Số 0' },
                { era: 't2', label: '✦ Tuyến 2 · Apocalypse', text: 'Tàn tích Tháp Aeterna (600m) · Tháp Thanh Tẩy & Bunker Số 0' },
                { era: 't3', label: '☼ Tuyến 3 · Solarpunk', text: 'Thánh Đô "Cây Thế Giới" (650m) & Thánh Địa Trái Tim' }
              ]
            },
            {
              coord: 'Tầng Thượng',
              position: 'Độ cao 800 mét',
              stages: [
                { era: 't1', label: '☽ Tuyến 1 · Biopunk', text: 'Thượng Đô Eden (mái vòm lọc khí & trần hologram)' },
                { era: 't2', label: '✦ Tuyến 2 · Apocalypse', text: 'Pháo đài Tân Eden (nửa mái vòm còn sót lại)' },
                { era: 't3', label: '☼ Tuyến 3 · Solarpunk', text: 'Phế Tích Vòm Trời "Eden" (khu khảo cổ Nhánh Ký Ức)' }
              ]
            },
            {
              coord: 'Tầng Đáy & Phía Nam',
              position: 'Bán kính 0–8km · Sâu 40–100m',
              stages: [
                { era: 't1', label: '☽ Tuyến 1 · Biopunk', text: 'Xứ Nod / Khu Rễ (The Roots) & Cống ngầm Rừng Nấm' },
                { era: 't2', label: '✦ Tuyến 2 · Apocalypse', text: 'Chợ Đen "Hố Sâu" (Ga Đèn Đỏ, Dây Cót Đen, Nhà Kính)' },
                { era: 't3', label: '☼ Tuyến 3 · Solarpunk', text: 'Thung Lũng Pha Lê "Cội Nguồn" & Hồ Gương Tinh Thể' }
              ]
            },
            {
              coord: 'Vành Đai Ngoại Ô Phía Đông',
              position: 'Cách tâm 15–20km',
              stages: [
                { era: 't1', label: '☽ Tuyến 1 · Biopunk', text: 'Rừng Vành Đai Xanh, Thị trấn Đá Đen & Hố Sụt Lượng Tử' },
                { era: 't2', label: '✦ Tuyến 2 · Apocalypse', text: 'Vùng Đất Chết, Rừng Huyết Thực & Thánh Địa Đêm Trường' },
                { era: 't3', label: '☼ Tuyến 3 · Solarpunk', text: 'Rừng Cộng Sinh, Làng Sương Mai & Vòng Cộng Hưởng Giếng Trời' }
              ]
            }
          ]
        }
      ]
    }
  ]
};