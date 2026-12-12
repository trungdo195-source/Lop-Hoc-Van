# Thẩm định UI/UX trên 20 màn hình và luồng

Đối chiếu tĩnh SCREEN_INVENTORY.md:7–30, MASTER:15–42, UI_UX_MASTER_SPEC.md:5–56, DESIGN_SYSTEM.md:5–22, RESPONSIVE_RULES.md:5–11, UI_ACCEPTANCE_TESTS.md:5–20 và UI_PROTOTYPE.html:1. Demo có UIR-02, 03, 05, 11. Thiết bị thật chưa được sử dụng. Tất cả đề xuất dưới đây cần đối chiếu nguồn gốc và quyền theo lát.

| UIR và dòng SCREEN_INVENTORY | Màn hình | Vấn đề và đề xuất theo luồng | REVIEW |
|---|---|---|---|
| 01 / 7 | Tài khoản | Thiếu quyền theo hành động/phạm vi, hết phiên và thu hồi. Cho xem trước quyền hiệu lực, kiểm URL/API, nhật ký thay đổi, quản trị ngang quyền. | 021, 023, 035 |
| 02 / 8 | Tổng quan | Demo chỉ số giả và nhắc mẫu. Tách chính thức/chờ và ưu tiên việc cần làm, ẩn số tiền theo quyền, xác nhận ca đang chọn trên điện thoại. | 024, 030, 035 |
| 03 / 9 | Điểm danh | Giữ V2.2 A, Chưa đến mặc định, tìm/quét, lọc trùng, phản hồi dòng 1,2 giây không chặn, 5/10 nhật ký đủ giờ/nhóm/tiền. Bố cục cuộn ổn định, có sửa riêng sau đóng. | 009, 031, 034 |
| 04 / 10 | Đăng ký nhanh | Nhóm điền sẵn từ ca, ba trường bắt buộc trong năm trường, hai hành động rõ, giữ ID khi quay lại, lỗi lưu/điểm danh không tạo hồ sơ đôi. | 007, 025, 033 |
| 05 / 11 | Hồ sơ | Demo tĩnh một HS. Hiển thị trạng thái hiệu lực và timeline nhóm, dễ nhận diện tên/ID, tách thay đổi hồ sơ và nghiệp vụ tiền/nhóm. | 007, 011, 035 |
| 06 / 12 | Thẻ | Dấu 01 tròn #0055C7, 02 vuông #7825B5, 03 lục giác #665019, trắng, chỉ trùng họ tên. QR và barcode theo nguồn, luôn có tìm tay, phối hợp test thẻ với màn. | 006, 033 |
| 07 / 13 | Lịch | Preview phạm vi sửa một/tương lai/toàn bộ chưa diễn ra, cảnh báo phòng/ca trùng, phân biệt hủy/thay/tăng cường và sức chứa. | 008, 013, 043 |
| 08 / 14 | Kỳ | Hiện nhóm, buổi có phí, điều kiện khóa, lịch song song, lý do chặn và xác nhận Không mở. Phân biệt nhắc mở và tạo kỳ. | 010, 013, 017, 020, 030 |
| 09 / 15 | Học bù | Chọn quyền gốc theo buổi/bài, thử lại chỉ một ghi, cảnh báo khác bài, khóa khác khối/đã dùng/hoàn, giữ số thực tế. | 010, 043 |
| 10 / 16 | Chuyển nhóm | Đặt hiệu lực rõ và preview nợ, kỳ, nhóm, quyền bù và sĩ số. Hiển thị kết quả đồng thời chuyển+điểm danh; không tự dời nợ. | 011, 025 |
| 11 / 17 | Thu học phí | Giữ A+ một màn, danh tính HS và kỳ cố định trong tầm nhìn, nhãn Học phí còn phải đóng, chỉnh Lần này đóng, tổng nhận và phân bổ, TM/CK rõ, CK xác nhận theo khoản. | 018, 032, 042 |
| 12 / 18 | Công nợ/đối chiếu | Tách nhận trước/dư/thiếu đích, ẩn dòng 0, xem trước correction gốc/chỉnh/kỳ, trạng thái hóa đối chiếu có người phụ trách. | 016–017, 037 |
| 13 / 19 | Phiếu | Giữ P1 một phiếu cho một khoản thực nhận, chi tiết các kỳ và thành phần, xem/in lại độc lập. Pending/CK chưa nhận không có phiếu chính thức. | 006, 016, 032, 037 |
| 14 / 20 | Hoàn/cấn | Hiện buổi đủ điều kiện và lý do loại, quyền lợi/đã cấn/đã chi/còn lại, chặn OPEN và phân biệt duyệt/chi. | 010, 014–015, 019, 040 |
| 15 / 21 | Hàng đợi | Cần trạng thái lỗi chưa lưu, tạm đã lưu, đang gửi, chính thức, cần xử lý, khóa quyền/kỳ. Số pending đặt ở vị trí thấy khi bàn phím mở, có chi tiết và chủ xử lý. | 009, 018, 021–022 |
| 16 / 22 | Học tập | Hiện thang/mã bài và điểm trống khác 0, preview sửa nhóm người, phân biệt đến lớp và bù đủ nội dung. | 029 |
| 17 / 23 | Excel | Ô trống giữ nguyên, 0 hợp lệ, lỗi dòng/cột, so sánh trước/sau, dữ liệu stale và chính sách batch rõ, xuất theo quyền. | 028 |
| 18 / 24 | Thông báo | Hiện đối tượng/kênh, số đã gửi/trạng thái, nháp Zalo thủ công và kiểm lại công nợ, nhắc mở kỳ trong app dừng khi quyết định. | 020, 030 |
| 19 / 25 | Báo cáo | Tách tiền mặt/CK, nhận trước, dư, pending, điều chỉnh và thời kỳ tổng hợp, tránh ghép nợ vào phiếu học tập. | 029, 037 |
| 20 / 26 | Cấu hình / audit / phục hồi | Có scope quyền, trạng thái backup/restore và chỉ số khôi phục, audit không lộ PII, giới hạn thao tác nguy hiểm, trợ giúp khi mất mạng. | 023–027 |

## Thiết bị và tốc độ thao tác

| Thiết bị | Đánh giá tĩnh | Bằng chứng cần đo |
|---|---|---|
| Máy tính | Hai cột thuận tiện nếu không thay focus sau mỗi thao tác. Demo render lại danh sách, thiếu luồng scan thật và quay lại nguyên vị trí sau thu. | Windows desktop, thực hiện tìm/quét, hai lượt liên tiếp, thu tại dòng, quay lại, in lại. Ghi số thao tác, thời gian, focus và tỷ lệ nhầm HS. |
| iPad | CSS chuyển một cột dưới hoặc bằng 760px còn 768/820px vẫn hai cột. Dự thảo cho thu gọn nhật ký. Cần thử dọc/ngang, bàn phím và nhiều vùng cuộn. | Safari thật, cả trong trình duyệt và chế độ được chọn, 44×44 là mục tiêu, máy scan, xoay, nhập nhanh và offline. |
| Điện thoại | Một cột hợp lý cho điểm danh nhanh. Số tiền, tên kỳ, học sinh, lỗi, chờ đồng bộ và nút xác nhận cần giữ dễ thấy. | 360/390px, thiết bị thật iOS/Android theo nguồn, zoom 200%, phím/bàn phím ảo, screen reader, thử sai màu và mất mạng. |

Đề xuất đo theo 10 thao tác điểm danh liên tiếp trong 70 hồ sơ giả, gồm hai tên trùng, một ca bù lệch bài, một lượt sửa sau đóng và một khoản thu kết hợp. Tách thời gian thao tác chủ động và chờ mạng. Báo cáo số thao tác, thời gian trung vị và chậm nhất, lỗi, thao tác quay lại và mất vị trí. Chưa đủ căn cứ đặt ngưỡng bắt buộc hoặc công bố tốc độ. Không thêm popup sau điểm danh. Giữ phản hồi không chặn, chữ/icon trạng thái, focus nhìn thấy, kiểm tương phản và trạng thái theo quyền.
