# Design System — token và component đề xuất

**Trạng thái: PROPOSED — tài liệu để thẩm định; không phải phê duyệt, không thay B0.3, không tự mở GATE.**

## Token dự thảo
| Token | Giá trị đề xuất | Lưu ý |
|---|---|---|
| Brand | #2563EB | chưa duyệt |
| Text / nền / surface | #0F172A / #F1F5F9 / #FFFFFF | đo tương phản thực tế |
| Muted / border | #475569 / #CBD5E1 | không dùng màu nhạt làm chữ nhỏ |
| Success / warning / error | #047857 / #92400E / #B91C1C | kèm chữ/icon, không chỉ dựa màu |
| Font | Be Vietnam Pro hoặc system sans-serif | thử dấu Việt, không bắt buộc tải font ngoài |
| Scale | 12/14/16/20/24/32 px | 16px mặc định form mobile |
| Space / radius | 4/8/12/16/24/32 px; 8/12 px | đồng nhất |
| Hit target | 44×44 px mục tiêu cảm ứng | kiểm trên iPad thật |
| Icon | outline 1 bộ | nhãn rõ với thao tác quan trọng |
## Token nghiệp vụ không được đổi
REQ-CARD-002: 01 tròn #0055C7, 02 vuông #7825B5, 03 lục giác #665019, chữ trắng. Chỉ trùng họ tên mới có ký hiệu; không gộp theo tên. REQ-ATT-006 phản hồi xanh 1,2 giây. Không dùng token brand ghi đè màu định danh.
## Component
App shell/sidebar, điều hướng mobile, card chỉ số, bảng, danh sách cuộn, chip trạng thái kèm chữ, ô tìm/quét, nút chính/phụ/nguy hiểm, form tiền VND không dùng số thực nhị phân, field lỗi, dialog xác nhận tài chính, panel nhật ký, banner offline, hàng đợi đồng bộ, print view phiếu thu. Mỗi component có keyboard focus, disabled/loading, lỗi và empty state. Dark mode là OPEN, ưu tiên light trước; không giả định đã duyệt thư viện UI.
## Kiểm tra
Tương phản mục tiêu WCAG AA (đề xuất kiểm thử, không phải tuyên bố đạt), zoom 200%, focus nhìn thấy, tab order, screen reader, sắc thái trạng thái và biểu tượng trùng tên; kích thước thẻ/phiếu in A5 vẫn OPEN.
