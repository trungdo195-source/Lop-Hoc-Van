# Kiến trúc, dữ liệu, bảo mật, offline và vận hành

## Căn cứ kiến trúc

| Chủ đề | Kết luận thẩm định |
|---|---|
| Greenfield và Rust | DEC-AUD-01 trong 02_SOURCE_AND_DECISIONS.md:17,48 ghi greenfield, không kế thừa Rust. Không lấy checkpoint cũ làm starter tự động. Cần đối chiếu sổ gốc khi cấp quyền. |
| Stack ứng viên | TypeScript, React/Vite, Node.js, PostgreSQL, modular monolith, PWA/IndexedDB chỉ có ghi lại từ V04 ở 02_SOURCE_AND_DECISIONS.md:49 và ARCHITECTURE_REVIEW.md:6. Hướng này phù hợp về mặt thiết kế để gộp transaction đơn hệ thống, đợi chứng cứ A-01. Framework, phiên bản, thư viện và provider chưa được chốt. |
| Kiến trúc và phát triển | Backend một ranh giới ghi DB, modules Identity/RBAC, học sinh, lịch/kỳ, attendance/sync, học bù/chuyển, tài chính, học tập, Excel, thông báo, audit. Mở rộng theo module, ứng dụng nội bộ một lớp. Dùng nhu cầu tải thực tế từ mẫu giả trước khi tăng dịch vụ. Không đưa Supervisor, cổng PH, SaaS hay ngân hàng tự động vào lát. |
| Hiệu năng | Fixture 60–70 em mỗi ca, năm nhóm và ba máy song song để đo, không dùng các số này làm hạn an toàn. Đo truy vấn danh sách/tra cứu/nhật ký 5–10, khóa đồng thời, thời gian đồng bộ backlog, tệp Excel lớn và job 09:00. Index theo HS/ca, nhóm/kỳ, nguồn tiền và phiên bản sau khi có model. |

## Các giao dịch cần có hợp đồng

| Giao dịch | Khóa nghiệp vụ và đầu ra cần kiểm |
|---|---|
| Enrollment/Transfer/Attendance | ID HS ổn định, khoảng hiệu lực chính thức không chồng, nhóm/ca/buổi/kỳ riêng. Chuyển+điểm danh lúc có mặt commit đồng thời, kết thúc khoảng cũ và mở khoảng mới. Cấm viết lại nhóm lịch sử. Một trạng thái chính thức HS/ca, nhiều event audit. |
| Học bù, hoàn, đóng kỳ | Bản ghi quyền buổi gốc chung và khóa nhất quán. Đối chiếu trạng thái buổi gốc, cùng khối, khóa, sức chứa, quyền hoàn và lượt thực tế trước commit. Nếu dùng giới hạn cứng, xử lý quy trình vào phòng khi offline. |
| Thu, chứng từ, điều chỉnh | Một giao dịch xác nhận ghi số thực nhận, thành phần, phân bổ, dư/nhận trước và định danh phiếu cùng commit. Xem/in lại đọc snapshot. Tách append-only correction và chi thực. Xác nhận số dư nguồn/đích trong giao dịch, cùng khóa với khóa kỳ. |
| Sync | Operation ID ổn định gắn phạm vi đã xác thực, digest payload và kết quả commit, có case cùng ID khác payload. Khóa nghiệp vụ thứ hai chặn hai thiết bị ghi cùng lần nhận hoặc người/buổi. Phạm vi xác định từ session server. Phân biệt retry an toàn, stale, mâu thuẫn, chưa có quyền, đã khóa, pending và thành công. |
| Import và scheduler | Import batch định danh phiên bản mẫu và đích, revalidate trước commit, có kết quả theo chính sách nguyên lô/từng phần. Job nhắc theo nhóm/kỳ/người/ngày/sự kiện, revalidate trước tạo bản gửi. Tác dụng bên ngoài thực hiện sau commit, theo dõi lỗi/gửi trùng. |

Mô hình dữ liệu ứng viên cần bổ sung Student, Enrollment theo hiệu lực, Group, Schedule, Session, Period, AttendanceEvent, MakeupEntitlement theo buổi gốc, Transfer, Obligation snapshot, ReceiptOfFunds với PaymentComponent, Allocation, dư và nhận trước tách, ReceiptDocument, RefundEntitlement/Offset/Disbursement, Lesson/Assessment, User/Role/Permission, AuditEvent, ImportBatch, Notification và SyncOperation. Ưu tiên FK, ràng buộc duy nhất, khóa khoảng hiệu lực và transaction số tiền. Nếu PostgreSQL được xác nhận, kiểm hành vi mức cô lập, revalidation và retry trên DB thật dùng fixture giả. [PostgreSQL Transaction Isolation](https://www.postgresql.org/docs/current/transaction-iso.html)

## Điểm danh offline và bảo mật

```mermaid
flowchart TD
  A["Ghi thao tác trên thiết bị"] --> B{"Lưu tạm thành công?"}
  B -- "Không" --> C["Báo lỗi và dùng dự phòng"]
  B -- "Có" --> D["Chờ đồng bộ"]
  D --> E{"Máy chủ kiểm quyền, phiên bản và kỳ"}
  E -- "Hợp lệ" --> F["Xác nhận chính thức"]
  E -- "Mâu thuẫn" --> G["Chờ đối chiếu"]
```

Sơ đồ là phương án thẩm định. Cần Owner duyệt phạm vi offline, thời gian đối chiếu, điều kiện thu hồi, quy tắc cache và fallback. Thiết bị mất mạng chưa thể biết quyền bị thu hồi. Kiểm tải roster tối thiểu, khóa theo người/thiết bị/ca, hết hạn, logout, đổi tài khoản, thu hồi, chế độ private, quota đầy, Safari iPad và điện thoại thật. Kiểm mọi thứ tự gửi của ba máy, mất phản hồi sau commit, đổi ca hoặc lịch, server time và sửa cá nhân. WebKit ghi rõ quota và điều kiện dọn dữ liệu lưu cục bộ, bao gồm IndexedDB. [WebKit Storage Policy](https://webkit.org/blog/14403/updates-to-storage-policy/)

Ma trận RBAC cần quyền theo tài nguyên và hành động, khởi tạo người dùng do quản trị, xác thực phiên, thu hồi phiên, cấp lại tài khoản, bảo vệ thao tác tiếp cận dữ liệu nhạy cảm, giới hạn phạm vi file/ảnh CK/export, kiểm quyền ngay tại server. Mẹ vợ xem tổng doanh thu và sửa nhập nhầm theo REQ-B02-004, có audit và giới hạn kỳ. Quyền phê duyệt nghỉ phép/hoàn/chi và mở khóa giữ OPEN. QR/barcode chỉ là nhận diện. Quản lý log, secrets và backup theo nguyên tắc dữ liệu tối thiểu, phân loại, thời hạn lưu và quyền truy cập được duyệt. Dùng test phòng thủ có dữ liệu giả, kiểm yêu cầu trái quyền bị từ chối và audit phù hợp.

Nguồn pháp lý để người phụ trách xác định nghĩa vụ áp dụng gồm Luật 91/2025/QH15 và Nghị định 356/2025/NĐ-CP cho dữ liệu cá nhân, Thông tư 29/2024/TT-BGDĐT cùng sửa đổi 19/2026/TT-BGDĐT cho dạy thêm. Cuộc rà soát này chưa xác minh hồ sơ đủ điều kiện pháp lý, giấy tờ hoạt động, vị trí lưu trữ hoặc sức chứa. Cần Owner xác nhận thông tin với người có chuyên môn trước dữ liệu thật. [Luật 91/2025/QH15](https://vanban.chinhphu.vn/?docid=214590&pageid=27160) · [Nghị định 356/2025/NĐ-CP](https://vanban.chinhphu.vn/?docid=216387&pageid=27160) · [Thông tư 29/2024](https://vanban.chinhphu.vn/?docid=212362&pageid=27160) · [Thông tư 19/2026](https://vanban.chinhphu.vn/?docid=217679&pageid=27160)

## Triển khai và vận hành

| Mốc | Điều kiện và bằng chứng |
|---|---|
| Codex Cloud và GitHub | Tài liệu OpenAI có luồng Cloud Environments hiện hành và legacy riêng. Hướng dẫn dùng đúng luồng của workspace. Xác minh quyền app GitHub/repo private, nhánh và commit, AGENTS, lưu log build/test, PR khi được cấp quyền. Pin dependency và chỉ cho mạng dev/test cần thiết. Không dùng secrets production, kiểm diff và người review. [Cloud Environments](https://learn.chatgpt.com/docs/environments/cloud-environments) · [Codex Cloud Legacy](https://learn.chatgpt.com/docs/environments/cloud-environment) |
| Staging | Cấu hình và DB/tệp giả riêng, TLS và access giới hạn, healthcheck, scheduler 09:00, kiểm thiết bị và rollback. Quyền staging riêng, kiểm deployment có liên kết commit và baseline. |
| Production | Hosting, DB và lưu trữ bền tách khỏi Codex/GitHub. Tách quyền vận hành, cảnh báo khi DB/Scheduler/backup lỗi, xử lý mất thiết bị, audit và sau sự cố. Hạn routing dùng dữ liệu thật sau cổng riêng. |
| Ngân sách | B0.3:186 mục tiêu 100–300k VND/tháng cho hosting, DB, lưu trữ. Lập bảng gồm staging, TLS, backup tách biệt, log/traffic, scheduler, thuế hoặc phí vượt hạn nếu có. ChatGPT/Codex, thiết bị, tên miền, dịch vụ ngoài nằm ngoài mục tiêu đã nêu. Chưa có báo giá hay kết luận gói nào đạt. |
| Backup/restore | Đối chiếu DEC-AUD-12: sao lưu hằng ngày, bản sao tách biệt, diễn tập hằng tháng; RPO là lượng dữ liệu tối đa có thể mất, RTO là thời gian khôi phục mục tiêu. Con số 24 giờ cần nguồn duyệt. Đo trên bản phục hồi cô lập và kiểm số dư/tổng TM–CK, phiếu, lượt, tài khoản/quyền và queue. |
| Migration/rollback | Diễn tập đối với DB test cũ/mới và queue tổn dở. Phân biệt rollback app với rollback/forward-fix dữ liệu. Nếu cần restore, dừng ghi theo runbook, bảo toàn giao dịch sau mốc restore, đối chiếu replay trước mở ghi. Không reset DB. |
| Runbook và phát hành | Chủ vận hành và dự phòng theo A-02 xác minh. Runbook một trang gồm sự cố mất mạng, số phiếu tạm, liên hệ, db/backup, cảnh báo, quyền rollback, đối soát sau phục hồi. Kiểm Builder/Judge độc lập, Owner ký từng mốc. Giữ chặn P0/P1. |

Nguồn nội bộ chính gồm ARCHITECTURE_REVIEW.md:5–12, DATA_MODEL_REVIEW.md:5–20, OFFLINE_SECURITY_REVIEW.md:5–12, 05_DEPLOYMENT_AND_OPERATIONS.md:1–17 và 02_SOURCE_AND_DECISIONS.md:17–30,47–50. Xem REVIEW-001–003, 008–011, 015–018, 021–027, 030, 037, 040 và 043.
