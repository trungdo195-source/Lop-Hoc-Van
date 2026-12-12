# Offline, bảo mật và vận hành — các kịch bản bắt buộc rà soát

**Trạng thái: PROPOSED — tài liệu để thẩm định; không phải phê duyệt, không thay B0.3, không tự mở GATE.**

## Nguồn
REQ-B02-002/011/015, ATT-001–009, RBAC-001–003, B02-004, GOV-004; G1-01–04, SEC-C01–08 cần nguồn nguyên văn. Không tự áp dụng thông số chưa có chứng cứ.
## Thiết kế ứng viên
Local queue IndexedDB theo thiết bị/tài khoản/ca, operation ID ổn định qua reload, pending/confirmed/conflict phân biệt; server revalidate quyền, kỳ, phiên bản, thời gian, điều kiện ghi; retry idempotent; không tự ghi đè sửa tay, không tự gán ca hủy/đổi. Cache tối thiểu, logout/thu hồi quyền, giới hạn thời gian offline cần đối chiếu quyết định G1. Không coi lưu trình duyệt là backup.
## Kịch bản kiểm
Ba thiết bị thật, 6 thứ tự gửi, một online/hai offline đổi vai, mất phản hồi sau commit, reload, storage đầy, hết quyền, tài khoản khác, giờ thiết bị sai, đúng mốc 18:45, sửa tay, ca hủy, trùng scan, trùng thu, cùng số tiền hợp lệ khác giao dịch, xung đột kỳ/nhóm, dữ liệu pending chưa vào doanh thu. Kiểm không lộ dữ liệu qua cache, log, URL, exports, ảnh, notification, backup.
## Kiểm soát phát hành
HTTPS, xác thực, password/session, CSRF/XSS/injection, least privilege, audit, secret scanning, CI, kiểm migration/rollback, backup hằng ngày bản sao tách biệt, restore hằng tháng theo DEC-AUD-12; RPO/RTO và retention cần nguồn duyệt. Kiểm pháp lý dữ liệu trẻ em với chuyên gia; không coi bản này là tư vấn pháp lý. Chỉ dữ liệu giả trong cloud. Không P0/P1, mốc kiểm toán độc lập và Owner quyết định trước dữ liệu thật.
