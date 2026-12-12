# UI/UX — đặc tả tổng thể

**Trạng thái: PROPOSED — tài liệu để thẩm định; không phải phê duyệt, không thay B0.3, không tự mở GATE.**

## Mục tiêu
Adaptive Hybrid: desktop quản trị, tablet vận hành cảm ứng, điện thoại thao tác nhanh. Đây là phương án C đề xuất, chưa được Owner duyệt. Không thay đổi chức năng, quyền, công thức hoặc thời điểm nghiệp vụ để vừa UI. Màn hình gốc V2.2, A+ V6.3, P1 chưa khôi phục hình ảnh; dưới đây là yêu cầu văn bản gốc.
## Nguồn nguyên văn bắt buộc
### ATT — Dashboard V2.2 A; thời gian điểm danh và góp ý QC2
Căn cứ: SRC-17, SRC-12, SRC-14, CHAT-02. Trạng thái nguồn: Đã duyệt hướng, mốc giờ theo tổng hợp.

- **REQ-ATT-001** — Cửa sổ điểm danh đóng 15 phút trước giờ tan học. 9A mở 17:00, bắt đầu 17:30, mốc giữa 18:00, đóng 18:45, kết thúc 19:00; 9B tương ứng 19:00/19:30/20:00/20:45/21:00. Quy tắc chốt vắng/sửa riêng: REQ-B02-015.
- **REQ-ATT-002** — Đi trễ chỉ khi quá 15 phút kể từ bắt đầu ca thực tế.
- **REQ-ATT-003** — Phân biệt ca chính thức đến giờ đóng và đóng màn hình thao tác. Không dùng việc đóng màn hình để kết luận vắng. Sửa sót sau đóng theo REQ-B02-015, không cần mở lại toàn bộ ca.
- **REQ-ATT-004** — Chuyên cần có đúng giờ, trễ, nghỉ có phép có lý do/xác nhận, nghỉ không phép; buổi hủy riêng.
- **REQ-ATT-005** — Mặc định Chưa đến, sắp theo tên gọi tiếng Việt rồi họ tên và ID; Tất cả chưa đến trước.
- **REQ-ATT-006** — Danh sách cuộn riêng, giữ vị trí; phản hồi xanh 1,2 giây không chặn thao tác, sau đó chuyển dòng khỏi Chưa đến.
- **REQ-ATT-007** — Lọc trùng tên chỉ trong nhóm và tab đang chọn; ngoài nhóm chỉ xuất hiện khi chủ động tìm tên/mã hoặc quét.
- **REQ-ATT-008** — Quét mã và tìm tay cùng luồng; đúng nhóm tự điểm danh, không tăng sĩ số khi quét lại.
- **REQ-ATT-009** — 5/10 lượt vừa đến có giờ, nhóm gốc/thực tế, học phí; thu tại dòng; trạng thái điểm danh và học phí độc lập.

### CARD — CARD-01; nhận diện V2.2 A
Căn cứ: SRC-17, SRC-31, SRC-14. Trạng thái nguồn: Đã duyệt hướng; kỹ thuật thẻ còn mở.

- **REQ-CARD-001** — Mã HS lâu dài, thẻ có họ tên, nhóm, mã HS, QR và barcode; ảnh nếu có; không bắt buộc thẻ để điểm danh.
- **REQ-CARD-002** — Chỉ trùng họ tên mới có ký hiệu; 01 tròn #0055C7, 02 vuông #7825B5, 03 lục giác #665019, chữ trắng; đồng nhất thẻ/màn hình; không gộp theo tên.

### FEE — 01.07.35, .36 A + CR-001, .38 A, .39 A, .40 A; A+ V6.3 A
Căn cứ: SRC-01, SRC-04, SRC-21, SRC-14. Trạng thái nguồn: Đã duyệt giới hạn; .35/.36/.38/.39 cần truy bản gốc.

- **REQ-FEE-001** — Thu trọn gói theo kỳ; hạn cuối kỳ, kỳ mới thu từ buổi cuối kỳ cũ; sang kỳ mới theo dõi cả hai nghĩa vụ; báo từ buổi 4 còn hạn/quá hạn.
- **REQ-FEE-002** — HS mới giữa kỳ tính nghĩa vụ kỳ đầu theo số buổi đủ điều kiện; kỳ sau trọn gói; trước lần có mặt không tự tạo nghĩa vụ từ dự kiến.
- **REQ-FEE-003** — Luồng phân bổ trực tiếp nhiều nhất 2 kỳ liên tiếp cùng HS/nhóm có nghĩa vụ xác lập; gợi ý kỳ trước trước, cho chỉnh, không vượt nợ hay tiền nhận. Tiền trả trước theo kỳ đích xử lý riêng tại REQ-B02-006.
- **REQ-FEE-004** — Nộp dư lưu riêng, không tự chuyển kỳ; áp dụng dư chỉ cho kỳ kế trực tiếp đúng HS/nhóm có nghĩa vụ, cần xác nhận; không tạo tiền thực nhận mới.
- **REQ-FEE-005** — TM, CK, TM/CK; chỉ nhập CK đã xác nhận thực nhận; ảnh tùy chọn không thay xác nhận; không tự xác minh ngân hàng.
- **REQ-FEE-006** — Một màn hình A+ V6.3, nhãn Học phí còn phải đóng, chỉnh Lần này đóng từng kỳ, tên kỳ và ngày khi biết; không lẫn dự kiến với số thực nhận.
- **REQ-FEE-007** — Không thu trùng khi gửi lại/bấm nhiều lần; cho phép một kỳ đóng nhiều lần theo REQ-B02-005, giữ lịch sử và không tự ghi qua khóa kỳ.

### REC — P1 A; thuật ngữ C; phản hồi phiếu thu QC4
Căn cứ: SRC-20, SRC-21, SRC-04, SRC-47, CHAT-03. Trạng thái nguồn: P1 đã duyệt; yêu cầu in/chi tiết; A5 là lựa chọn thử, chưa duyệt.

- **REQ-REC-001** — P1 một phiếu chung cho một khoản thực nhận, chi tiết từng kỳ; họ tên, nhóm đăng ký, ngày thu, kỳ/thời gian, phương thức/từng thành phần, tổng thực nhận.
- **REQ-REC-002** — Phiếu phải có thông tin cụ thể và nút in; xem/in lại không phát sinh khoản thu; dữ liệu lịch sử thiếu không bịa chứng từ.

### UI — Dashboard V2.2 A; góp ý mobile QC3/QC4
Căn cứ: SRC-17, SRC-14, CHAT-03. Trạng thái nguồn: Hướng duyệt; token thiết kế chưa chốt toàn bộ.

- **REQ-UI-001** — Desktop/tablet danh sách chính + nhật ký phụ; mobile xếp dọc/thu gọn; không tràn ngang; nút gọn, giữ nhận diện khi cuộn; TEST tách luồng vận hành.
- **REQ-UI-002** — Góp ý thu phí: dùng từ dễ hiểu, không hiện tiền dư/nhận trước 0, không nhãn quá hạn cho kỳ đã đủ; không thêm popup sau điểm danh.
## Luồng thao tác đề xuất để review
- Điểm danh: chọn ca → tải danh sách và quyền → tìm/quét → xác minh nhóm/quyền bù → phản hồi xanh 1,2 giây nếu hợp lệ → cập nhật danh sách và nhật ký độc lập. Khi offline ghi chờ đồng bộ, không báo đã xác nhận server. Sau đóng ca sửa riêng theo quyền, có lý do.
- Thu phí: chọn HS → nghĩa vụ từng kỳ → nhập Lần này đóng → chọn TM/CK/kết hợp → đối chiếu số tiền/phân bổ → xác nhận thực nhận → phiếu chung P1. Offline chỉ tạm; chưa vào doanh thu chính thức. Không tự xác nhận ảnh CK.
- Hồ sơ: tên/ID/nhóm hiệu lực; tab lịch sử học, chuyên cần, phí, học tập; sửa trường thông tin tại nguồn, thay đổi nghiệp vụ qua luồng riêng.
- Tổng quan: lịch, việc cần làm, dữ liệu chính thức và chờ đồng bộ tách riêng. Chỉ hiện tài chính theo quyền. Không dùng số liệu giả trong production.
- Mọi form có trạng thái trống, đang tải, lỗi, thành công, mất mạng, hết quyền, xung đột, khóa kỳ. Không popup thừa sau điểm danh; thao tác tài chính quan trọng cần xác nhận.
## Câu hỏi thẩm định
Thử 60–70 HS/ca (không phải giới hạn pháp lý); tìm hai HS trùng họ tên, thao tác bằng iPad và điện thoại, kiểm khả năng đọc chữ, lỗi scan, quay lại form sau lỗi, chồng ca, không phân quyền bằng ẩn nút. Đối chiếu UIR-01–20, TC gốc và thiết kế gốc còn thiếu.
