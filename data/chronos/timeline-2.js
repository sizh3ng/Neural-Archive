window.WORLDS = window.WORLDS || { ouroboros: {}, chronos: {} };

window.WORLDS.chronos.timeline2 = {
  id: 'timeline-2',
  theme: 'apocalypse',
  icon: '✦',
  navTitle: 'Tuyến 2 · Hải Đăng',
  title: 'Ngọn Hải Đăng Giữa Trời Sao',
  subtitle: 'Năm Thứ 10 Kỷ Nguyên Tận Thế — Dark Apocalypse & Hai Ngã Rẽ Tháp Thanh Tẩy',
  kaomoji: '(｡•́︿•̀｡)',
  metaChips: [
    { label: 'Mốc thời gian', value: 'Năm thứ 10 (năm cuối) · Tự chọn số ngày đếm ngược' },
    { label: 'Chủng loại', value: 'Dị năng giả / Người biến dị / Người thường / Zombie có ý thức' }
  ],
  bannerQuote:
    'Định hướng Trải nghiệm: Sinh tồn qua vùng đất chết, thu thập Nguyên Hạch (Tinh hạch Cấp 5) và tiến lên đỉnh Tàn tích Tháp Aeterna (độ cao 600 mét) để quyết định vận mệnh của Tháp Thanh Tẩy và tương lai của bốn chủng loài.',
  subTabs: [
    {
      id: 'races',
      label: '4 Chủng loài',
      blocks: [
        {
          type: 'callout',
          tone: 'warn',
          title: 'Khí quyển Thời Tận Thế (Năm thứ 10)',
          text: 'Mười năm sau Ngày Số 0, bầu trời bị che kín bởi mây tro bụi xám xịt và những cơn **Mưa Bào Tử Đỏ** tanh nồng; đêm xuống là cái lạnh cắt da dưới ánh **Cực quang đỏ máu** từ bức xạ Tinh hạch.'
        },
        {
          type: 'cards',
          title: 'Bốn Nhóm Sinh Tồn Giữa Ranh Giới Đẫm Máu',
          hint: 'Nhấn vào từng chủng loại để đọc đặc điểm sinh học & văn hóa ↗',
          items: [
            {
              id: 'c2-esper',
              badge: 'CHỦNG LOẠI 01',
              title: 'Dị năng giả (Espers)',
              summary:
                'Giữ nguyên hình dáng con người và thức tỉnh siêu năng lực (nguyên tố, không gian, tâm linh, cường hóa...). Thống trị các pháo đài an toàn.',
              kaomoji: '( •̀ ω •́ )✧',
              popup: {
                subtitle: 'Tầng lớp thống trị kiêu ngạo tại Tân Eden',
                sections: [
                  {
                    title: 'Năng lực & Địa vị',
                    paragraphs: [
                      'Giữ nguyên hình dáng con người và thức tỉnh siêu năng lực (nguyên tố, không gian, tâm linh, cường hóa...). Thống trị các pháo đài an toàn với sự kiêu ngạo và đấu đá chính trị.'
                    ]
                  },
                  {
                    title: 'Cái giá sinh học & Văn hóa',
                    bullets: [
                      '**Phản phệ quá tải:** Đốt cháy năng lượng Tinh hạch trong máu làm nổi **vân tinh thể phát sáng nóng rát dưới da**, gây chảy máu mũi/mắt và kích hoạt tiếng gào thét ảo giác từ ký ức chết chóc của viên hạch.',
                      '**Thú vui thượng lưu:** Giới thượng lưu ở *Vòm Trắng* thường ngâm *Vân Hạch* vào bình để ủ thứ **"Trà Tâm Hạch"** tỏa sóng an thần nhẹ.'
                    ]
                  }
                ]
              }
            },
            {
              id: 'c2-mutant',
              badge: 'CHỦNG LOẠI 02',
              title: 'Người biến dị (Mutants)',
              summary:
                'Vừa có dị năng vừa mang đặc điểm động vật (tai thú, đuôi, sừng, vảy, cánh...). Thể chất và sức chiến đấu trực diện vượt trội hơn Dị năng giả.',
              kaomoji: 'Ი︵𐑼',
              popup: {
                subtitle: 'Mạnh mẽ bộc trực nhưng bị chi phối bởi bản năng động vật',
                sections: [
                  {
                    title: 'Thể chất & Bản năng theo hệ thú',
                    paragraphs: [
                      'Xét về **thể chất, tốc độ hồi phục và sức chiến đấu trực diện thì vượt trội hơn hẳn Dị năng giả**, nhưng chịu chi phối mạnh bởi **bản năng động vật, đôi lúc bộc trực, ngây ngô và thuần tính**:'
                    ],
                    bullets: [
                      '**Hệ Mèo / Báo:** Độc lập, kiêu kỳ nhưng dễ bị thu hút bởi đốm sáng hay hơi ấm nơi an toàn.',
                      '**Hệ Chó / Sói:** Thẳng thắn, không biết nói dối, trung thành bảo vệ đồng đội đến cùng và hay giấu đồ ăn.',
                      '**Hệ Chim:** Nhạy cảm với gió, thích đậu trên cao sưu tầm vật lấp lánh và yêu tự do.',
                      '**Hệ Bò sát:** Điềm tĩnh nhưng sợ rét đêm.'
                    ]
                  },
                  {
                    title: 'Số phận & Bộ Lạc Tự Do',
                    bullets: [
                      '**Tại Tân Eden:** Một số dễ bị *Dị năng giả* lừa đeo **Vòng Cổ Kích Điện** làm bia đỡ đạn hoặc bị săn bắt vào *Nhà Kính*; khi bị tổn thương quá giới hạn sẽ rơi vào trạng thái **Cuồng hóa** không phân biệt địch ta.',
                      '**Bộ Lạc Người Biến Dị Tự Do (Rừng Huyết Thực):** Cực kỳ căm ghét vòng cổ, sống theo luật bầy đàn, thích nhai **"Cỏ Bạc Hà Huyết"** kìm hãm cơn *Cuồng hóa*, bày tỏ sự tin cậy hay tán tỉnh bằng cách tặng con mồi tươi hoặc viên Tinh hạch đẹp nhất.'
                    ]
                  }
                ]
              }
            },
            {
              id: 'c2-human',
              badge: 'CHỦNG LOẠI 03',
              title: 'Người thường ("Thịt Sạch")',
              summary:
                'Homo Sapiens không có dị năng cũng không có Tinh hạch, bị chà đạp dưới đáy xã hội nhưng những kẻ sống sót sau 10 năm đều cực kỳ ranh ma.',
              kaomoji: '(｡•̀ᴗ-)✧',
              popup: {
                subtitle: 'Được dân chợ đen gọi là "Thịt Sạch"',
                sections: [
                  {
                    title: 'Sinh tồn bên bờ tuyệt chủng',
                    bullets: [
                      'Không có dị năng cũng không có Tinh hạch, bị chà đạp dưới đáy xã hội và đứng bên bờ tuyệt chủng.',
                      'Những kẻ sống sót sau 10 năm đều cực kỳ ranh ma, uống **"Rượu Tro (Ash-Brew)"** 70 độ để chống rét và rửa vết thương bào tử.',
                      'Sinh tồn bằng độc dược, bẫy rập, giáp cơ học và vũ khí khảm Tinh hạch chế tác từ *Tổ Hợp Dây Cót Đen*.'
                    ]
                  }
                ]
              }
            },
            {
              id: 'c2-zombie',
              badge: 'CHỦNG LOẠI 04 · ĐẶC BIỆT',
              title: 'Zombie có ý thức / Bán Nguyên Thể',
              summary:
                'Ngoại hình gần như người thật với da trắng lạnh như cẩm thạch, mắt đồng tử kép Ouroboros và viên Tinh hạch đập trong lồng ngực tĩnh lặng.',
              kaomoji: '◈',
              popup: {
                subtitle: 'Miễn nhiễm Mưa Bào Tử Đỏ nhưng bị trói bởi Cơn Đói Huyết Thực',
                sections: [
                  {
                    title: 'Sinh lý học & Đặc quyền',
                    bullets: [
                      'Giữ ngoại hình gần như người thật với làn da trắng lạnh như cẩm thạch, đôi mắt **đồng tử kép Ouroboros** và viên Tinh hạch đập trong lồng ngực tĩnh lặng.',
                      'Sở hữu sức mạnh thể chất phi thường cùng **Sóng Não Thống Lĩnh** (nghe thấy nhịp đói khát của bầy đàn từ xa, ra lệnh hoặc xua đuổi *Kẻ Trinh Sát / Thợ Gặt* cấp thấp).',
                      'Miễn nhiễm 100% với *Mưa Bào Tử Đỏ*, khí độc và thực vật ăn thịt ở *Rừng Huyết Thực*; đi lại tự do giữa bầy xác sống.'
                    ]
                  },
                  {
                    title: 'Cơ chế Hồi phục & Cơn Đói Huyết Thực',
                    bullets: [
                      'Dạ dày đã ngừng hoạt động nên không thể tiêu hóa thức ăn thường hay thuốc y tế của con người.',
                      'Để tự chữa lành vết thương hoặc nối liền cơ thể đứt gãy, buộc phải hấp thụ trực tiếp **Tinh hạch** hoặc uống **máu tươi giàu năng lượng của Dị năng giả / Người biến dị**.',
                      'Nếu nhịn đói quá lâu hoặc ngửi thấy mùi máu tươi ở cự ly gần, **Cơn Đói Huyết Thực** trỗi dậy làm đồng tử kép rực sáng và tỏa mùi tử khí lạnh lẽo.',
                      'Phải luôn che giấu thân phận dưới áo choàng/mặt nạ khi vào chợ đen để tránh bị săn làm hàng **"Thẻ Đen"**, đồng thời luôn bị các **Nguyên Thể Cấp 4–5** coi là mục tiêu cần thôn tính Tinh hạch.'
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
      id: 'cores',
      label: 'Tinh hạch & Đồng hóa',
      blocks: [
        {
          type: 'flashcards',
          title: '5 Cấp Độ Tinh Hạch & Thang Tỷ Giá Giao Dịch ("Đập Hộp")',
          hint: 'Chạm thẻ để lật 3D ↻',
          items: [
            {
              level: 'CẤP 1',
              name: 'Phôi Hạch',
              symbol: '◇',
              tone: 'tier1',
              tagline: 'Nhộng thần kinh sơ khai',
              morphology: 'Hạt giống hóa thạch màu xám đục có sợi tơ thần kinh mờ ảo.',
              value:
                '1 Phôi Hạch đổi **1 chai nước lọc sạch (500ml) + 2 thanh "Lương khô xám"**, hoặc **5–8 viên đạn súng trường tiêu chuẩn**, hoặc **1 đêm ngủ lều tạm** ở *Ga Đèn Đỏ*.'
            },
            {
              level: 'CẤP 2',
              name: 'Vân Hạch',
              symbol: '◈',
              tone: 'tier2',
              tagline: 'Thủy tinh xoắn kép DNA',
              morphology: 'Thủy tinh mềm trong suốt có hai sợi DNA màu trắng xoắn kép đang chảy trôi như chất lỏng.',
              value:
                '*(~15–20 Phôi Hạch)*: Đổi **1 ống Thuốc Ức Chế** tiêu chuẩn, hoặc **1 khẩu súng/đao cơ khí cải tiến** tại *Tổ Hợp Dây Cót Đen*, hoặc **1 bộ mặt nạ lọc bào tử** loại tốt.'
            },
            {
              level: 'CẤP 3',
              name: 'Tâm Hạch',
              symbol: '✦',
              tone: 'tier3',
              tagline: 'Trái tim lam đập nhịp',
              morphology: 'Kết tinh màu lam mang hình dáng một trái tim nhỏ đập rõ rệt trong lòng bàn tay, truyền những luồng cảm xúc vụn vỡ của chủ nhân cũ.',
              value:
                '*(~15 Vân Hạch)*: Đủ làm vé vào cửa sàn đấu giá ngầm *"Nhà Kính"*, mua đứt một nô lệ *Thẻ Đỏ / Thẻ Tím*, hoặc đặt chế tác một món **Vũ khí / Giáp Sinh Học khảm Tinh hạch** cao cấp.'
            },
            {
              level: 'CẤP 4',
              name: 'Nhãn Hạch',
              symbol: '◉',
              tone: 'tier4',
              tagline: 'Con ngươi mắt Ouroboros',
              morphology: 'Khối hổ phách đỏ thẫm như máu cô đặc, ở tâm có sợi DNA tự cuộn tròn tạo thành hình "Con ngươi mắt Ouroboros", chiếu lại những thước phim ký ức trước lúc chết của vật chủ cũ.',
              value: 'Bảo vật chiến lược, đủ để mua chuộc một nghị viên *Thượng Viện* hoặc đổi lấy vật phẩm *Thẻ Đen*.'
            },
            {
              level: 'CẤP 5',
              name: 'Nguyên Hạch',
              symbol: '∞',
              tone: 'tier5',
              tagline: 'Chìa khóa Tháp Thanh Tẩy',
              morphology: 'Hai dải ánh kim - tím quấn lấy nhau thành ký hiệu vô cực (∞) lơ lửng trong giọt pha lê không bao giờ vỡ.',
              value: 'Vô giá — chìa khóa kích hoạt **Tháp Thanh Tẩy**.'
            }
          ]
        },
        {
          type: 'pill-inspector',
          title: 'Năm Phân Hệ Tinh Hạch (Từ Cấp 2 Trở Lên)',
          hint: 'Chọn từng Phân Hệ để xem sắc thái & tiền thân Tuyến 3',
          items: [
            {
              id: 'sys-carnal',
              pillLabel: 'Huyết Nhục',
              dotColor: '#ff6b78',
              accentColor: '#ff6b78',
              badge: 'SẮC ĐỎ THẪM / HỔ PHÁCH MÁU',
              title: 'Hệ Huyết Nhục & Cường Hóa (Carnal / Bio-Morph)',
              rows: [
                {
                  label: 'PHỔ BIẾN Ở',
                  text: 'Phổ biến nhất ở *Người biến dị* và *Đao Phủ*.'
                },
                {
                  label: 'NĂNG LỰC ĐẶC TRƯNG',
                  text: 'Tập trung vào đột biến cơ bắp cực hạn, tái tạo mô siêu tốc, mọc giáp sừng/gai xương hoặc kích hoạt biến hình thú hóa hoàn toàn.'
                }
              ]
            },
            {
              id: 'sys-elemental',
              pillLabel: 'Nguyên Tố',
              dotColor: '#67cbff',
              accentColor: '#67cbff',
              badge: 'SẮC LAM ĐIỆN / CAM LỬA / TRẮNG BĂNG',
              title: 'Hệ Nguyên Tố & Năng Lượng (Kinesis / Elemental)',
              rows: [
                {
                  label: 'PHỔ BIẾN Ở',
                  text: 'Phổ biến ở *Dị năng giả* chiến đấu và *Đao Phủ Dị năng*.'
                },
                {
                  label: 'NĂNG LỰC ĐẶC TRƯNG',
                  text: 'Chuyển hóa năng lượng hạch thành sấm sét, lửa plasma, băng giá, từ trường kim loại hoặc sóng chấn động.'
                }
              ]
            },
            {
              id: 'sys-psychic',
              pillLabel: 'Thần Kinh',
              dotColor: '#c79eff',
              accentColor: '#c79eff',
              badge: 'SẮC TÍM SƯƠNG MÙ / CHÀM THẪM',
              tag: 'Tiền thân Nhánh Ký Ức ở Tuyến 3',
              title: 'Hệ Thần Kinh & Tâm Linh (Psychic / Neural)',
              rows: [
                {
                  label: 'PHỔ BIẾN Ở',
                  text: 'Phổ biến ở *Kẻ Trinh Sát*, giới cầm quyền *Thượng Viện "Thiên Khải"* và *Nguyên Thể*.'
                },
                {
                  label: 'NĂNG LỰC ĐẶC TRƯNG',
                  text: 'Ngoại cảm không gian, ép trọng lực, tạo ảo giác thần kinh, ẩn thân bẻ cong nhận thức, đọc ký ức máu và phát *Sóng Não Thống Lĩnh*.'
                }
              ]
            },
            {
              id: 'sys-spore',
              pillLabel: 'Sinh Thái & Độc',
              dotColor: '#6ef3c5',
              accentColor: '#6ef3c5',
              badge: 'SẮC LỤC BẢO ĐỤC / VÀNG LƯU HUỲNH',
              tag: 'Tiền thân Nhánh Nuôi Dưỡng ở Tuyến 3',
              title: 'Hệ Sinh Thái & Độc Tố (Spore / Bio-Vital)',
              rows: [
                {
                  label: 'PHỔ BIẾN Ở',
                  text: 'Phổ biến ở *Mẫu Thể*, thợ săn *Rừng Huyết Thực* và y sư dị năng.'
                },
                {
                  label: 'NĂNG LỰC ĐẶC TRƯNG',
                  text: 'Thao túng bào tử, sương độc, axit ăn mòn, điều khiển thực vật biến dị hoặc tổng hợp kháng thể chữa lành mô sống.'
                }
              ]
            },
            {
              id: 'sys-quantum',
              pillLabel: 'Lượng Tử (Hiếm)',
              dotColor: '#7de5ff',
              accentColor: '#7de5ff',
              badge: 'SẮC BẠC ÁNH KIM / CYAN · CỰC HIẾM',
              tag: 'Tiền thân Nhánh Khúc Xạ ở Tuyến 3',
              title: 'Hệ Lượng Tử & Khúc Xạ (Quantum / Spatial-Light)',
              rows: [
                {
                  label: 'PHỔ BIẾN Ở',
                  text: 'Chỉ kết tinh ở những cá thể đột biến quanh tâm *Hố Sụt Lượng Tử / Thánh Địa Đêm Trường*.'
                },
                {
                  label: 'NĂNG LỰC ĐẶC TRƯNG',
                  text: 'Bẻ cong ánh sáng, dịch chuyển tức thời cự ly ngắn (Blink), lưỡi cắt không gian hoặc thao túng quang năng.'
                }
              ]
            }
          ]
        },
        {
          type: 'pill-inspector',
          title: 'Cơ Chế Đồng Hóa Mạch Máu, Biến Dị Chéo & Bẫy Bức Xạ',
          hint: 'Chọn từng cơ chế để xem quy tắc sinh tồn',
          items: [
            {
              id: 'mech-assimilate',
              pillLabel: '1. Ép Hạch & "Ngáo Hạch"',
              accentColor: '#ff8e99',
              badge: 'CƠ CHẾ ĐỒNG HÓA',
              title: 'Đồng Hóa Mạch Máu & Phản Phệ ("Ngáo Hạch")',
              rows: [
                {
                  label: 'VỊ TRÍ ÉP HẠCH',
                  text: 'Phải ép trực tiếp Tinh hạch vào **ngực trái (vùng tim), sau gáy, hoặc vết thương hở trên lòng bàn tay** để các sợi tơ DNA sống chui thẳng vào mạch máu.'
                },
                {
                  label: 'HẤP THỤ THÔ VS. MÁY LỌC',
                  text: 'Nếu **Hấp thụ Thô** (chưa qua *Máy Lọc Sóng Tinh Hạch*), toàn bộ nỗi đau tử vong và oán hận của chủ nhân cũ sẽ dội thẳng vào não gây trạng thái **"Ngáo Hạch"** — khiến *Dị năng giả* bị ảo giác phân mảnh nhân cách, còn *Người biến dị* rơi vào *Cuồng hóa* (cần dùng **Thuốc Ức Chế** đắt đỏ hoặc được người thân thiết vỗ về).'
                },
                {
                  label: 'LƯU Ý CHO NGƯỜI THƯỜNG',
                  text: 'Riêng *Người thường* nếu ép Tinh hạch vào máu sẽ hóa Zombie ngay lập tức, nên chỉ dùng Tinh hạch khảm làm lõi súng xung kích và giáp cơ học.'
                }
              ]
            },
            {
              id: 'mech-hybrid',
              pillLabel: '2. Cùng Hệ vs. Biến Dị Chéo',
              accentColor: '#c79eff',
              badge: 'TƯƠNG THÍCH PHÂN HỆ',
              title: 'Đồng Hóa Cùng Hệ vs. Biến Dị Chéo',
              compare: [
                {
                  tone: 'safe',
                  badge: '◈ ĐỒNG HÓA CÙNG HỆ',
                  title: 'Ổn Định & Tăng Uy Lực',
                  text: 'Hấp thụ Tinh hạch **Cùng Hệ** giúp năng lượng đồng hóa trơn tru, thăng cấp mạnh uy lực dị năng gốc và giảm một nửa phản phệ tinh thần.'
                },
                {
                  tone: 'hybrid',
                  badge: '✦ KHÁC HỆ / XUNG KHẮC',
                  title: 'Dị Năng Lai (Hybrid Power)',
                  text: 'Hấp thụ Tinh hạch **Khác Hệ / Xung Khắc** sẽ gây xung đột mạch máu dữ dội và nhân đôi ảo giác, nhưng nếu sống sót vượt qua sẽ mở khóa **Dị Năng Lai Biến Dị (Hybrid Power)** độc nhất vô nhị.'
                }
              ]
            },
            {
              id: 'mech-radar',
              pillLabel: '3. Bẫy Bức Xạ 15–30m',
              accentColor: '#f4be7e',
              badge: 'CẢNH BÁO DI CHUYỂN',
              title: 'Bán Kính Đánh Hơi Cự Ly Gần (15–30 Mét)',
              rows: [
                {
                  label: 'NGUY CƠ THU HÚT (15–30M)',
                  text: 'Vì Tinh hạch thô vừa thu hoạch vẫn đập và phát tán hơi ấm bức xạ sinh học, nếu mang nhiều Tinh hạch thô trong ba lô, nhịp đập đó sẽ thu hút *Kẻ Trinh Sát*, bầy xác sống hoặc *Dây Leo Mạch Máu* khi chúng tiến vào bán kính **15–30 mét** xung quanh.'
                },
                {
                  label: 'CÁCH CẤT GIỮ AN TOÀN',
                  text: 'Bắt buộc phải cất vào **túi da Đao Phủ thuộc kín** hoặc **hộp chì cách nhiệt** để triệt tiêu hơi ấm và nhịp bức xạ.'
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'zombies',
      label: '5 Nhóm Zombie',
      blocks: [
        {
          type: 'callout',
          tone: 'lore',
          title: 'Hệ Sinh Thái Săn Mồi Tiến Hóa',
          text: 'Zombie thối rữa chậm chạp của những năm đầu đã tuyệt chủng hoàn toàn. Sau 10 năm chọn lọc dưới virus Nectar, phần thịt thối rụng sạch chuyển thành bó cơ-sừng dẻo dai và mạng lưới thần kinh phát quang tỏa nhiệt ấm nóng ở tim hoặc hộp sọ.'
        },
        {
          type: 'cards',
          title: 'Phân Loại 5 Chủng Zombie Theo Chức Năng Sinh Thái',
          hint: 'Nhấn để xem giải phẫu học chi tiết của từng chủng ↗',
          items: [
            {
              id: 'c2-z-scout',
              badge: 'RADAR CẢNH GIỚI',
              title: '1. Kẻ Trinh Sát (Đài Thu Âm Sống)',
              summary:
                'Ẩn mình trên cao làm "mắt thần" và "còi báo động", phát hiện mùi máu & Tinh hạch từ cách hàng cây số.',
              popup: {
                subtitle: 'Hệ thống radar & điều phối bầy đàn',
                sections: [
                  {
                    title: 'Chức năng & Giải phẫu',
                    paragraphs: [
                      '**Radar cảnh giới, định vị con mồi từ xa và truyền tin điều phối bầy đàn.** Thân hình gầy guộc, tứ chi dài có giác bám treo ngược trên vách tường/gầm cầu. Đôi mắt tiêu biến; hộp sọ và lồng ngực **nứt toác, nở bung như đóa hoa thịt màu đỏ sẫm**, hàng trăm râu thần kinh rung rinh "nếm" mùi máu và bức xạ Tinh hạch từ cách hàng cây số, phát sóng âm tần số cao dẫn đường.'
                    ]
                  }
                ]
              }
            },
            {
              id: 'c2-z-harvester',
              badge: 'TRUY KÍCH TỐC ĐỘ',
              title: '2. Thợ Gặt (Bầy Săn Dây Cáp)',
              summary:
                'Truy kích bốn chi cực nhanh theo đàn, phóng tơ gai ngược quấn trói kéo "con mồi sống" về nộp cho Mẫu Thể.',
              popup: {
                subtitle: 'Lực lượng vây bắt con mồi sống',
                sections: [
                  {
                    title: 'Chức năng & Giải phẫu',
                    paragraphs: [
                      '**Lực lượng truy kích tốc độ cao, vây bắt bầy đàn và thu gom "con mồi sống" về tổ.** Da ngoài bong tróc phơi bày bó cơ khô đen nhánh xoắn như **dây cáp thép sinh học bện quanh xương xám tro**. Di chuyển bằng bốn chi cực nhanh; cổ tay và kẽ xương sườn phóng sợi gân/tơ gai ngược cắt gân cốt và kéo con mồi về.'
                    ]
                  }
                ]
              }
            },
            {
              id: 'c2-z-broodmother',
              badge: 'PHÁO ĐÀI HẬU CẦN',
              title: '3. Mẫu Thể (Lò Ấp Bào Tử Di Động)',
              summary:
                'Pháo đài sinh học kết hợp thực vật ăn thịt: phun Mưa Bào Tử Đỏ, hồi phục bầy đàn và ấp nở Đao Phủ mới.',
              popup: {
                subtitle: 'Trạm ấp nở biến chủng mới & cải tạo khí quyển',
                sections: [
                  {
                    title: 'Chức năng & Giải phẫu',
                    paragraphs: [
                      '**Pháo đài sinh học di động, trạm ấp nở biến chủng mới, cải tạo khí quyển và hồi phục cho bầy đàn.** Nửa thân dưới kéo lê rễ thịt hút dinh dưỡng; phần lưng mọc đầy **túi nang bán trong suốt màu đỏ đục đang phập phồng** đồng hóa xác do *Thợ Gặt* mang về thành *Đao Phủ* mới. Lỗ khí khổng trên bả vai phun **Mưa Bào Tử Đỏ** gây ảo giác và tiết dịch chữa lành.'
                    ]
                  }
                ]
              }
            },
            {
              id: 'c2-z-executioner',
              badge: 'ĐỘT KÍCH HẠNG NẶNG',
              title: '4. Đao Phủ (Đồ Tể & Xác Sống Dị Năng)',
              summary:
                'Phân hóa hai nhánh cực đoan: xe tăng sống bọc giáp sừng đao xương, hoặc xác Dị năng giả giữ nguyên năng lực.',
              popup: {
                subtitle: 'Lực lượng phá công sự & đồ sát trực diện',
                sections: [
                  {
                    title: 'Hai nhánh giải phẫu cực đoan',
                    bullets: [
                      '**Nhánh Cận chiến:** Bọc **giáp sừng trắng đục hoặc gai xương sắc lẹm** dày tới mức đạn súng trường thường không bắn thủng, hai cánh tay hóa lưỡi đao xương khổng lồ.',
                      '**Nhánh Dị năng:** Xác Dị năng giả hoặc Người biến dị bị *Mẫu Thể* đồng hóa hoàn tất — trên da xám tro nổi **mạch máu phát sáng màu lam/đỏ của Tinh hạch**, giữ nguyên năng lực phóng tia lửa điện, lửa đen hoặc hình thái biến dị hung bạo.'
                    ]
                  }
                ]
              }
            },
            {
              id: 'c2-z-prime',
              badge: 'CẤP 4 & 5 · ĐỈNH CHUỖI THỨC ĂN',
              title: '5. Nguyên Thể (Chúa Tể Đêm Trường)',
              summary:
                'Tiến hóa ngược về hình thái đẹp ma mị như người thật, mắt đồng tử kép Ouroboros, vẫn giữ thói quen cố chấp thời còn sống.',
              popup: {
                subtitle: 'Bộ não tối cao toàn vùng & Trí tuệ hoàn chỉnh',
                sections: [
                  {
                    title: 'Chức năng & Giải phẫu',
                    paragraphs: [
                      '**Bộ não tối cao (Cấp 4 & 5), thống lĩnh mạng lưới sóng não toàn vùng và giăng bẫy chiến thuật**, thậm chí lợi dụng lòng tham Tinh hạch để dụ thợ săn.',
                      'Tiến hóa ngược về hình thái đẹp ma mị như người thật không vết lở loét: da trắng bệch mịn như đá cẩm thạch lạnh, đôi mắt **đồng tử kép Ouroboros phát sáng đỏ thẫm hoặc tím nhạt**, dưới ngực trái thấp thoáng ánh sáng ấm áp của *Nhãn Hạch / Nguyên Hạch*. Chúng có trí tuệ hoàn chỉnh, biết giao tiếp và đôi khi vô thức lẩm bẩm những mảnh ký ức hoặc **giữ lại một thói quen cố chấp từ thời còn là con người trước tận thế**.'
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
      id: 'map',
      label: 'Bản đồ 4 Khu vực',
      blocks: [
        {
          type: 'map-explorer',
          title: 'Bản Đồ Lưu Vực 25km — Năm Thứ 10 Tận Thế',
          hint: 'Chọn khu vực ở cột trái và chuyển các địa danh con bên phải',
          zones: [
            {
              id: 'c2-neweden',
              badge: 'TẦNG THƯỢNG · +800M',
              title: 'Pháo đài Tân Eden',
              brief: 'Thượng Viện "Thiên Khải" âm mưu tráo lõi Tháp Thanh Tẩy',
              subtitle: 'Nửa mái vòm Thượng Đô Eden còn sót lại · Hiến Binh "Bạch Giáp" ("Khuyển Trắng")',
              overview:
                'Bao bọc bởi tường thép gỉ sét và lưới điện cao thế, cai trị bởi **Thượng Viện "Thiên Khải" (The Apocalypse Senate)** (nhóm Dị năng giả Cấp 4 đang ngầm âm mưu đánh tráo lõi *Tháp Thanh Tẩy*) và lực lượng **Hiến Binh "Bạch Giáp"** (bị dân bên ngoài gọi khinh miệt là *"Khuyển Trắng"*).',
              spots: [
                {
                  id: 'c2-ne-whitedome',
                  tabLabel: 'Nội Thành Vòm Trắng',
                  title: 'Khu Nội Thành "Vòm Trắng"',
                  paragraphs: [
                    'Ốc đảo xa hoa còn nguyên mái vòm lọc khí dành riêng cho Dị năng giả cấp cao, nơi có nước sạch, *Máy Lọc Sóng Tinh Hạch* và những bàn tiệc *"Trà Tâm Hạch"*.'
                  ]
                },
                {
                  id: 'c2-ne-mudbelt',
                  tabLabel: 'Khu Vành Đai Bùn',
                  title: 'Khu Vành Đai Bùn',
                  paragraphs: [
                    'Rìa ngoài mái vòm vỡ nát hứng chịu gió bụi bào tử, nơi *Người thường* làm khổ sai 16 tiếng/ngày tại xưởng đúc đạn, trạm lọc nước thô và lò ép *"Lương khô xám"* (bột nấm khô ép protein côn trùng).'
                  ]
                },
                {
                  id: 'c2-ne-kennel',
                  tabLabel: 'Chuồng Thú / Lao Động',
                  title: '"Khu Lao Động" (Người biến dị gọi) / "Chuồng Thú" (Dị năng giả gọi sau lưng)',
                  paragraphs: [
                    'Vành đai rào lưới điện ngoài cùng. Mọi *Người biến dị* cư trú tại đây đều phải đeo **Vòng Cổ Kích Điện Cao Thế**, bị dụ dỗ bằng chút thịt tươi để làm đội quân tiên phong dọn xác sống và làm lá chắn sống bảo vệ vòng ngoài.'
                  ]
                },
                {
                  id: 'c2-ne-corepit',
                  tabLabel: 'Đấu Trường Huyết Hạch',
                  title: 'Đấu Trường "Huyết Hạch" (The Core Pit)',
                  paragraphs: [
                    'Phế tích sập một nửa của vườn treo Ambrosia cũ treo giữa những dây cáp gỉ sét, nơi tù nhân và *Người biến dị* mang Thẻ Đỏ bị ném xuống tử chiến với *Đao Phủ / Thợ Gặt* phục vụ thú vui cá cược và thu hoạch hạch tươi của giới quý tộc.'
                  ]
                }
              ]
            },
            {
              id: 'c2-abyss',
              badge: 'TẦNG HẦM · SÂU 40–100M',
              title: 'Chợ Đen "Hố Sâu"',
              brief: 'Đường hầm The Roots sập trần · 4 phân khu vật lý theo độ sâu',
              subtitle: 'Tầng 40m – 100m dưới lòng đất',
              overview:
                'Đường hầm The Roots cũ bị sập trần bê tông đè lên, chia làm 4 phân khu vật lý ở các tầng độ sâu khác nhau, nơi dòng người, thợ săn và tin đồn ngầm lưu thông liên tục.',
              spots: [
                {
                  id: 'c2-ab-redlight',
                  tabLabel: 'Ga Đèn Đỏ (40m)',
                  title: 'Ga Trung Tâm "Đèn Đỏ" (Tầng hầm nông 40m)',
                  paragraphs: [
                    'Khu chợ giao thương chính sầm uất, ngột ngạt khói thuốc dưới ánh sáng đỏ cam của hàng trăm đèn lồng khảm *Phôi Hạch*. Dọc các toa tàu trật bánh cải tạo thành sạp hàng, người ta mặc cả đổi Tinh hạch lấy nước sạch, thịt thú biến dị hun khói, đạn dược, **Thuốc Ức Chế**, xen lẫn các quầy bác sĩ chui khâu vết thương tươi tại bàn và quán bán *"Rượu Tro"*.'
                  ]
                },
                {
                  id: 'c2-ab-clockwork',
                  tabLabel: 'Tổ Hợp Dây Cót Đen',
                  title: 'Tổ Hợp Chế Tác "Dây Cót Đen" (The Black Clockwork)',
                  paragraphs: [
                    'Khoang máy phía Tây sau cổng lưới thép — pháo đài cơ khí rền vang tiếng búa máy của các kỹ sư *Người thường* ranh ma, chuyên chế tạo súng trường xung kích khảm *Vân Hạch*, đạn đầu rỗng tẩm độc *Mẫu Thể*, cưa máy chạy bằng nhịp đập *Tâm Hạch*, nỏ bắn cáp thép và khung xương trợ lực (*Exosuit*) ghép từ giáp sừng *Đao Phủ*.'
                  ]
                },
                {
                  id: 'c2-ab-glasshouse',
                  tabLabel: 'Nhà Kính (80m)',
                  title: '"Nhà Kính" (The Glasshouse — Tầng sâu 80m)',
                  paragraphs: [
                    'Khu đấu giá biệt lập sau cửa thép bảo mật — tổ hợp đấu giá ngầm tàn nhẫn nhất Hố Sâu, nơi các lồng kính cường lực cũ của Aeterna được dùng để trưng bày và đấu giá "hàng sống" thuộc cả 4 chủng loài (phân loại qua **4 màu thẻ kim loại: Thẻ Đỏ, Thẻ Tím, Thẻ Đen, Thẻ Trắng** — phục vụ từ đấu trường sinh tử, mổ lấy hạch tươi tại chỗ cho đến những mục đích riêng tư khác của giới quyền quý). *(Vì tính chất đặc thù nên thông tin cụ thể từng phân hạng đã bị hệ thống che mờ)*.'
                  ]
                },
                {
                  id: 'c2-ab-flooded',
                  tabLabel: 'Đường Ray Cuối Hầm (100m)',
                  title: 'Khu Đường Ray Ngập Nước Cuối Hầm (Độ sâu 100m)',
                  paragraphs: [
                    'Góc tối ẩm ướt và tĩnh lặng nhất ở đáy đường hầm bỏ hoang, nơi những cụ già *Người thường* gầy gò thuộc hội **Người Gác Đêm** trải bạt rách, đem chút lương khô cuối cùng ra đổi lấy các bo mạch quang học và linh kiện máy tính cũ để **duy trì trạm lưu trữ tri thức ngầm và giải mã âm mưu của Thượng Viện "Thiên Khải"**.'
                  ]
                }
              ]
            },
            {
              id: 'c2-tower',
              badge: 'TRỤC TRUNG TÂM · (0,0)',
              title: 'Tàn tích Tháp Aeterna (Gãy 600m)',
              brief: 'Tử địa 600m, Tháp Thanh Tẩy & Đáy Hầm "Bunker Số 0"',
              subtitle: 'Nơi hội Người Gác Đêm giữ bằng chứng âm mưu đánh tráo lõi',
              overview:
                'Thân tháp gãy ngang ở độ cao 600 mét tại Trục Trung Tâm `(0,0)`, phía trên đặt giàn khung Tháp Thanh Tẩy còn sâu 300 mét dưới lòng đất là Đáy Hầm Sập Kín "Bunker Số 0".',
              spots: [
                {
                  id: 'c2-tw-body',
                  tabLabel: 'Thân tháp (0–600m)',
                  title: 'Thân Tháp Tử Địa (0 – 600m)',
                  paragraphs: [
                    'Thân tháp từ 0 đến 600 mét là tử địa thẳng đứng phủ kín tổ tơ sinh học của *Thợ Gặt* và *Đao Phủ*.'
                  ]
                },
                {
                  id: 'c2-tw-crown',
                  tabLabel: 'Đỉnh Tháp Thanh Tẩy',
                  title: 'Mặt Cắt Đỉnh Tháp Thanh Tẩy (Độ cao 600m)',
                  paragraphs: [
                    'Trên mặt cắt đỉnh tháp gãy ở độ cao 600 mét là giàn khung cộng hưởng của **Tháp Thanh Tẩy** bị bao vây bởi hàng chục *Kẻ Trinh Sát*.'
                  ]
                },
                {
                  id: 'c2-tw-bunker',
                  tabLabel: 'Bunker Số 0 (-300m)',
                  title: 'Đáy Hầm Sập Kín "Bunker Số 0" (Sâu 300m dưới lòng đất)',
                  paragraphs: [
                    'Sâu dưới đống đổ nát 300 mét dưới lòng đất là **Đáy Hầm Sập Kín "Bunker Số 0"** — nơi các học giả già nua cuối cùng của hội **Người Gác Đêm** bảo tồn kho lưu trữ y sinh, hạt giống nguyên bản và nắm giữ bằng chứng mật về âm mưu đánh tráo lõi *Tháp Thanh Tẩy* của *Thượng Viện*.'
                  ]
                }
              ]
            },
            {
              id: 'c2-deadlands',
              badge: 'NGOẠI Ô ĐÔNG · 15–20KM',
              title: 'Vùng Đất Chết & Rừng Huyết Thực',
              brief: 'Đại ngàn ăn thịt 100m, Lãnh Địa Huyết Lâm & Thánh Địa',
              subtitle: 'Ngoại ô phía Đông 15–20km — Tâm điểm tại Hố Sụt Lượng Tử cũ',
              overview:
                'Vùng tử địa ngoài trời phía Đông bản đồ, nơi rừng bảo tồn xưa đã đột biến thành đại ngàn ăn thịt đỏ thẫm và Hố Sụt Lượng Tử trở thành đại bản doanh của các Nguyên Thể.',
              spots: [
                {
                  id: 'c2-dl-ironbone',
                  tabLabel: 'Trạm Xương Sắt',
                  title: 'Trạm Dừng Chân Bọc Thép "Xương Sắt" (Rìa phía Tây)',
                  paragraphs: [
                    'Pháo đài dã chiến dựng từ xác xe bọc thép cũ và xương sườn quái vật biến dị ngay rìa đường cao tốc gãy nát — trạm tiếp tế đạn dược, sửa xe và điểm tập kết cuối cùng của các đoàn thợ săn trước khi tiến vào rừng tử thần.'
                  ]
                },
                {
                  id: 'c2-dl-bloodforest',
                  tabLabel: 'Rừng Huyết Thực & Huyết Lâm',
                  title: 'Rừng Huyết Thực & Lãnh Địa Ngọn Cây "Huyết Lâm" (Độ cao 50–80m)',
                  paragraphs: [
                    'Khu rừng bảo tồn năm xưa nay đã đột biến thành đại ngàn ăn thịt đỏ thẫm cao 80–100 mét với những đàn *Huyết Nha (Quạ Hai Đầu)* trên bầu trời, dưới đất là *Dây Leo Mạch Máu* quất theo hơi ấm sinh học và những đóa *Hoa Bào Tử "Nụ Hôn Đỏ"* tỏa hương gây ảo giác.',
                    'Trên các tầng tán cây cao chót vót không nhiễm sương độc là **Lãnh Địa "Huyết Lâm"** — quần thể nhà gỗ, cầu treo dây rừng và đại bản doanh của các **Bộ Lạc Người Biến Dị Tự Do** (những tộc thú sống theo luật lệ bầy đàn hoang dã, kiểm soát bãi hái *Cỏ Bạc Hà Huyết* và sẵn sàng tiêu diệt bất kỳ kẻ buôn nô lệ nào xâm phạm).'
                  ]
                },
                {
                  id: 'c2-dl-cult',
                  tabLabel: 'Đền Giáo Phái Đêm Trường',
                  title: 'Phế Tích Đền Thờ "Giáo Phái Đêm Trường" (Thung lũng sương mù sát Hố Sụt)',
                  paragraphs: [
                    'Phế tích của *Trạm Nghiên Cứu Ngoại Vi* cũ bị chiếm giữ bởi những kẻ cuồng tín thuộc **Giáo Phái Đêm Trường** — một tà giáo gồm cả *Dị năng giả* bị *"Ngáo Hạch"* lẫn những kẻ tuyệt vọng tôn thờ các *Nguyên Thể (Cấp 4 & 5)* như thần linh, chuyên phục kích bắt người sống treo lên giàn hiến tế quanh miệng hố sụt.'
                  ]
                },
                {
                  id: 'c2-dl-sanctuary',
                  tabLabel: 'Thánh Địa Đêm Trường',
                  title: 'Thánh Địa Đêm Trường (Tại Hố Sụt Lượng Tử sâu 120m)',
                  paragraphs: [
                    'Vùng trũng bức xạ Tinh hạch đậm đặc nhất bản đồ, được canh giữ vòng ngoài bởi hàng loạt *Mẫu Thể* khổng lồ và bên trong đống đổ nát của *Trạm Thu Sóng Lượng Tử* cũ là đại bản doanh của các **Nguyên Thể (Cấp 4 & 5)**.'
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'purification',
      label: 'Ngã rẽ Tháp Thanh Tẩy',
      blocks: [
        {
          type: 'callout',
          tone: 'info',
          title: 'Chuyển Tiếp Lịch Sử Tuyến Tính Khi Kích Hoạt Tháp Thanh Tẩy',
          text: 'Khi đồng hồ chạm mốc `00:00:00` (hoặc khi người chơi lắp *Nguyên Hạch* kích hoạt **Tháp Thanh Tẩy** trên đỉnh tháp 600 mét), lịch sử phân nhánh thành hai kỷ nguyên hoàn toàn khác biệt tùy việc âm mưu tráo lõi của *Thượng Viện "Thiên Khải"* có bị ngăn chặn hay không.'
        },
        {
          type: 'cards',
          title: 'Hai Hướng Rẽ Năm Thứ 10',
          hint: 'Nhấn vào từng hướng để đọc kết quả lịch sử ↗',
          items: [
            {
              id: 'c2-path-a',
              badge: 'HƯỚNG 2A · NGĂN CHẶN TRÁO LÕI',
              title: 'Kích Hoạt "SÓNG THANH TẨY NGUYÊN BẢN"',
              summary:
                'Mưa Bào Tử Đỏ chấm dứt, bầu trời xanh trở lại, xác sống vô tri gục ngã, Homo Sapiens được cứu và mở ra Kỷ Nguyên Tái Thiết.',
              kaomoji: '٩(ˊᗜˋ )و',
              popup: {
                subtitle: 'Kỷ Nguyên Tái Thiết — Homo Sapiens Được Cứu',
                sections: [
                  {
                    bullets: [
                      'Luồng sóng ánh sáng trắng nguyên bản từ đỉnh tháp 600 mét quét qua toàn bộ lưu vực, trung hòa vĩnh viễn bào tử virus trong khí quyển. **Mưa Bào Tử Đỏ** chấm dứt, mây tro bụi tan dần để lộ bầu trời xanh và ánh nắng tự nhiên lần đầu tiên sau một thập kỷ.',
                      'Toàn bộ xác sống vô tri (*Kẻ Trinh Sát, Thợ Gặt, Mẫu Thể* và *Đao Phủ* không có ý thức) bị sóng thanh tẩy làm rã mạch hạch và gục ngã.',
                      '**Người thường (Homo Sapiens)** được cứu thoát khỏi họa diệt chủng; còn **Dị năng giả, Người biến dị** và **Zombie có ý thức / Nguyên Thể** bảo toàn sinh mạng với viên Tinh hạch được thanh lọc ổn định vĩnh viễn (chấm dứt hoàn toàn *"Ngáo Hạch"* và *Cuồng hóa*).',
                      'Chế độ độc tài của *Thượng Viện "Thiên Khải"* trên *Pháo đài Tân Eden* sụp đổ, *Người biến dị* phá bỏ vòng cổ kích điện và thế giới bước vào **Kỷ Nguyên Tái Thiết** không giới hạn ngày tháng.'
                    ]
                  }
                ]
              }
            },
            {
              id: 'c2-path-b',
              badge: 'HƯỚNG 2B · KHÔNG NGĂN ĐƯỢC TRÁO LÕI',
              title: 'Phát Tán "SÓNG DUNG HỢP SINH QUYỂN"',
              summary:
                'Dị năng giả & Người biến dị ổn định gen tiến hóa thành tổ tiên Homo Symbiosis, còn Homo Sapiens tuyệt chủng dần — nối liền sang Tuyến 3.',
              kaomoji: '◈',
              popup: {
                subtitle: 'Kỷ Nguyên Đại Dung Hợp — Cầu Nối Sang Tuyến 3',
                sections: [
                  {
                    bullets: [
                      'Luồng sóng xanh tím từ lõi bị đánh tráo quét qua thế giới, thúc đẩy thực vật tại *Rừng Huyết Thực* và nấm dưới lòng đất đột biến tăng trưởng thần tốc thành các thảm thực vật phát quang phủ lên phế tích, biến đổi vĩnh viễn bầu khí quyển theo cấu trúc năng lượng Tinh hạch.',
                      'Cơn điên loạn của xác sống lắng xuống, cấu trúc gen của **Dị năng giả** và **Người biến dị** được dung hợp ổn định để tiến hóa dần thành tổ tiên của **Chủng Cộng Sinh (Homo Symbiosis)** ở Tuyến 3.',
                      'Ngược lại, vì cơ thể không có Tinh hạch và không thể thích nghi với bầu khí quyển mới, toàn bộ giống loài **Người thường (Homo Sapiens)** mắc phải **Hội chứng Suy Kiệt Sinh Quyển** — suy giảm hô hấp, mất hoàn toàn khả năng sinh sản và **tuyệt chủng dần dần** qua thế hệ cuối cùng, khép lại thời đại của loài người cũ để nối liền mạch lịch sử sang Tuyến 3.'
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
      id: 'network',
      label: 'Đài & Sóng vô tuyến',
      blocks: [
        {
          type: 'callout',
          tone: 'warn',
          title: 'Mạng Nội Bộ Pháo Đài & Sóng Vô Tuyến Tinh Hạch',
          text: 'Sau khi mạng lưới viễn thông toàn cầu sụp đổ vào Ngày Số 0, thông tin liên lạc được duy trì qua các hệ thống vô tuyến cục bộ chạy bằng năng lượng Tinh hạch.'
        },
        {
          type: 'network-hub',
          title: 'Hệ Thống Liên Lạc Kỷ Nguyên Tận Thế',
          hint: 'Gạt chế độ để xem các mạng tần số hoặc nghe sóng vô tuyến mẫu',
          infraItems: [
            {
              id: 'net2-apoc',
              pillLabel: 'Đài Thiên Khải',
              dotColor: '#ff8e99',
              accentColor: '#ff8e99',
              badge: 'PHÁO ĐÀI TÂN EDEN',
              title: 'Mạng Nội Bộ "ĐÀI THIÊN KHẢI (Apocalypse Net)"',
              rows: [
                {
                  label: 'CƠ CHẾ KẾT NỐI',
                  text: 'Kết nối qua các vòng *Bio-Link* quân sự tại *Khu Nội Thành Vòm Trắng*, phân quyền theo chức vụ trong Pháo đài.'
                },
                {
                  label: 'HAI KÊNH CHÍNH',
                  text: '**#Sắc-Lệnh-Vòm-Trắng** (ban hành chỉ thị của *Thượng Viện "Thiên Khải"*, hạn ngạch thu gom Tinh hạch và tiến độ lắp đặt *Tháp Thanh Tẩy*) và **#Sàn-Cược-Huyết-Hạch** (cập nhật trực tiếp tỷ lệ đặt cược Tinh hạch cho các trận sinh tử chiến tại *Đấu Trường "Huyết Hạch"*).'
                }
              ]
            },
            {
              id: 'net2-rust',
              pillLabel: 'Tần Số Rỉ Sét',
              dotColor: '#f4be7e',
              accentColor: '#f4be7e',
              badge: 'CHỢ ĐEN HỐ SÂU & VÙNG ĐẤT CHẾT',
              title: 'Mạng Vô Tuyến Sóng Ngắn "TẦN SỐ RỈ SÉT (Rust-Wave)"',
              rows: [
                {
                  label: 'HẠ TẦNG SÓNG NGẮN',
                  text: 'Kết nối giữa hệ thống bảng điện tử tại *Ga Trung Tâm "Đèn Đỏ"* với các máy tính bảng cổ đại và bộ đàm sóng ngắn được thợ săn độ lại bằng pin *Phôi Hạch*.'
                },
                {
                  label: 'CÁC KÊNH CHÍNH',
                  text: '**#Radar-Bào-Tử & SOS** (dự báo hướng **Mưa Bào Tử Đỏ**, cảnh báo tọa độ xuất hiện của *Mẫu Thể / Đao Phủ / Nguyên Thể* và phát tín hiệu cầu cứu từ *Rừng Huyết Thực*); **#Sàn-Hạch-Đèn-Đỏ** (cập nhật tỷ giá quy đổi *Tinh hạch* theo giờ, giao dịch *Thuốc Ức Chế*, nước sạch và đấu thầu vũ khí từ *Tổ Hợp Chế Tác "Dây Cót Đen"*); và **#Mật-Tần-Nhà-Kính** (kênh mã hóa yêu cầu vé *Tâm Hạch*, chuyên gửi danh mục mặt hàng **Thẻ Đỏ, Thẻ Tím, Thẻ Đen, Thẻ Trắng** trước giờ đấu giá tại tầng hầm 80m).'
                }
              ]
            },
            {
              id: 'net2-hive',
              pillLabel: 'Mạch Vọng Đêm Trường',
              dotColor: '#c79eff',
              accentColor: '#c79eff',
              badge: 'SÓNG NÃO SINH HỌC',
              title: 'Mạng Cộng Hưởng Sinh Học "MẠCH VỌNG ĐÊM TRƯỜNG (The Hive-Pulse)"',
              rows: [
                {
                  label: 'CƠ CHẾ TIẾP NHẬN',
                  text: 'Mạng lưới sóng não sinh học truyền qua bức xạ Tinh hạch trong đêm cực quang đỏ (chỉ *Zombie có ý thức / Nguyên Thể* và một số *Dị năng giả Hệ Thần Kinh* có thể tiếp nhận), dùng để lắng nghe sóng âm định vị con mồi từ *Kẻ Trinh Sát* và cảm nhận vị trí của các *Nguyên Thể Cấp 4–5*.'
                }
              ]
            }
          ],
          thread: {
            eraFeed: 't2',
            network: '🌐 MẠNG VÔ TUYẾN: TẦN SỐ RỈ SÉT',
            channelLabel: 'Kênh:',
            channel: '#Sàn-Hạch-Đèn-Đỏ',
            author: '@LòRèn_DâyCótĐen',
            badge: '★ Chủ Xưởng Cơ Khí',
            time: 'Vừa xong',
            body: '"Vừa ra lò 2 khẩu súng trường xung kích khảm Vân Hạch Hệ Điện và 1 bộ giáp sừng Đao Phủ đã gia cố. Giá khởi điểm: **2 Vân Hạch** hoặc **35 Phôi Hạch** mỗi món. Giao dịch trực tiếp tại cổng lưới phía Tây, cấm rút vũ khí."',
            stats: '💬 9 Bình luận ︱ 📡 Tín hiệu: Mạnh',
            toggleLabel: '💬 Xem bình luận (9)',
            replies: [
              {
                author: '@SóiĐộcHành',
                badge: '★ Thợ Săn Vùng Đất Chết',
                body: 'Giữ cho tôi bộ giáp sừng. Đoàn chúng tôi vừa rút khỏi Rừng Huyết Thực, trên đường về có 1 con Mẫu Thể đang di chuyển về hướng Trạm Xương Sắt.',
                children: [
                  {
                    author: '@BáoĐen_TựDo',
                    badge: '★ Người Biến Dị',
                    body: 'Con Mẫu Thể đó đi kèm ít nhất hai chục con Thợ Gặt đấy, mùi bào tử nồng lắm, đừng ai đi đường cao tốc cũ!',
                    children: [
                      {
                        author: '@SóiĐộcHành',
                        badge: '★ Thợ Săn Vùng Đất Chết',
                        body: 'Cảm ơn đã báo, bọn tôi vòng xuống đường hầm cống khô rồi.'
                      }
                    ]
                  }
                ]
              },
              {
                author: '@KháchĐeoMặtNạ_77',
                badge: '★ Ẩn danh',
                body: 'Đêm nay ở tầng 80m Nhà Kính có mở phiên đấu giá hàng Thẻ Đen không?',
                children: [
                  {
                    author: '@MôiGiới_ĐènĐỏ',
                    badge: '★ Thương Nhân',
                    body: 'Có 1 kiện hàng Thẻ Đen mới sập bẫy lưới điện ở Rừng Huyết Thực chiều nay. Chuẩn bị sẵn Tâm Hạch đi.'
                  }
                ]
              }
            ]
          }
        }
      ]
    }
  ]
};