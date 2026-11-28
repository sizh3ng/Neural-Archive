window.WORLDS = window.WORLDS || { ouroboros: {}, chronos: {} };

window.WORLDS.ouroboros.core = {
  id: 'core',
  theme: 'core',
  icon: '❖',
  navTitle: 'I. Quy Tắc Cốt Lõi',
  title: 'Hệ Thống Thần Kinh Thực Tế Ảo — Ouroboros',
  subtitle: 'Cẩm nang Thế giới & Hồ sơ Kỷ nguyên · Quy tắc vận hành cốt lõi',
  kaomoji: '( •̀ ω •́ )✧',
  metaChips: [
    { label: 'Thể thức', value: '1-Life Permadeath' },
    { label: 'Giới hạn', value: 'Đồng hồ sinh tử 30 ngày' },
    { label: 'Phạm vi', value: 'Lưu vực đồng tâm bán kính 25km' }
  ],
  bannerQuote:
    'Thế giới mô phỏng vận hành với độ khắc nghiệt vật lý và sinh học 100% như đời thực. Đếm ngược 30 ngày trước thảm họa — thất bại hoặc tử vong sẽ khiến tuyến thời gian sụp đổ và bị khóa vĩnh viễn.',
  subTabs: [
    {
      id: 'core-all',
      label: 'Quy tắc & Tọa độ',
      blocks: [
        {
          type: 'cards',
          title: 'Ba Quy Tắc Vận Hành Cốt Lõi',
          hint: 'Khắc nghiệt 100% như đời thực',
          items: [
            {
              id: 'ouro-rule-1',
              badge: '01 · SINH TỒN',
              title: '1 Mạng Duy Nhất (1-Life Permadeath)',
              summary: 'Vận hành với độ khắc nghiệt vật lý và sinh học 100% như đời thực.',
              bullets: [
                '**Không có kho đồ không gian ảo:** Mọi vũ khí, đạn dược, lương thực, nước uống hay vật phẩm đều có trọng lượng thực và phải mang vác bằng ba lô, túi đeo hoặc giắt trên người.',
                '**Không giảm đau hay kỹ năng gian lận:** Mất máu, đói khát, nhiễm trùng, kiệt sức hay chấn thương tinh thần sẽ bào mòn trực tiếp khả năng sinh tồn.'
              ]
            },
            {
              id: 'ouro-rule-2',
              badge: '02 · THỜI GIAN',
              title: 'Đồng Hồ Sinh Tử 30 Ngày & Khóa Tuyến',
              summary: 'Thời gian trôi qua theo từng phút thực tế với mỗi lượt hành động.',
              bullets: [
                'Dù bắt đầu ở kỷ nguyên nào, nhân vật luôn được đưa vào đúng **30 ngày** trước khi biến cố lớn nhất của thời đại đó nổ ra.',
                'Nếu tử vong giữa chừng hoặc để đồng hồ chạm mốc `00:00:00` mà chưa giải quyết biến cố cốt lõi, tuyến đó sẽ sụp đổ, chuyển **màu xám xịt và bị khóa vĩnh viễn** — người chơi chỉ có thể tạo nhân vật mới ở các tuyến còn mở.'
              ]
            },
            {
              id: 'ouro-rule-3',
              badge: '03 · KHÔNG GIAN',
              title: 'Lưu Vực Địa Lý Đồng Tâm (25km)',
              summary: 'Cùng một bản đồ lưu vực nhưng biến đổi diện mạo qua từng thời kỳ lịch sử.',
              bullets: [
                'Cả ba tuyến thời gian đều diễn ra trên cùng một lưu vực địa lý bán kính **25km**.',
                'Xoay quanh **4 tọa độ trọng yếu:** Trục Trung Tâm `(0,0)`, Tầng Thượng (`800m`), Tầng Đáy & Phía Nam (`0–8km`), và Vành Đai Ngoại Ô Phía Đông (`15–20km`).'
              ]
            }
          ]
        },
        {
          type: 'table',
          title: 'Bốn Tọa Độ Trọng Yếu Qua Ba Kỷ Nguyên',
          hint: 'Cùng một lưu vực 25km biến đổi qua thời gian',
          headers: ['Tọa độ', 'Vị trí / Độ cao', 'Tuyến 1 (Biopunk)', 'Tuyến 2 (Apocalypse)', 'Tuyến 3 (Solarpunk)'],
          rows: [
            [
              '**Trục Trung Tâm**',
              'Tọa độ (0,0)',
              'Tháp Aeterna (1.200m) & Tầng Âm Tartarus',
              'Tàn tích Tháp Aeterna (gãy ở 600m) & Tháp Thanh Tẩy',
              'Thánh Đô "Cây Thế Giới" (650m) & Tầng hầm phong ấn'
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
              'Rừng Cộng Sinh, Làng Sương Mai & Giếng Trời'
            ]
          ]
        }
      ]
    }
  ]
};