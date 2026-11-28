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
      id: 'core-all',
      label: 'Quy tắc & Tọa độ',
      blocks: [
        {
          type: 'cards',
          title: 'Ba Quy Tắc Vận Hành Cốt Lõi',
          hint: 'Full-Dive VR thuần túy & Không khóa tuyến',
          items: [
            {
              id: 'chro-rule-1',
              badge: '01 · FULL-DIVE VR',
              title: '1 Mạng Duy Nhất & Ngắt Đồng Bộ',
              summary: 'Đồng bộ 100% sóng não và cảm giác với siêu máy chủ lượng tử sinh học CHRONOS.',
              bullets: [
                '**Không kho đồ ảo & Không giảm đau:** Mọi vật phẩm đều có trọng lượng thực; mất máu, đói khát, nhiễm trùng, kiệt sức hay sang chấn bào mòn trực tiếp khả năng sinh tồn.',
                '**Cơ chế Ngắt Đồng Bộ khi tử vong:** Mỗi nhân vật chỉ có 1 mạng duy nhất. Khi tử vong, hệ thống ngắt đồng bộ sóng não đưa bạn về **Sảnh Khoang Kết Nối Thực Tế Ảo** để tự do tạo nhân vật mới ở bất kỳ tuyến nào **(không bao giờ bị khóa tuyến)**.'
              ]
            },
            {
              id: 'chro-rule-2',
              badge: '02 · TUYẾN TÍNH',
              title: 'Trục 1.200 Năm & Tùy Chọn Mốc Ngày',
              summary: 'Ba kỷ nguyên nối tiếp nhau theo dòng chảy nhân quả tuyến tính.',
              bullets: [
                '**Tuyến 1 & Tuyến 2:** Tự do chọn **số ngày đếm ngược** trước biến cố lớn nhất. Khi chạm mốc `00:00:00`, thế giới không kết thúc mà **chuyển tiếp trực tiếp sang giai đoạn lịch sử tiếp theo** tùy theo kết quả hành động của bạn.',
                '**Tuyến 3:** Không áp dụng đồng hồ đếm ngược sinh tử; thời gian mở rộng vô hạn để tự do trải nghiệm.'
              ]
            },
            {
              id: 'chro-rule-3',
              badge: '03 · KHÔNG GIAN',
              title: 'Lưu Vực Địa Lý Đồng Tâm (25km)',
              summary: 'Kết xuất ở mật độ phân tử tối đa, biến đổi diện mạo qua 1.200 năm.',
              bullets: [
                'Cả ba tuyến thời gian diễn ra trên cùng một lưu vực địa lý bán kính **25km**.',
                'Xoay quanh **4 tọa độ trọng yếu:** Trục Trung Tâm `(0,0)`, Tầng Thượng (`800m`), Tầng Đáy & Phía Nam (`0–8km`), và Vành Đai Ngoại Ô Phía Đông (`15–20km`).'
              ]
            }
          ]
        },
        {
          type: 'table',
          title: 'Bốn Tọa Độ Trọng Yếu Qua 1.200 Năm Lịch Sử',
          hint: 'Cùng một lưu vực 25km biến đổi qua ba kỷ nguyên',
          headers: ['Tọa độ', 'Vị trí / Độ cao', 'Tuyến 1 (Biopunk)', 'Tuyến 2 (Apocalypse)', 'Tuyến 3 (Solarpunk)'],
          rows: [
            [
              '**Trục Trung Tâm**',
              'Tọa độ (0,0)',
              'Tháp Aeterna (1.200m) · Tartarus & Bunker Số 0',
              'Tàn tích Tháp Aeterna (600m) · Tháp Thanh Tẩy & Bunker Số 0',
              'Thánh Đô "Cây Thế Giới" (650m) & Thánh Địa Trái Tim'
            ],
            [
              '**Tầng Thượng**',
              'Độ cao 800 mét',
              'Thượng Đô Eden (mái vòm lọc khí & trần hologram)',
              'Pháo đài Tân Eden (nửa mái vòm còn sót lại)',
              'Phế Tích Vòm Trời "Eden" (khu khảo cổ Nhánh Ký Ức)'
            ],
            [
              '**Tầng Đáy & Phía Nam**',
              'Bán kính 0–8km · Sâu 40–100m',
              'Xứ Nod / Khu Rễ (The Roots) & Cống ngầm Rừng Nấm',
              'Chợ Đen "Hố Sâu" (Ga Đèn Đỏ, Dây Cót Đen, Nhà Kính)',
              'Thung Lũng Pha Lê "Cội Nguồn" & Hồ Gương Tinh Thể'
            ],
            [
              '**Ngoại Ô Phía Đông**',
              'Cách tâm 15–20km',
              'Rừng Vành Đai Xanh, Thị trấn Đá Đen & Hố Sụt Lượng Tử',
              'Vùng Đất Chết, Rừng Huyết Thực & Thánh Địa Đêm Trường',
              'Rừng Cộng Sinh, Làng Sương Mai & Vòng Cộng Hưởng Giếng Trời'
            ]
          ]
        }
      ]
    }
  ]
};