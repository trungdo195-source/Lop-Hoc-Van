# Danh mục yêu cầu cần rõ, nguồn còn thiếu và phiếu Owner

Các mã được giữ nguyên. Các mục dưới đây là điều kiện để chủ dự án quyết định hoặc để đội kỹ thuật làm rõ theo nguồn gốc, chưa phải thay đổi baseline.

## Yêu cầu thiếu hoặc không đủ chi tiết

| Phạm vi | Cần bổ sung | REVIEW |
|---|---|---|
| Đăng ký / hồ sơ / trạng thái | Ánh xạ 3–5 trạng thái, hiệu lực theo ngày/giờ, tạm nghỉ/quay lại, kỷ luật không gộp người trùng tên, sửa lần có mặt đầu | 007, 009, 013, 033 |
| Năm học / ca / nhóm / kỳ | Lịch thật, ngoại lệ, giờ dịp hủy/thay, xung đột phòng/giáo viên, giới hạn an toàn, kỳ song song và quỹ quyền bù | 008–011, 013, 043 |
| Điểm danh / offline | Trạng thái vắng tạm và chốt, mốc biên, thời gian, khôi phục queue và precedence của sửa tay | 009, 021–022, 025, 031 |
| Phí / công nợ / phiếu | Snapshot, miền EXACT, hạn và buổi 4, nợ qua chuyển nhóm, tiền nhận khác phân bổ, nhất quán nhiệm vụ sửa/phiếu | 011–018, 020, 032, 037, 042 |
| Nghỉ phép / hoàn / cấn | Quyền duyệt/chi, H/K/R/U, đã thu thiếu, trả/cấn cùng lúc, sau khóa, nghỉ hẳn và tạm nghỉ | 010, 014–017, 019, 040 |
| Giáo vụ / Excel / thông báo | Thang điểm và công thức chuyên cần, template và policy import, phiên bản/commit, kênh nội bộ và đồng bộ scheduler | 028–030 |
| Quyền / vận hành | Quyền có hiệu lực, giới hạn cache theo đối tượng/thiết bị, secret/data inventory, migration/rollback, restore, staging, ngân sách, phiếu nghiệm thu | 001–003, 021–027 |
| Thiết kế / kiểm thử | Nguồn mockup, 20 hợp đồng luồng, quyền và trạng thái/API/spec, các ca đồng thời/phủ định/biên theo lát | 006, 031–036 |

## Nguồn và bằng chứng cần lấy lại

| Nguồn cần có | Tình trạng trong ZIP | Ai cung cấp / mốc |
|---|---|---|
| EDU-WORKSPACE-HANDOVER-V1.2.zip, CURRENT, APPROVED_V1.2, EVIDENCE, danh sách/hash và nguồn đồng ý V12 | Chỉ tên và trích yếu từ V04. V12-04 vẫn OPEN. 02_SOURCE_AND_DECISIONS.md:35–45 và 07_SOURCE_INVENTORY.md:7–12 | Owner trước quyền build |
| AGENTS hiệu lực ở root và scope, branch/commit, quyền GitHub, Decision Addendum, Roadmap, Source of Truth, Feature Map, Verify Loop, Hiến pháp/RBAC | Chưa có bản gốc hiệu lực hoặc chưa kiểm repo. Sổ V1.1 trích 18 mã quản trị, chưa có byte gốc. 07_SOURCE_INVENTORY.md:8–16,28 | Owner/quản trị repo trước build và xét từng lát |
| A-01, A-02, DEC-AUD nguồn, AUD gốc và bản hòa giải | V04 là đầu mối, V1.1 OPEN-STACK, 16 AUD chưa đối chiếu từng mã. 02_SOURCE_AND_DECISIONS.md:11–33,47–51 | Owner/kỹ thuật trước chốt stack, trách nhiệm và mốc |
| G1-01–04, G1–G6, G0–G5 mapping, GATE-G1 và SEC-C01–08 | Có mô tả G1 9A, ba thiết bị, 18:45. Thiếu tiêu chí gốc và evidence. 06_OPEN_ITEMS.md:14, 04_TEST_ACCEPTANCE.md:2 | Owner/QA/bảo mật trước cổng liên quan |
| QD/SRC/CHAT đã được B0.3 dẫn, CR-001, nguồn .35/.36/.38/.39/.40, xác nhận DEC-TUITION và GAP/05_Open_Items.md nguồn | Có văn bản hợp nhất và một số tham chiếu chat; chưa thu hồi bản duyệt gốc. B0.3:8–13,75–76,178,300,400–415 | Owner/phân tích trước lát tương ứng |
| V2.2 A, A+ V6.3 A, P1 A, QC2–4, CARD-01, mẫu in/thẻ, mẫu Excel V1.4 và Excel cũ đã ẩn danh hoặc tạo giả cấu trúc | Có yêu cầu văn bản và sáu bản UI dự thảo. Thiếu hình/phụ lục gốc. SOURCE_GAPS.md:6 | Owner, GV, UX trước nghiệm thu lát tương ứng |
| Lịch chạy thật, đề cương GV, giới hạn an toàn và bằng chứng tuân thủ, retention, sự cố, RPO/RTO, dự toán/provider | Chưa có quyết định hoặc bằng chứng đầy đủ. B0.3:18,109,290–291; 05_DEPLOYMENT_AND_OPERATIONS.md:2–8 | Owner + vận hành/pháp lý trước dữ liệu thật |
| ZIP bàn giao 15 tệp cũ và SHA riêng, tài liệu audit/checkpoint và lịch sử local-only | ZIP review có 11 tệp handoff, bản lịch sử không sao chép. Chỉ khôi phục đoạn đã lọc cần cho provenance nếu thực sự cần. 00_START_HERE_REVIEW.md:11, SOURCE_GAPS.md:7–8, 07_SOURCE_INVENTORY.md:13–25 | Quản lý tài liệu; Supervisor tiếp tục tạm dừng |

## Phiếu quyết định cần chủ dự án phê duyệt

| Mốc | Quyết định cần ký | Căn cứ |
|---|---|---|
| Trước build lát nền/9A | Xác nhận AGENTS, A-01/A-02 hoặc phê duyệt thay thế có phạm vi rõ, Decision Register, GATE cùng nhánh/task/ghi/PR. Xác nhận V12-04 vẫn OPEN khi chưa có quyết định. | REVIEW-001–003 |
| Trước ghi điểm danh chính thức | Đồng hồ, ngày/mốc hiệu lực, vắng tạm và thời hạn đối chiếu, quyền sửa, TTL cache, thiết bị dùng chung/thất lạc và dự phòng. Cách xử lý thiếu chỗ khi offline. | REVIEW-007–011, 021–022, 043 |
| Trước cấu hình lịch/kỳ/phí | Lịch thật, sức chứa/ngưỡng, buổi bị hủy/thay, khóa nhóm song song, khi đặt snapshot mẫu số, miền tiền EXACT và hạn/buổi 4. CFG-01 còn OPEN ngoài phần đổi giá đã duyệt. | REVIEW-008, 010–013, 020 |
| Trước thu/đối soát | Phân bổ chéo nhóm hay thu riêng theo quy tắc hiện hành, đích nhận trước, dư, tiền Offline và phiếu tạm, correction qua hai kỳ, định nghĩa doanh thu. | REVIEW-011, 016–018, 037, 042 |
| Trước duyệt giao diện | Mockup nguồn hoặc bản thay thế giữ ba hướng; quy tắc thẻ cho >3 người trùng, in/camera, breakpoint nếu đổi mẫu đã duyệt. A5 và dark mode còn mở. | REVIEW-006, 031–035 |
| Trước import/học tập/thông báo | Batch và chính sách ghi/xóa, mapping giả phải đối chiếu; thang điểm; kênh, phạm vi và hành vi job trễ/nhắc; báo cáo nâng cao. | REVIEW-028–030 |
| Trước dữ liệu thật | Phạm vi dữ liệu, quyền đọc/xuất/ảnh, retention, vòng đời offline, phương án pháp lý, provider/ngân sách, RPO/RTO, kết quả restore và phân công vận hành. | REVIEW-021–027 |
| Trước phát hành | Duyệt mốc riêng sau các P0/P1, audit, staging, device tests, backup/restore, runbook và rollback. | DEC-AUD-03/14, REVIEW-002/026/027/036 |

### Mười mục OPEN-FEE theo B0.3:404–413

Tất cả các dòng giữ **OPEN**. TUI-04 và DEC-TUITION-02 không tự đóng những mục này.

| Mục | Câu hỏi Owner cần chốt | REVIEW |
|---|---|---|
| OPEN-FEE-01 | Ai duyệt nghỉ phép, bằng chứng và thời điểm sửa một quyết định? | 009, 023 |
| OPEN-FEE-02 | Ai duyệt hoàn, ai thực chi, người nào được kiêm trong phạm vi nào, ai duyệt giảm do nghỉ hẳn và xem audit? | 015, 019, 023 |
| OPEN-FEE-03 | Cấn trừ A giảm số phải thu ở đâu, lúc nào, ghi sổ và thứ tự ưu tiên thế nào? | 014–015 |
| OPEN-FEE-04 | Giữ/chi/cấn phần còn lại ra sao, xử lý thiếu nợ đích, nợ/tiền đã thu thiếu và U? | 014–015 |
| OPEN-FEE-05 | Học sinh nghỉ hẳn giữa kỳ, tính theo cơ sở nào, buổi nào, với nợ, dư/bảo lưu? | 019 |
| OPEN-FEE-06 | Lượt bù phát hiện sau khóa xử lý thế nào, ai tiếp nhận và lập case? | 010, 040 |
| OPEN-FEE-07 | Đã thực chi rồi phát hiện sai, quy trình điều chỉnh/hạch toán và đối soát nào? | 015, 040 |
| OPEN-FEE-08 | Hủy/thay buổi thay tập tính hoàn và nghĩa vụ ra sao trước/sau snapshot? | 013, 019 |
| OPEN-FEE-09 | Có mở lại kỳ hay điều chỉnh ở kỳ mở, ai duyệt và dấu vết gì? | 016, 023, 040 |
| OPEN-FEE-10 | Ai xác nhận thực chi, đối soát TM/CK, chứng từ tạm và giao dịch thực tế khi trạng thái chưa chắc chắn? | 014–016, 018, 037 |
