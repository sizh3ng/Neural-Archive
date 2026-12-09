window.WORLDS = window.WORLDS || { ouroboros: {}, chronos: {} };

window.WORLDS.ouroboros.core = {
  id: 'core',
  theme: 'core',
  icon: '❖',
  navTitle: 'Quy Tắc Cốt Lõi',
  title: 'Hệ Thống Thần Kinh Thực Tế Ảo — Ouroboros',
  subtitle: 'Cẩm nang Thế giới × Hồ sơ Kỷ nguyên · Sinh tồn và giải mã cốt truyện',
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
              badge: '01 · CƠ CHẾ',
              title: '1-Life Permadeath',
              summary:
                'Độ khắc nghiệt vật lý và sinh học 100% như đời thực: không kho đồ ảo, không kỹ năng giảm đau hay gian lận.',
              kaomoji: '՞(っ-ᯅ-ς)՞',
              popup: {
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
              title: 'Đồng Hồ Sinh Tử',
              summary:
                'Luôn tiến vào thế giới đúng 30 ngày trước biến cố lớn nhất; chạm mốc 00:00:00 hoặc tử vong sẽ khóa tuyến vĩnh viễn.',
              kaomoji: '(˶°ㅁ°)!!',
              popup: {
                sections: [
                  {
                    bullets: [
                      'Dù bắt đầu ở kỷ nguyên nào, nhân vật sẽ luôn được đưa vào thế giới đúng **30 ngày** trước khi biến cố lớn nhất của thời đại đó nổ ra.',
                      'Nếu nhân vật tử vong giữa chừng hoặc để đồng hồ đếm ngược chạm mốc `00:00:00` mà không giải quyết được biến cố cốt lõi, tuyến thời gian đó sẽ sụp đổ, chuyển sang **màu xám xịt và bị khóa vĩnh viễn**. Khi đó, người chơi chỉ có thể tạo nhân vật mới ở các tuyến thời gian còn mở.'
                    ]
                  }
                ]
              }
            },
            {
              id: 'ouro-rule-3',
              badge: '03 · KHÔNG GIAN',
              title: 'Lưu Vực Địa Lý Đồng Tâm',
              summary:
                'Cả ba tuyến thời gian diễn ra trên cùng lưu vực bán kính 25km nhưng biến đổi diện mạo qua từng thời kỳ lịch sử.',
              kaomoji: '(｡･ω･)ﾉﾞ',
              popup: {
                sections: [
                  {
                    paragraphs: [
                      'Cả ba tuyến thời gian đều diễn ra trên cùng một vùng lòng chảo địa lý bán kính **25km** nhưng biến đổi diện mạo qua từng thời kỳ lịch sử, phân tầng rõ rệt theo cả chiều cao lẫn khoảng cách từ tâm ra ngoại ô:'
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
          title: 'Bốn Tọa Độ Trọng Yếu Qua Ba Kỷ Nguyên',
          hint: 'Xoay kim đồng hồ để xem các biến đổi của bản đồ qua từng kỷ nguyên',
          items: [
            {
              coord: 'Trục Trung Tâm',
              position: 'Tọa độ (0,0)',
              stages: [
                { era: 't1', label: '☽ Tuyến 1 · Biopunk', text: 'Tháp Aeterna (1.200m), Tầng Âm Tartarus' },
                { era: 't2', label: '✦ Tuyến 2 · Apocalypse', text: 'Tàn tích Tháp Aeterna (gãy ở 600m), Tháp Thanh Tẩy' },
                { era: 't3', label: '☼ Tuyến 3 · Solarpunk', text: 'Thánh Đô "Cây Thế Giới" (650m), Tầng hầm phong ấn' }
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
                { era: 't3', label: '☼ Tuyến 3 · Solarpunk', text: 'Rừng Cộng Sinh, Làng Sương Mai, Giếng Trời' }
              ]
            }
          ]
        }
      ]
    }
  ]
};