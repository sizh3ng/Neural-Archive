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
      id: 'rules',
      label: 'Quy tắc vận hành',
      blocks: [
        {
          type: 'cards',
          title: 'Ba Quy Tắc Vận Hành Cốt Lõi',
          hint: 'Nhấn vào từng thẻ để mở quy tắc chi tiết ↗',
          items: [
            {
              id: 'ouro-rule-1',
              badge: '01 · SINH TỒN',
              title: '1 Mạng Duy Nhất (1-Life Permadeath)',
              summary:
                'Độ khắc nghiệt vật lý và sinh học 100% như đời thực: không kho đồ ảo, không kỹ năng giảm đau hay gian lận.',
              kaomoji: '(｡•́︿•̀｡)',
              popup: {
                subtitle: 'Thực Tế Ảo Siêu Thực — 1 Mạng Duy Nhất',
                sections: [
                  {
                    bullets: [
                      'Toàn bộ thế giới vận hành với độ khắc nghiệt vật lý và sinh học 100% như đời thực.',
                      '**Không có kho đồ không gian ảo:** Mọi vũ khí, đạn dược, lương thực, nước uống hay vật phẩm đều có trọng lượng thực và phải được mang vác bằng ba lô, túi đeo hoặc giắt trên người.',
                      '**Không có cơ chế giảm đau hay kỹ năng gian lận:** Mất máu, đói khát, nhiễm trùng, kiệt sức hay chấn thương tinh thần sẽ bào mòn trực tiếp khả năng sinh tồn của nhân vật.'
                    ]
                  }
                ]
              }
            },
            {
              id: 'ouro-rule-2',
              badge: '02 · THỜI GIAN',
              title: 'Đồng Hồ Sinh Tử 30 Ngày & Khóa Tuyến',
              summary:
                'Luôn tiến vào thế giới đúng 30 ngày trước biến cố lớn nhất; chạm mốc 00:00:00 hoặc tử vong sẽ khóa tuyến vĩnh viễn.',
              kaomoji: 'ᶻ 𝗓 𐰁',
              popup: {
                subtitle: 'Cơ chế đếm ngược sinh tử & khóa xám tuyến thời gian',
                sections: [
                  {
                    bullets: [
                      'Dù bắt đầu ở kỷ nguyên nào, nhân vật sẽ luôn được đưa vào thế giới đúng **30 ngày** trước khi biến cố lớn nhất của thời đại đó nổ ra (thời gian trong thế giới trôi qua theo từng phút thực tế với mỗi lượt hành động).',
                      'Nếu nhân vật tử vong giữa chừng hoặc để đồng hồ đếm ngược chạm mốc `00:00:00` mà không giải quyết được biến cố cốt lõi, tuyến thời gian đó sẽ sụp đổ, chuyển sang **màu xám xịt và bị khóa vĩnh viễn**. Khi đó, người chơi chỉ có thể tạo nhân vật mới ở các tuyến thời gian còn mở.'
                    ]
                  }
                ]
              }
            },
            {
              id: 'ouro-rule-3',
              badge: '03 · KHÔNG GIAN',
              title: 'Lưu Vực Địa Lý Đồng Tâm (25km)',
              summary:
                'Cả ba tuyến thời gian diễn ra trên cùng lưu vực bán kính 25km nhưng biến đổi diện mạo qua từng thời kỳ lịch sử.',
              kaomoji: '◈',
              popup: {
                subtitle: 'Bốn tọa độ trọng yếu xuyên suốt ba kỷ nguyên',
                sections: [
                  {
                    paragraphs: [
                      'Cả ba tuyến thời gian đều diễn ra trên cùng một lưu vực địa lý bán kính **25km** nhưng biến đổi diện mạo qua từng thời kỳ lịch sử, xoay quanh **4 tọa độ trọng yếu**:'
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
          title: 'Bốn Tọa Độ Trọng Yếu Qua Ba Kỷ Nguyên',
          hint: 'Cùng một lưu vực 25km biến đổi qua thời gian',
          items: [
            {
              coord: 'Trục Trung Tâm',
              position: 'Tọa độ (0,0)',
              stages: [
                { era: 't1', label: '☽ Tuyến 1 · Biopunk', text: 'Tháp Aeterna (1.200m) & Tầng Âm Tartarus' },
                { era: 't2', label: '✦ Tuyến 2 · Apocalypse', text: 'Tàn tích Tháp Aeterna (gãy ở 600m) & Tháp Thanh Tẩy' },
                { era: 't3', label: '☼ Tuyến 3 · Solarpunk', text: 'Thánh Đô "Cây Thế Giới" (650m) & Tầng hầm phong ấn' }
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
                { era: 't3', label: '☼ Tuyến 3 · Solarpunk', text: 'Rừng Cộng Sinh, Làng Sương Mai & Giếng Trời' }
              ]
            }
          ]
        }
      ]
    }
  ]
};