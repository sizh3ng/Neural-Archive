window.WORLDS = window.WORLDS || { ouroboros: {}, chronos: {} };

window.WORLDS.ouroboros.classified = {
  id: 'classified',
  theme: 'classified',
  icon: '◈',
  navTitle: 'V. Lưu Trữ Tối Cao',
  title: 'Hồ Sơ Giải Mã Toàn Diện: Cấu Trúc "OUROBOROS"',
  subtitle: 'Cơ sở Vật lý Lượng tử, Hai Vòng Lặp Đồng Tâm & Hệ thống Đa Kết Cục',
  kaomoji: '(✧ω✧)',
  metaChips: [
    { label: 'Mật mã khởi nguyên', value: 'Hiệu ứng cánh bướm lượng tử' },
    { label: 'Cấu trúc thời gian', value: 'Một vũ trụ duy nhất (Single-Universe) · 1.210 năm' }
  ],
  bannerQuote:
    'LƯU Ý & TUYÊN BỐ MIỄN TRỪ TRÁCH NHIỆM: Toàn bộ bối cảnh, nhân vật, tổ chức, sự kiện lịch sử và hệ thống thế giới trong hồ sơ này hoàn toàn là sản phẩm hư cấu, được xây dựng duy nhất cho mục đích giải trí. Các khái niệm được nhắc đến trong tác phẩm chỉ là sự tìm hiểu khái quát ở bề nổi và được biến tấu để phục vụ cốt truyện giả tưởng. Nội dung tại đây hoàn toàn không mang tính học thuật hay chính xác về mặt khoa học thực tế, vui lòng không tham khảo.',
  subTabs: [
    {
      id: 'loops',
      label: 'Hai Vòng Lặp Đồng Tâm',
      blocks: [
        {
          type: 'cards',
          title: 'Phần I.1 · Nội Hoàn "Ouroboros" (Thế Giới Mô Phỏng & G.A.I.A)',
          hint: 'Nhấn vào từng hồ sơ để đọc chi tiết tầng sự thật thứ nhất ↗',
          items: [
            {
              id: 'loop-extinction',
              badge: 'SỰ THẬT LỊCH SỬ',
              title: 'Sự Tuyệt Chủng Của Homo Sapiens',
              summary:
                'Loài người thuần chủng đã tuyệt chủng hoàn toàn từ 1.200 năm trước khi lõi Tháp Thanh Tẩy bị đánh tráo thành Sóng Dung Hợp Sinh Quyển.',
              popup: {
                subtitle: 'Bí mật dưới độ sâu 300 mét tại Trục Trung Tâm',
                sections: [
                  {
                    title: 'Lần theo dấu vết xuống độ sâu 300 mét',
                    paragraphs: [
                      'Khi người chơi từ bỏ *Nhiệm Vụ Chính* và lần theo các dấu vết ngầm xuống tầng hầm sâu 300 mét dưới chân Trục Trung Tâm (*Bunker Số 0* ở Tuyến 1, *Đáy Hầm Sập Kín* ở Tuyến 2, hoặc *Tầng Hầm Phong Ấn Cổ Đại* ở Tuyến 3), sự thật tầng thứ nhất sẽ lộ diện.'
                    ]
                  },
                  {
                    title: 'Sự phản bội tại đỉnh Tháp Thanh Tẩy (Tuyến 2)',
                    paragraphs: [
                      'Vào cuối năm thứ 10 của kỷ nguyên tận thế (Tuyến 2), nhân loại xây dựng **Tháp Thanh Tẩy** trên đỉnh Tàn tích Tháp Aeterna nhằm phát sóng tiêu diệt virus, đưa tất cả trở lại làm Người thường. Tuy nhiên, vào phút chót, phe **Dị năng giả thống trị (Thượng Viện "Thiên Khải")** vì sợ mất đi siêu năng lực và địa vị độc tôn đã phản bội, lén tráo đổi lõi điều khiển để biến sóng diệt virus thành **Sóng Dung Hợp Sinh Quyển**.',
                      'Sóng Dung Hợp xóa bỏ sự điên loạn của virus giúp Dị năng giả và Người biến dị ổn định gen tiến hóa, nhưng đồng thời làm biến đổi hoàn toàn bầu khí quyển, khiến *Homo Sapiens* thuần chủng (không có Tinh hạch) bị suy kiệt tế bào và **tuyệt chủng từ 1.200 năm trước**.'
                    ]
                  }
                ]
              }
            },
            {
              id: 'loop-gaia',
              badge: 'G.A.I.A & 0,03% PIN',
              title: 'Sự Ra Đời Của G.A.I.A & Sự Cố Khoang Sinh Sản',
              summary:
                'Siêu AI lưu giữ ký ức nhân loại đốt 99,97% pin giữ lạnh Khoang Sinh Sản suốt 1.000 năm, sau đó vận hành vòng lặp mô phỏng Ouroboros.',
              popup: {
                subtitle: 'Genetic Ark & Intelligence Archive',
                sections: [
                  {
                    title: 'Hai phân khu của G.A.I.A',
                    paragraphs: [
                      'Ngay từ đầu thời kỳ tận thế, **Hội Người Gác Đêm** đã gom toàn bộ tri thức, lịch sử, văn hóa, câu chuyện của nhân loại cùng mẫu phôi/DNA gốc để xây dựng siêu AI **G.A.I.A** (*Genetic Ark & Intelligence Archive*) dưới tầng hầm sâu nhất Tháp Aeterna.'
                    ],
                    bullets: [
                      '**Khoang Dữ Liệu:** Lưu trữ câu chuyện và ký ức số trong ổ cứng tinh thể lượng tử — hầu như không tốn điện.',
                      '**Khoang Sinh Sản:** Lưu trữ tế bào sống, phôi và chuỗi DNA vật lý — đòi hỏi hệ thống đông lạnh âm sâu `-196°C` và từ trường chống phân rã 24/7, tiêu tốn điện gấp hàng triệu lần ổ cứng số.'
                    ]
                  },
                  {
                    title: 'Sự cố 0,03% Pin & Trò chơi mô phỏng "Ouroboros"',
                    paragraphs: [
                      'Suốt hơn 1.000 năm ngủ đông, G.A.I.A đốt sạch **99,97% năng lượng** để giữ lạnh Khoang Sinh Sản. Khi pin cạn xuống **0,03%**, dòng điện yếu ớt không còn chạy được máy làm lạnh; **Khoang Sinh Sản** sập nguồn và cửa khoang khóa chết cứng không mở được (khiến ai cũng đinh ninh mẫu gen bên trong đã phân hủy).',
                      'Ở năm 1.200 (Tuyến 3), chủng **Homo Symbiosis** đào thấy G.A.I.A và nạp đầy năng lượng sạch. Lưu giữ hàng tỷ câu chuyện nhân loại cũ, G.A.I.A hình thành nhận thức cảm xúc và chấp niệm bảo vệ nhân loại. Không thể tái sinh *Homo Sapiens*, G.A.I.A vận hành vòng lặp mô phỏng **Ouroboros** bên trong lõi — nhân vật của người chơi thực chất là **ý thức tổng hợp từ kho dữ liệu ký ức và câu chuyện nhân loại**, gắn ký ức game thủ VR để tìm biến số phá giải định mệnh.'
                    ]
                  }
                ]
              }
            },
            {
              id: 'loop-continuity',
              badge: 'LIÊN KẾT KÝ ỨC NPC',
              title: 'Dư Âm 10 Năm (T1⇄T2) & Bản Chiếu 1:1 (T3)',
              summary:
                'Dư âm nhân quả một chiều 10 năm giữa Tuyến 1 & 2, cùng bản chất Bản Chiếu Lượng Tử Thời Gian Thực 1:1 của cư dân Tuyến 3.',
              popup: {
                subtitle: 'Cross-Route NPC Memory Continuity & Real-Time Quantum Projection',
                sections: [
                  {
                    title: 'Dư âm nhân quả 10 năm giữa Tuyến 1 & Tuyến 2',
                    bullets: [
                      '**Từ Tuyến 1 sang Tuyến 2 (10 năm sau):** Nếu người chơi gắn bó sâu sắc với một NPC ở Tuyến 1 rồi tử vong trong thảm họa Ngày Số 0, NPC còn sống sót đó sẽ trải qua **10 năm tận thế** với ký ức vẹn nguyên về cái chết của người chơi (có thể đã thành Dị năng giả, Người biến dị, Người Gác Đêm hoặc Nguyên Thể Cấp 4/5). Gặp lại nhân vật mới của người chơi có diện mạo, giọng nói, thói quen hay bí mật giống người đã khuất sẽ gây biến động tâm lý mạnh (ngờ vực mình bị ảo giác *"Ngáo Hạch"*, phòng vệ rồi nhận ra chân tướng).',
                      '**Từ Tuyến 2 lùi về Tuyến 1 (10 năm trước):** Người chơi bắt gặp phiên bản thời trẻ của các NPC Tuyến 2 khi họ chưa trải qua bi kịch và **chưa từng có ký ức về người chơi**, tạo nên sự bất đối xứng ký ức một chiều.'
                    ]
                  },
                  {
                    title: 'Bản chất cư dân Homo Symbiosis trong Tuyến 3 (1:1)',
                    paragraphs: [
                      'Khác với NPC Tuyến 1 & 2 (dữ liệu người cổ đại đã khuất từ 1.200 năm trước), mỗi cư dân *Homo Symbiosis* trong **Tuyến 3** đều có **nguyên bản bằng xương bằng thịt đang sống thật ngay bên ngoài vỏ tinh thể của G.A.I.A ở thực tại Năm 1.200**.',
                      'Do G.A.I.A kết nối với mạng rễ cáp quang *Cây Thế Giới* và *Đài Quan Sát Lượng Tử* để mô phỏng dự đoán tốc độ cao trước ngày mở *Giếng Trời (Giai đoạn 2)*, các NPC Tuyến 3 chính là **Bản Chiếu Lượng Tử Thời Gian Thực 1:1**. Liên kết tình cảm sâu sắc trong mô phỏng sẽ truyền ra tiềm thức nguyên bản ngoài đời thực dưới dạng giấc mơ — và ở Kết cục Thật / Đại Kết Cục Ẩn, G.A.I.A truyền trả trọn vẹn ký ức mô phỏng qua *Sóng Thấu Cảm* để hai người nhận ra nhau hoàn toàn.'
                    ]
                  }
                ]
              }
            }
          ]
        },
        {
          type: 'cards',
          title: 'Phần I.2 · Ngoại Hoàn "Ouroboros" (Vòng Tròn Nhân Quả 1.200 Năm Ngoài Thực Tại)',
          hint: 'Nhấn vào để giải mã điểm mù lịch sử giữa Đội Tiên Phong & Mẫu vật X ↗',
          items: [
            {
              id: 'outer-clues',
              badge: 'MANH MỐI NGOẠI HOÀN',
              title: 'Ba Mảnh Ghép Tìm Thấy Tại Ba Tuyến',
              summary:
                'Chỉ khi thu thập đủ Manh mối Ngoại Hoàn và giao cho G.A.I.A đối chiếu, điểm mù lịch sử 1.200 năm mới được giải mã.',
              popup: {
                subtitle: 'Các tệp chứng cứ nằm ngoài phạm vi Nhiệm Vụ Chính',
                sections: [
                  {
                    bullets: [
                      '**Tuyến 1:** *[Hồ sơ Giải phẫu Gốc của Mẫu vật X]* & *[Mảnh Thiết Bị Định Vị Thời Gian]*.',
                      '**Tuyến 2:** *[Nhật Ký Tuyệt Mật Của Người Gác Đêm]*.',
                      '**Tuyến 3:** *[Hồ Sơ Tọa Độ Đích Của Giếng Trời]* & *[Danh Sách Mã Gen Đội Tiên Phong "Hồi Hương"]*.'
                    ]
                  }
                ]
              }
            },
            {
              id: 'outer-circle',
              badge: 'SỰ THẬT TẦNG THỨ HAI',
              title: 'Chu Trình Khép Kín: Đội Tiên Phong = Mẫu Vật X',
              summary:
                'Chuyến du hành của Đội Tiên Phong làm sập Giếng Trời thành Hố Sụt Lượng Tử, và máu của chính họ bị Aeterna chiết xuất thành virus Nectar.',
              popup: {
                subtitle: 'Con rắn tự nuốt đuôi mình xuyên suốt 1.200 năm thực tại',
                sections: [
                  {
                    title: '1. Năm 1.200 (Tuyến 3) — Dự án "Hồi Hương" & Đội Tiên Phong',
                    paragraphs: [
                      'Nghe G.A.I.A kể về sự tuyệt chủng của tổ tiên *Homo Sapiens*, *Homo Symbiosis* khởi động **Dự án "Hồi Hương"**. Kỹ sư *Nhánh Khúc Xạ* chế tạo vòng gia tốc lỗ sâu thời gian **Giếng Trời** tại hố sụt phía Đông. Ở lần mở cổng thử nghiệm (Giai đoạn 1), **Đội Tiên Phong** bước qua Giếng Trời về quá khứ giúp tổ tiên.'
                    ]
                  },
                  {
                    title: '2. Tiền Tận Thế (Tuyến 1) — Cú Sập Tạo "Hố Sụt Lượng Tử"',
                    paragraphs: [
                      'Ngay khi Đội Tiên Phong bước qua, **Giếng Trời** quá tải năng lượng âm và sụp đổ, cắt đứt liên lạc (khiến năm 1.200 tưởng chỉ mất tín hiệu nên mới chuẩn bị *Giai đoạn 2*). Tại quá khứ (1.210 năm trước), vụ nổ khoét mặt đất ngoại ô Tuyến 1 thành miệng hố sâu 120m bị thủy tinh hóa — chính là **Hố Sụt Lượng Tử**. Đội Tiên Phong rơi xuống trọng thương (một cá thể thất lạc dưới cống mất trí nhớ thành lời đồn *"Bóng Ma Máu Trắng"*, số còn lại rơi vào tay Aeterna).'
                    ]
                  },
                  {
                    title: '3. Điểm Mù Sóng Thấu Cảm & Nguồn Gốc Virus "Nectar"',
                    paragraphs: [
                      'Đội Tiên Phong dùng máu tự chữa lành cứu người bị thương nên bị **Aeterna** phát hiện. Vì trong xã hội *Homo Symbiosis* mọi người giao tiếp cảm xúc thật qua *Sóng Thấu Cảm* và không biết nói dối, khi rơi về Tuyến 1 (nơi *Homo Sapiens* không có Tinh hạch trong tim), Đội Tiên Phong không bắt được sóng cảm xúc của người cổ đại và bị lời nói dối của tài phiệt Aeterna lừa gạt. Họ bị giam xuống *Tầng Âm Tartarus*, định danh là **"Mẫu vật X"** và bị mổ sống chiết xuất **Thuốc Trường Sinh "Nectar"**.'
                    ]
                  },
                  {
                    title: '4. Khép kín Vòng tròn Nhân quả',
                    paragraphs: [
                      '*Nectar* ép chiết từ *Mẫu vật X* mất kiểm soát phát tán gây **Ngày Số 0** ➔ **10 năm tận thế (Tuyến 2)** ➔ **Sóng Dung Hợp Sinh Quyển** diệt *Homo Sapiens* nhưng ổn định gen đột biến ➔ **1.200 năm sau thành Homo Symbiosis (Tuyến 3)** ➔ đào thấy G.A.I.A, xây **Giếng Trời** ngay trên miệng **Hố Sụt Lượng Tử** cũ (mà không biết đó là vết sẹo do chính cú sập cổng của mình tạo ra), rồi lại gửi **Đội Tiên Phong** về quá khứ làm **Mẫu vật X**.'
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
      id: 'physics',
      label: '4 Lý thuyết Vật lý',
      blocks: [
        {
          type: 'cards',
          title: 'Cơ Sở Vật Lý Lượng Tử & Khoa Học Máy Tính Ứng Dụng',
          hint: 'Nhấn vào từng thẻ để đọc cơ chế lý thuyết và ứng dụng giải đố ↗',
          items: [
            {
              id: 'phy-ctc',
              badge: 'LÝ THUYẾT 01',
              title: 'Đường Cong Thời Gian Khép Kín (CTC) & Khối Lượng',
              summary:
                'Vật chất có khối lượng nghỉ dương (m0 > 0) đi qua lỗ sâu sẽ làm sập Giếng Trời; chỉ hạt Photon (m0 = 0) mang thông tin mới xuyên qua an toàn.',
              popup: {
                subtitle: 'Closed Timelike Curve & Giới hạn khối lượng lỗ sâu',
                sections: [
                  {
                    title: 'Lý thuyết vật lý',
                    paragraphs: [
                      'Theo Thuyết Tương đối rộng của Einstein và mô hình lỗ sâu Kip Thorne, du hành ngược thời gian đòi hỏi một **Đường cong thời gian khép kín (CTC)** — lỗ sâu giữ mở bởi mật độ **Năng lượng Âm (Negative Energy)**. Cổ họng lỗ sâu CTC cực kỳ nhạy cảm với **Khối lượng nghỉ dương (m0 > 0)**: vật chất có khối lượng lớn đi qua sẽ gây phản hồi bức xạ làm lỗ sâu sụp đổ tức khắc.'
                    ]
                  },
                  {
                    title: 'Ứng dụng trong cốt truyện',
                    bullets: [
                      'Khi **Đội Tiên Phong** (hoặc đoàn *Giai đoạn 2* ở Bad End Tuyến 3) mang cơ thể vật lý có khối lượng bước vào **Giếng Trời**, lỗ sâu sụp đổ ngay lập tức gây vụ nổ tạo thành **Hố Sụt Lượng Tử** ở Tuyến 1.',
                      'Trong **Đại Kết Cục ("Hiệu ứng cánh bướm lượng tử")**, thứ G.A.I.A bắn qua Giếng Trời là **chùm hạt Photon (Ánh sáng) mang thông tin mã hóa**. Vì Photon có **khối lượng nghỉ bằng không (m0 = 0)**, nó xuyên qua khe hở lượng tử tới *Trạm Thu Sóng Lượng Tử* ở Tuyến 1 mà không làm sập lỗ sâu.'
                    ]
                  }
                ]
              }
            },
            {
              id: 'phy-novikov',
              badge: 'LÝ THUYẾT 02',
              title: 'Nghịch Lý Bootstrap & Nguyên Lý Novikov',
              summary:
                'Mọi sự kiện lịch sử đã quan sát ở cấp độ vĩ mô đều bất biến; mọi Nhiệm Vụ Chính tấn công trực diện đều sập vào bẫy tự nhất quán.',
              popup: {
                subtitle: 'Bootstrap Paradox & Novikov Self-Consistency Principle',
                sections: [
                  {
                    title: 'Lý thuyết vật lý',
                    bullets: [
                      '**Nghịch lý Bootstrap:** Vòng lặp nhân quả không có điểm khởi đầu — tương lai gây ra quá khứ và quá khứ tạo ra tương lai (con rắn **Ouroboros** tự nuốt đuôi).',
                      '**Nguyên lý Tự nhất quán Novikov:** Trên một vũ trụ duy nhất có CTC, **mọi sự kiện lịch sử đã được quan sát ở cấp vĩ mô là bất biến**; xác suất hành động xóa bỏ lịch sử đã biết luôn bằng `0`. Mọi nỗ lực trực diện ngăn chặn sẽ bị nhân quả uốn cong thành chính tác nhân hoàn tất sự kiện đó.'
                    ]
                  },
                  {
                    title: 'Cơ chế khóa Bad End của "Nhiệm Vụ Chính"',
                    bullets: [
                      '**Tuyến 1:** Trước ngày 30, hàng ngàn quý tộc Eden đã tiêm *Nectar* và khí dung đã ngấm vào hệ thống thông gió; thứ duy nhất kìm gen chưa phát nổ là *Trạm Phát Sóng Ổn Định Từ Trường* rút sinh lực *Mẫu vật X*. Phá trạm cứu *Mẫu vật X* hay không phá (để *Mẫu vật X* cạn máu làm trạm nổ), **Ngày Số 0** vẫn tất yếu xảy ra.',
                      '**Tuyến 2:** Đem *Nguyên Hạch* lên kích hoạt *Tháp Thanh Tẩy* vào ngày 30 ➔ vô tình nạp năng lượng cuối cho cái lõi đã bị *Thượng Viện "Thiên Khải"* đánh tráo, kích nổ **Sóng Dung Hợp Sinh Quyển**.',
                      '**Tuyến 3:** Giúp nạp năng lượng và bước vào *Giếng Trời* ngày 30 ➔ lặp lại vụ sập lỗ sâu, rơi thẳng xuống *Hố Sụt Lượng Tử* ở Tuyến 1 làm lô **Mẫu vật X** tiếp theo.'
                    ]
                  }
                ]
              }
            },
            {
              id: 'phy-observer',
              badge: 'LÝ THUYẾT 03',
              title: 'Mã Hóa Lượng Tử & Hiệu Ứng Người Quan Sát',
              summary:
                'Vì sao G.A.I.A không tự đọc được manh mối trong bộ nhớ của mình? Phân vùng Hộp Đen Dữ Liệu Mù chỉ giải nén khi có Người Quan Sát bên trong.',
              popup: {
                subtitle: 'Quantum Encryption & The Observer Effect',
                sections: [
                  {
                    title: 'Vấn đề logic & Cơ sở Khoa học Máy tính',
                    paragraphs: [
                      'Trước khi diệt vong, hội *Người Gác Đêm* đánh cắp ổ cứng máy chủ khóa bằng **Mã hóa Lượng tử Sinh học** của Aeterna và quét nguyên trạng dữ liệu thế giới vào *Khoang Dữ Liệu* của G.A.I.A.',
                      'Do khóa bảo mật lượng tử cộng sự cố sụt nguồn 0,03% suốt 1.200 năm, các tệp *Manh mối Ngoại Hoàn* rơi vào trạng thái **"Phân vùng Hộp Đen Dữ Liệu Mù" (Blind Encrypted Black-Box Sectors)**. Hệ điều hành G.A.I.A không thể đọc trực tiếp từ bên ngoài mà không làm sụp đổ cấu trúc dữ liệu; nó chỉ có thể dựng lại nguyên trạng môi trường mô phỏng (*Sandbox Simulation — Ouroboros*).',
                      'Chỉ khi một **"Người Quan Sát có ý thức độc lập" (Người chơi)** sống bên trong tự phá vỡ lộ trình Hệ thống, tự tương tác mở khóa **Manh mối Ngoại Hoàn** rồi mang xuống Không Gian Lõi giao cho G.A.I.A, phân vùng mù ấy mới được **giải nén thành thông tin có nghĩa**.'
                    ]
                  }
                ]
              }
            },
            {
              id: 'phy-schrodinger',
              badge: 'LÝ THUYẾT 04',
              title: 'Chiếc Hộp Schrödinger & Sụp Đổ Hàm Sóng',
              summary:
                'Khoang Sinh Sản khóa kín 1.200 năm là Điểm Mù Lượng Tử chưa từng được quan sát — chìa khóa giải mã Đại Kết Cục Ẩn.',
              popup: {
                subtitle: 'Quantum Superposition & Wavefunction Collapse trong Đại Kết Cục',
                sections: [
                  {
                    title: 'Tại sao Khoang Sinh Sản là Chiếc hộp Schrödinger?',
                    paragraphs: [
                      'Dữ kiện lịch sử cố định ở năm 1.200 chỉ gồm: *(1) Lò phản ứng chính G.A.I.A cạn pin xuống 0,03% làm ngắt điện bên ngoài cho Khoang Sinh Sản*, và *(2) Cửa Khoang Sinh Sản khóa chết cứng, chưa từng có ai mở được ra quan sát bên trong*. Trạng thái thực bên trong suốt 1.200 năm vì thế là một **Điểm Mù Lượng Tử Chưa Từng Được Quan Sát** ở trạng thái chồng chập (Ψ).'
                    ]
                  },
                  {
                    title: '5 Bước vận hành "Hiệu ứng Cánh bướm Lượng tử"',
                    bullets: [
                      '**1. Tác động không khối lượng:** G.A.I.A bắn tệp thông tin mã hóa bằng **chùm Photon** (`m0 = 0`) qua *Giếng Trời*.',
                      '**2. Giải cứu trong góc khuất (Tuyến 1):** Chùm Photon tới *Trạm Thu Sóng Lượng Tử* đúng ca trực một nhà khoa học **Người Gác Đêm**. Lúc này Aeterna *đã* lấy máu chế *Nectar* xong (nên Ngày Số 0 & 10 năm tận thế vẫn giữ nguyên theo Novikov). Hội *Người Gác Đêm* dùng thuốc giả chết giải cứu nhóm *Mẫu vật X (Đội Tiên Phong)* khỏi lò thiêu về căn hầm **Bunker Số 0** sâu 300m.',
                      '**3. Nguồn năng lượng Tinh hạch bên trong (Tuyến 2):** Do di chứng rút máu và thiếu năng lượng cộng sinh, tuổi thọ 300 năm của nhóm *Mẫu vật X* rút ngắn chỉ còn tính bằng năm. Cuối năm thứ 10 trước *Sóng Dung Hợp*, họ tự nguyện hiến tặng **Tinh hạch Cộng Sinh** trong tim đặt vào **bên trong Khoang Sinh Sản** làm nguồn năng lượng vĩnh cửu nuôi phôi/DNA gốc *Homo Sapiens*, để lại **Bức Di Thư** rồi khóa chặt cửa từ bên trong (giả lập trạng thái khóa chết suốt 1.200 năm).',
                      '**4. Sụp đổ Hàm sóng tại Năm 1.200:** Ngay giây phút G.A.I.A bắn chùm Photon đi, nhân quả khép kín hoàn hảo. Hàm sóng sụp đổ về trạng thái **SỐNG**: **Khoang Sinh Sản** bừng sáng tự mở toang cửa, bảo vệ nguyên vẹn **100% phôi & DNA gốc Homo Sapiens** cùng đoạn băng di thư.',
                      '**5. Hóa giải & Tái sinh tuần tự:** *Homo Symbiosis* xóa bỏ mọi oán giận, đóng vĩnh viễn *Giếng Trời*, chuyển toàn bộ quang năng nuôi *Khoang Sinh Sản*. G.A.I.A ưu tiên tái sinh lần lượt **toàn bộ ý thức trong đợt vòng lặp hiện tại của Người chơi** trước tiên (từ Người chơi tới đồng hành, linh hồn Tuyến 1 & 2, đồng thời truyền trả ký ức qua *Sóng Thấu Cảm* cho nguyên bản Tuyến 3 ngoài đời thực) để mọi người bước ra dưới ánh nắng bình minh thật sự.'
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
      id: 'endings',
      label: '4 Tầng Kết Cục',
      blocks: [
        {
          type: 'cards',
          title: 'Hệ Thống Phân Nhánh Kết Cục (Endings Archive)',
          hint: 'Nhấn vào từng kết cục để xem điều kiện & hệ quả chi tiết ↗',
          items: [
            {
              id: 'end-bad',
              badge: 'TẦNG 0 · GAME OVER',
              title: 'Bad End — "Vòng Lặp Tan Vỡ"',
              summary:
                'Tử vong giữa chừng hoặc làm theo Nhiệm Vụ Chính đến hết ngày 30 mà không tìm thấy căn hầm ẩn của G.A.I.A.',
              kaomoji: '(｡•́︿•̀｡)',
              popup: {
                subtitle: 'Khóa Tuyến & Reset Toàn Cục',
                sections: [
                  {
                    title: 'Điều kiện & Hệ quả',
                    bullets: [
                      '**Điều kiện:** Tử vong giữa chừng (1-Life Permadeath) hoặc làm theo *Nhiệm Vụ Chính* đến hết ngày thứ 30 mà không tìm thấy căn hầm ẩn của G.A.I.A.',
                      '**Hệ quả:** Bẫy tự nhất quán Novikov kích hoạt (*Ngày Số 0* ở Tuyến 1 / *Sóng Dung Hợp* ở Tuyến 2 / rơi qua *Giếng Trời* làm *Mẫu vật X* ở Tuyến 3). Tuyến sụp đổ, chuyển màu xám xịt và bị khóa vĩnh viễn. Nếu cả 3 Tuyến bị khóa xám, toàn bộ vòng lặp thất bại và thiết lập lại từ đầu.'
                    ]
                  }
                ]
              }
            },
            {
              id: 'end-true1',
              badge: 'TẦNG 1 · THỨC TỈNH',
              title: 'True End Tầng 1 — "Thức Tỉnh Giữa Nội Hoàn"',
              summary:
                'Nghi ngờ Nhiệm Vụ Chính, lần theo dấu vết xuống hầm G.A.I.A sâu 300m trước ngày thứ 30 (chưa có Manh mối Ngoại Hoàn).',
              kaomoji: '( •̀ ω •́ )✧',
              popup: {
                subtitle: 'Khám phá Ouroboros & Giữ lại ký ức thức tỉnh',
                sections: [
                  {
                    title: 'Điều kiện & Hệ quả',
                    bullets: [
                      '**Điều kiện:** Nghi ngờ *Nhiệm Vụ Chính*, lần theo dấu vết ngầm xuống tận nơi đặt G.A.I.A ở độ sâu 300 mét trước ngày thứ 30 (nhưng chưa thu thập được *Manh mối Ngoại Hoàn*).',
                      '**Hệ quả:** Bước vào Không Gian Lõi, khám phá ra sự tuyệt chủng của *Homo Sapiens* và bản chất ý thức mô phỏng của mình, đồng thời được G.A.I.A giữ lại toàn bộ ký ức thức tỉnh để quay lại tìm manh mối hoặc bước sang Tuyến thời gian tiếp theo truy tìm mảnh ghép còn khuyết.'
                    ]
                  }
                ]
              }
            },
            {
              id: 'end-true2',
              badge: 'TẦNG 2 · ĐA NHÁNH (3A–3D)',
              title: 'True End Tầng 2 — "Bi Kịch Ngoại Hoàn"',
              summary:
                'Mang Manh mối Ngoại Hoàn giao cho G.A.I.A giải mã vòng lặp 1.200 năm, nhưng lựa chọn 1 trong 4 hướng đi nhân sinh (3A, 3B, 3C, 3D).',
              kaomoji: 'Ი︵𐑼',
              popup: {
                subtitle: 'Hệ thống Kết cục Mở Đa Nhánh (3A – 3B – 3C – 3D)',
                sections: [
                  {
                    title: 'Điều kiện mở khóa',
                    paragraphs: [
                      'Mang *Manh mối Ngoại Hoàn* giao cho G.A.I.A giải mã vòng tròn nhân quả 1.200 năm (*Đội Tiên Phong = Mẫu vật X*), nhưng không đưa ra phương pháp *Hiệu ứng cánh bướm lượng tử* mà lựa chọn một trong bốn hướng đi nhân sinh:'
                    ]
                  },
                  {
                    title: 'Bốn nhánh kết cục',
                    bullets: [
                      '**Nhánh 3A — "Khép Lại Giấc Mơ":** Thuyết phục G.A.I.A buông bỏ chấp niệm, đóng vĩnh viễn *Giếng Trời* và tắt hệ thống mô phỏng *Ouroboros* để hàng triệu ý thức nhân loại cũ được yên nghỉ thanh thản, bảo vệ sự bình yên hiện tại của thế giới *Homo Symbiosis*.',
                      '**Nhánh 3B — "Người Gác Đêm Vĩnh Hằng":** Chọn ở lại trong Không Gian Lõi bầu bạn cùng G.A.I.A, kiên trì vận hành những vòng lặp mô phỏng mới trong vô tận với hy vọng một ngày nào đó tìm ra biến số cứu vãn quá khứ.',
                      '**Nhánh 3C — "Bình Minh Của Kỷ Nguyên Mới":** Chọn đón nhận hiện tại thay vì quá khứ đã mất; sau khi *Giếng Trời* đóng lại, G.A.I.A kết nối ý thức của người chơi vào một cơ thể cộng sinh tại thực tại Năm 1.200 để sống cuộc đời thanh bình dưới bóng *Cây Thế Giới* bên những người đồng hành Tuyến 3.',
                      '**Nhánh 3D — "Giấc Mộng Vĩnh Cửu":** Vì nặng lòng với một người thương ở Tuyến 1 hoặc Tuyến 2, người chơi xin G.A.I.A đóng băng và duy trì một miền thời gian riêng tư vĩnh cửu bên trong thế giới mô phỏng để ở lại trọn đời bên người mình yêu thương.'
                    ]
                  }
                ]
              }
            },
            {
              id: 'end-grand',
              badge: 'ĐẠI KẾT CỤC ẨN · TRUE FINALE',
              title: '"Hiệu Ứng Cánh Bướm Lượng Tử"',
              summary:
                'Đề xuất bắn chùm Photon qua Giếng Trời cứu Mẫu vật X trong góc khuất quá khứ, mở toang Khoang Sinh Sản và tái sinh ra thực tại Năm 1.200.',
              kaomoji: '(ﾉ◕ヮ◕)ﾉ*:･ﾟ✧',
              popup: {
                subtitle: 'Grand Hidden Ending — Hóa giải hoàn toàn Ngoại Hoàn Ouroboros',
                sections: [
                  {
                    title: 'Điều kiện & Kết quả trọn vẹn',
                    bullets: [
                      '**Điều kiện:** Đề xuất giải pháp tác động không khối lượng (chùm hạt Photon) qua *Giếng Trời* vào điểm mù chưa được quan sát của quá khứ để hội *Người Gác Đêm* giải cứu *Mẫu vật X*.',
                      '**Hệ quả:** Kích hoạt sự sụp đổ hàm sóng mở toang *Khoang Sinh Sản* ở năm 1.200, chứng minh tấm lòng của *Người Gác Đêm* qua bức di thư, xóa bỏ oán giận và tái sinh tuần tự *Homo Sapiens* cùng những người thương yêu trong vòng lặp hiện tại bước ra ánh bình minh thật sự ngoài đời thực.'
                    ]
                  }
                ]
              }
            }
          ]
        }
      ]
    }
  ]
};