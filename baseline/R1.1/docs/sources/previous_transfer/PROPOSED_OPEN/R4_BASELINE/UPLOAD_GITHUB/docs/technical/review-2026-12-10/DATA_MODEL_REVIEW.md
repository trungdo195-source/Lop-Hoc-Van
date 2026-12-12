# Mô hình dữ liệu logic và toàn vẹn — chưa duyệt schema

**Trạng thái: PROPOSED — tài liệu để thẩm định; không phải phê duyệt, không thay B0.3, không tự mở GATE.**

| Thực thể ứng viên | Quan hệ và invariant cần kiểm | Nguồn |
|---|---|---|
| Student, Enrollment | ID ổn định; một đăng ký chính thức hiệu lực tại một thời điểm; giữ lịch sử | STU, B02-017/020 |
| Group, Schedule, Session, Period | kỳ theo nhóm; lịch ngoại lệ không ghi đè quá khứ; buổi hủy không tính phí | ORG, B02-010/021 |
| Attendance, AttendanceEvent | một trạng thái chính thức HS/ca; nhiều event có audit; sửa riêng; pending không phải confirmed | ATT, B02-002/015 |
| MakeupEntitlement, MakeupUse | tham chiếu buổi gốc và buổi thực tế; dùng một lần, không hoàn trùng | MU, LC-006 |
| Transfer | hiệu lực, nhóm gốc/đích, cùng khối; chuyển+điểm danh atomic khi có mặt | TR, B02-018/020 |
| Obligation | HS/nhóm/kỳ; snapshot mức phí/số buổi; kỳ đầu exact; không tạo trước nhập học | FEE, LC-005 |
| ReceiptOfFunds, PaymentComponent | thực nhận TM/CK tách; không ghi trùng; correction liên kết gốc | FEE, B02-009/011/012 |
| Allocation, AdvanceBalance | không vượt nợ/tiền nhận; cấn đúng kỳ đích khi đủ căn cứ; không sinh thực nhận/phiếu mới | FEE-003/004, B02-006/013 |
| ReceiptDocument | một phiếu P1 mỗi khoản thực nhận, lịch sử immutable theo quy tắc sửa sai | REC |
| RefundEntitlement, Offset, Disbursement | H/K/R/U tách; cùng phần không vừa cấn vừa chi; khóa kỳ | LC, B02-008/026 |
| Lesson, Assessment | nội dung buổi, điểm 0 khác null; không suy diễn chuyên cần/nợ | LEARN |
| User, Role, Permission, AuditEvent | quyền server theo hành động/phạm vi; actor, lý do, trước/sau | RBAC, B02-004 |
| ImportBatch, Notification, SyncOperation | preview/version, operation ID, retry, trạng thái, bảo toàn lịch sử | DX, NT, B02-002/011/025 |
Tên bảng/cột, kiểu ID, index, khóa duy nhất/constraint/exclusion, isolation level và migration còn đề xuất. Đề nghị reviewer mô hình hóa transaction, khóa concurrent, FK, kiểm retry sau commit mất phản hồi, kiểm time zone và boundary. Không dùng float tiền. EXACT với cấu hình tạo phân số dưới 1đ chưa có quy định: OPEN mới đề nghị rà soát, không tự làm tròn. Không coi mã định danh HS/QR là thông tin xác thực. Cần thiết kế retention, audit và quyền xem/sửa ảnh. Không đưa PII vào log/test.
