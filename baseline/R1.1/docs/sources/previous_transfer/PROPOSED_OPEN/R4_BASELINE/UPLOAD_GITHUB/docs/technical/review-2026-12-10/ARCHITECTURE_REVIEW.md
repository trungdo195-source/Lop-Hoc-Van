# Kiến trúc và hợp đồng tích hợp — đề xuất thẩm định

**Trạng thái: PROPOSED — tài liệu để thẩm định; không phải phê duyệt, không thay B0.3, không tự mở GATE.**

## Nguồn và giới hạn
DEC-AUD-01 greenfield, không kế thừa Rust. A-01 A được ghi lại trong trích yếu V04: TypeScript, React/Vite, Node.js, PostgreSQL, modular monolith, PWA/IndexedDB; chưa có nguyên bản phê duyệt trong gói. Không chốt framework/phiên bản, schema hoặc API từ bản này. Đối chiếu OPEN-STACK. Codex Cloud dev/test, GitHub private code, staging/production tách riêng.
## Ranh giới module ứng viên
Identity/RBAC; Student/enrollment; Schedule/session/period; Attendance/sync; Makeup/transfer; Finance/ledger/receipt; Refund/close; Learning; Import/export; Notifications; Audit/operations. Một backend kiểm quyền và giao dịch; UI không có quyền ghi DB trực tiếp. Scheduler thông báo theo Asia/Ho_Chi_Minh, idempotent theo nhóm/ngày/người. Không microservice hoặc API AI mới mặc định.
## API hợp đồng cần review (không phải route đã duyệt)
Mỗi command có actor, scope, operation ID, version dự kiến, thời gian client/server, dữ liệu cần thiết, kết quả xác nhận/chờ/đối chiếu; kiểm quyền và khóa tại server. Query phân biệt dữ liệu chính thức và pending. Mã lỗi rõ: không quyền, stale version, khóa kỳ, validation, duplicate/retry, conflict. Không tiết lộ hồ sơ ngoài phạm vi trong lỗi. Các transaction chuyển nhóm+điểm danh, nhận tiền+phân bổ+phiếu, cấn/hoàn và chốt kỳ phải có invariant và kiểm thử rollback. Không tự áp dụng chính sách OPEN.
## Review
Xác minh concurrency, idempotency, session isolation, auth/CSRF/XSS/injection, timezone, dependency pinning, migration, rollback/restore, logging tối thiểu, CI. Kiểm khả năng host DB bền và dự toán 100–300k/tháng không gồm các mục loại trừ B0.3. Đề xuất ADR ghi lựa chọn/alternatives/ảnh hưởng/nguồn/Owner approval; không tự khóa stack.
