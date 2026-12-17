---
name: ai-invitation
description: Thiết kế thiệp cưới, sinh nhật và sự kiện chuẩn nghi thức Việt Nam, tối ưu cả bản in (A5/A6, bleed 3mm) lẫn thiệp điện tử Zalo/Facebook (9:16, 4:5), kèm prompt tạo ảnh nền AI và mã QR Google Maps/RSVP.
metadata:
  code: "AI-43"
  title: "AI Invitation"
  group: "Dễ lan truyền"
  priority: null
  target_users: "Người tổ chức sự kiện"
  menu_categories: ["Design", "Lifestyle"]
  version: "1.0.0"
---

# AI Invitation - Thiết Kế Thiệp Cưới, Sinh Nhật & Sự Kiện

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.

Skill này giúp biến thông tin sự kiện thô thành bộ nội dung thiệp hoàn chỉnh, đúng nghi thức văn hóa Việt Nam, kèm thông số kỹ thuật in ấn hoặc chia sẻ mạng xã hội (Zalo/Facebook) và prompt tạo họa tiết/phông nền AI.

## Khi nào kích hoạt (When to Use)

- Người dùng cần viết lời mời và bố cục thiệp cưới (Lễ Vu Quy, Lễ Thành Hôn, Lễ Tân Hôn, Tiệc Báo Hỷ).
- Người dùng chuẩn bị thiệp sinh nhật (thôi nôi, sinh nhật bé, tiệc tuổi mới, mừng thọ) hoặc sự kiện doanh nghiệp (khai trương, gala dinner, hội thảo, year-end party).
- Người dùng cần chuyển đổi một mẫu thiệp sang hai phiên bản: **bản in giấy** (A5/A6, có bù xén bleed) và **bản điện tử** (thiệp dọc 9:16 gửi Zalo/Messenger hoặc 4:5 đăng Facebook).
- Người dùng muốn tạo prompt AI (Midjourney, Flux, Nano Banana, Canva) để vẽ khung viền hoa văn, màu sắc chủ đạo phù hợp phong cách sự kiện.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Nếu người dùng chưa cung cấp đủ, chỉ hỏi tối đa 3-4 câu ngắn gọn hoặc áp dụng **Smart Defaults** bên dưới để ra bản nháp ngay:

| Hạng mục | Đầu vào cần thiết | Smart Default (nếu thiếu) |
| :--- | :--- | :--- |
| Loại sự kiện | Cưới / Sinh nhật / Khai trương / Doanh nghiệp | Tiệc cưới (Lễ Thành Hôn) hoặc theo ngữ cảnh gần nhất |
| Nhân vật chính & Gia đình | Tên cô dâu-chú rể, tên hai họ (Nhà Trai / Nhà Gái), hoặc tên chủ tiệc | Giữ placeholder `[Tên Nhân Vật]`, `[Ông Bà Nhà Trai/Gái]` rõ ràng |
| Thời gian | Giờ đón khách, giờ khai tiệc, ngày Dương lịch & Âm lịch | Tự động nhắc bổ sung **ngày Âm lịch** đối với thiệp cưới/mừng thọ |
| Địa điểm & Bản đồ | Tên nhà hàng/tư gia, địa chỉ chi tiết, link Google Maps | Chèn khối `[QR Google Maps]` + hướng dẫn chỉ đường ngắn |
| Kênh phát hành | In giấy (A5/A6) hay gửi điện tử (Zalo/Facebook) | Xuất cả 2 cấu hình: A5 in ấn (148×210mm) & 9:16 Zalo (1080×1920px) |
| Phong cách & Dress code | Tối giản, Truyền thống đỏ-vàng, Pastel, Vintage, Sang trọng | Hiện đại thanh lịch (Kem - Vàng đồng / Đỏ rượu) + gợi ý Dress code |

### Xử lý các tình huống đặc biệt (Edge Cases)

- **Thiệp cưới hai nhà ở xa / tổ chức 2 nơi:** Tách rõ 2 khung giờ và địa điểm (Lễ gia tiên tại tư gia vs. Tiệc chiêu đãi tại nhà hàng) để khách không nhầm lẫn.
- **Gia đình có người lớn tuổi / thiếu song thân:** Điều chỉnh xưng hô tinh tế (`Bà quả phụ...`, `Gia đình...` hoặc `Thay mặt gia đình`) theo đúng phong tục vùng miền.
- **Sự kiện có trẻ nhỏ hoặc không gian giới hạn:** Thêm dòng lưu ý lịch sự ở cuối thiệp (ví dụ: *Tiệc thân mật dành cho người lớn* hoặc *Vui lòng xác nhận số lượng người đi kèm*).

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Xác định nghi thức & Xưng hô (Etiquette Alignment):**
   - **Thiệp cưới:** Phân biệt rõ *Thiệp Nhà Gái (Lễ Vu Quy)*, *Thiệp Nhà Trai (Lễ Tân Hôn / Thành Hôn)* và *Tiệc Báo Hỷ*. Đảm bảo thứ tự kính ngữ: `Trân trọng kính mời` → tên khách mời → lý do buổi lễ → tên song thân hai họ → tên cô dâu chú rể (đứng đúng vai vế bên trái/phải theo thiệp nhà trai hay nhà gái).
   - **Sinh nhật / Thôi nôi:** Tông giọng ấm áp, gần gũi; với thôi nôi/mừng thọ cần nêu rõ tên bé/cụ và lời chúc ý nghĩa.
   - **Doanh nghiệp:** Tông trang trọng, nêu rõ tên công ty, mục đích sự kiện, timeline ngắn (Check-in, Khai mạc, Tiệc tối) và thông tin liên hệ ban tổ chức.
2. **Chuẩn hóa thông tin Thời gian & Địa điểm:**
   - Với sự kiện truyền thống Việt Nam, luôn trình bày song song **Dương lịch** (ví dụ: *Chủ Nhật, 18/10/2026*) và **Âm lịch** (*tức ngày 08 tháng 09 năm Bính Ngọ*), kèm giờ *Đón khách* và *Khai tiệc* tách bạch.
   - Tích hợp khối **QR Google Maps** và **QR RSVP** (xác nhận tham dự qua Google Form/Zalo) để khách dễ thao tác trên điện thoại.
   - Nếu địa điểm nằm trong hẻm hoặc trung tâm thương mại nhiều sảnh, bổ sung ghi chú tầng/sảnh/bãi đỗ xe (1 dòng ngắn).
3. **Thiết kế Bố cục & Typography (Print vs. Digital):**
   - **Bản in (A5: 148×210mm hoặc A6: 105×148mm):** Thiết lập vùng bù xén **bleed 3mm** mỗi cạnh, vùng an toàn (safe margin) **10-12mm** tính từ mép cắt, hệ màu **CMYK 300dpi**, hạn chế chữ mảnh dưới 8pt trên nền tối. Chọn giấy mỹ thuật định lượng 250-300gsm hoặc giấy couche mờ để giữ màu sang trọng.
   - **Bản điện tử (Zalo/Story 9:16 - 1080×1920px; Facebook Feed 4:5 - 1080×1350px):** Hệ màu **RGB**, cỡ chữ tiêu đề tối thiểu 48-64px, nội dung 24-28px để đọc rõ trên màn hình điện thoại mà không cần phóng to; chừa khoảng trống trên/dưới tối thiểu 120-140px cho thanh giao diện ứng dụng.
   - **Phối font tiếng Việt:** Dùng font có đầy đủ dấu tiếng Việt mượt mà (ví dụ: *Playfair Display / Cormorant Garamond* cho tiêu đề kết hợp *Montserrat / Be Vietnam Pro* cho thông tin ngày giờ). Tránh dùng font thư pháp quá rối cho phần địa chỉ và số điện thoại.
4. **Tạo Prompt Hình Nền AI & Gợi ý Hoàn thiện:**
   - Viết prompt tiếng Anh ngắn gọn, chừa khoảng trống trung tâm (`clean negative space in center for text overlay`) để chèn chữ không bị rối.
   - Cung cấp hướng dẫn tinh chỉnh nhanh trên Canva/Figma hoặc công cụ tạo QR (chỉ định kích thước mã QR tối thiểu 2×2cm khi in để camera dễ nhận diện).

### Lỗi thường gặp cần tránh (Common Pitfalls)

- **Sai ngày Âm - Dương lịch:** Luôn nhắc người dùng tra lại lịch vạn niên trước khi chốt file in.
- **Chữ quá mảnh trên nền hoa văn:** Nếu nền có họa tiết, giảm độ đậm nền (opacity 15-25%) hoặc đặt khung bo mờ sau khối chữ.
- **QR không quét được:** Không đặt QR sát mép cắt (bleed), giữ độ tương phản cao (QR tối trên nền sáng) và kích thước tối thiểu `20×20 mm` (in) hoặc `160×160 px` (mobile).
- **Thiếu thông tin liên hệ khẩn:** Luôn có ít nhất 1 số điện thoại/Zalo của người đón khách để xử lý khi khách lạc đường.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Mỗi lần trả lời phải trình bày đủ 5 khối sau:

1. **Tóm tắt Concept & Bảng màu (Palette + Typography):**
   - Mã màu HEX (chính, phụ, nền).
   - Cặp font tiếng Việt khuyên dùng (tiêu đề + nội dung).
   - Gợi ý chất liệu giấy nếu có bản in.
2. **Nội dung chữ chuẩn (Copywriting theo từng mặt/khung):**
   - Mặt ngoài / Tiêu đề mở đầu.
   - Mặt trong / Nội dung chính (Kính mời, Thời gian Âm-Dương lịch, Địa điểm, Lời cảm tạ).
   - Khối phụ (Dress code, Timeline, RSVP, QR Google Maps).
3. **Thông số kỹ thuật xuất file (Print & Digital Specs):**
   - Bản in: A5 (`148×210mm`) hoặc A6 (`105×148mm`), bleed `3mm`, `300dpi`, hệ màu `CMYK`.
   - Bản điện tử: Zalo/Story `9:16` (`1080×1920px`) hoặc Facebook `4:5` (`1080×1350px`), hệ màu `RGB`.
4. **Prompt tạo phông nền / họa tiết AI:**
   - 1-2 prompt tối ưu bố cục có khoảng trống đặt chữ (`negative space`).
5. **Danh sách kiểm tra trước khi gửi/in (Pre-flight Checklist):**
   - Điền đúng tên khách mời, quét thử mã QR, đối chiếu thứ-ngày Dương/Âm lịch và in thử 1 bản nháp.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Trước khi bàn giao, đối chiếu với các mẫu chuẩn trong [references/templates.md](./references/templates.md) và xác nhận từng tiêu chí sau:

- [ ] Đúng nghi thức xưng hô Việt Nam (phân biệt rõ Nhà Trai/Nhà Gái nếu là thiệp cưới; có kính ngữ `Trân trọng kính mời`).
- [ ] Thời gian ghi rõ giờ đón khách/khai tiệc, đầy đủ ngày Dương lịch và Âm lịch (nếu phù hợp).
- [ ] Có khối tích hợp QR Google Maps và hướng dẫn RSVP/Dress code rõ ràng.
- [ ] Tách bạch thông số bản in (A5/A6, bleed 3mm, CMYK 300dpi) và bản điện tử (9:16 hoặc 4:5, RGB, cỡ chữ dễ đọc trên mobile).
- [ ] Prompt AI có chỉ định vùng trống (`negative space`) để chữ tiếng Việt hiển thị rõ ràng, tương phản cao.
- [ ] Không có lỗi chính tả tiếng Việt, không dùng font thiếu dấu hoặc thông tin mâu thuẫn giữa các mặt thiệp.
- [ ] Đã kiểm tra kích thước mã QR tối thiểu `20×20 mm` (in ấn) hoặc `160×160 px` (mobile) để đảm bảo quét nhạy.
- [ ] Bố cục bản điện tử chừa đủ khoảng trống trên/dưới cho thanh điều hướng của Zalo/Facebook Story.
