# Kiểm thử giao diện bổ sung — NOT RUN

**Trạng thái: PROPOSED — tài liệu để thẩm định; không phải phê duyệt, không thay B0.3, không tự mở GATE.**

Các mã UI-REV-T01…T12 là đề xuất kiểm thử bổ sung, không thay mã TC gốc. Mọi dòng NOT RUN.
| Mã | Nguồn | Thao tác và kết quả mong đợi |
|---|---|---|
| UI-REV-T01 | REQ-UI-001 | 360–1440px và zoom 200%; không tràn ngang, nội dung và nút truy cập được |
| UI-REV-T02 | REQ-ATT-005/006 | Chưa đến mặc định; đúng thứ tự tiếng Việt; phản hồi xanh 1,2 giây không chặn; giữ scroll |
| UI-REV-T03 | REQ-ATT-007/008, CARD-002 | Trùng tên đúng nhóm/tab; ký hiệu đúng hình/màu; quét lặp không tăng sĩ số |
| UI-REV-T04 | REQ-ATT-009 | 5/10 lượt gần nhất có giờ, nhóm gốc/thực tế, học phí; thu tại dòng |
| UI-REV-T05 | REQ-B02-002/015 | Offline/reload/đóng ca; hiển thị chờ, không xác nhận server giả |
| UI-REV-T06 | REQ-FEE-003/006, B02-005/013 | Phân bổ 2 kỳ, chỉnh hợp lệ, không vượt tiền; kỳ đủ không nhãn quá hạn |
| UI-REV-T07 | REQ-FEE-005, B02-011/012 | CK chưa xác nhận và khoản offline không ra phiếu chính thức; TM/CK tách rõ |
| UI-REV-T08 | REQ-REC-001/002 | Phiếu P1 có thông tin gốc; xem/in lại không tạo thu; A5 OPEN |
| UI-REV-T09 | REQ-STU-001/003, B02-017 | Đăng ký và HS trùng tên/quay lại; không tự gộp |
| UI-REV-T10 | REQ-RBAC-001–003, B02-004 | Gọi URL/API trái quyền bị từ chối; quyền mẹ vợ đúng phạm vi |
| UI-REV-T11 | REQ-DX-002, LEARN-002 | Preview lỗi; ô trống giữ nguyên, 0 hợp lệ; xung đột không ghi đè |
| UI-REV-T12 | UI đề xuất | Tab/focus, keyboard, screen reader, tương phản, nút cảm ứng và lỗi có nhãn |
Bằng chứng: viewport, thiết bị/OS/browser, build SHA, dữ liệu giả, bước tái hiện, expected/actual, ảnh/trace và API/DB assertion nếu liên quan. Không tuyên bố PASS nếu chỉ xem prototype.
