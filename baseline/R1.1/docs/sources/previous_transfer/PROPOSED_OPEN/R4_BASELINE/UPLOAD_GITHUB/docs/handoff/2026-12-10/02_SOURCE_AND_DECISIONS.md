# Nguồn chuẩn và quyết định quản trị — trích yếu khôi phục
Bản tổng hợp mới, không thay thế Decision Register V1.1/V1.2 hoặc nguồn duyệt nguyên văn.

## Thứ tự nguồn
1. Luật áp dụng và giới hạn quyền thực tế.
2. Quyết định Owner mới có nguồn xác nhận, đúng phạm vi; nếu mâu thuẫn dừng phần liên quan.
3. Decision Register là chỉ mục phê duyệt; B0.3 là đặc tả nghiệp vụ hợp nhất; phần bổ sung B0.3 thắng B0.2 trong phạm vi hai quyết định học phí mới.
4. AGENTS bản có hiệu lực, Roadmap, Source of Truth Register, RTM; kiểm chứng V1.2 approved khi có bản gốc.
5. Bản cũ, mockup, audit, đề xuất, kết quả QC cũ là tham chiếu lịch sử. Không tự nâng thành APPROVED hoặc PASS.

## Quyết định quản trị đã đọc từ 03_EDU_DECISION_REGISTER.md (08/12/2026)
| Mã | Lựa chọn và phạm vi trích yếu |
|---|---|
| DEC-GOV-01 | B — toàn diện nhưng tinh gọn theo rủi ro |
| DEC-GOV-02 | B — cố vấn đề xuất/chỉnh tài liệu khi được yêu cầu, không đổi quyết định |
| DEC-GOV-03 | B — Codex tự xử lý việc nhỏ trong ủy quyền |
| DEC-AUD-01 | archive — Greenfield, Owner xác nhận repo cũ đã xóa, không kế thừa Rust/bản thử nghiệm |
| DEC-AUD-02 | owner — Owner quyết định cuối cùng |
| DEC-AUD-03 | block — không phát hành khi còn P0/P1, không ngoại lệ |
| DEC-AUD-04 | A — read-only mặc định, cấp ghi theo task |
| DEC-AUD-05 | A — mặc định cấm dữ liệu thật trong AI |
| DEC-AUD-06 | B — cố vấn kiểm cấu hình, test staging, đề xuất sửa tài liệu, không tự đổi hệ thống |
| DEC-AUD-07 | B — G1–G3 theo lát đầu-cuối, nền duyệt một lần |
| DEC-AUD-08 | B — tách ký hiệu GATE và TEST, chỉ đổi tên |
| DEC-AUD-09 | B — một bảng nguồn chuẩn, bản và ưu tiên |
| DEC-AUD-10 | A — ví dụ số và test tài chính trước triển khai |
| DEC-AUD-11 | B — AI/phiên khác kiểm chứng, ChatGPT đối chiếu ví dụ số |
| DEC-AUD-12 | B — backup hàng ngày, bản sao tách biệt, thử restore hàng tháng; chi tiết thiết kế cần đối chiếu bổ sung |
| DEC-AUD-13 | B — runbook một trang, dự phòng thủ công |
| DEC-AUD-14 | B — kiểm toán trước build, trước dùng dữ liệu thật, trước phát hành |
| DEC-AUD-15 | B — 8 nhóm tài liệu cốt lõi, gộp khi hợp lý |

Sổ gốc ghi 15 DEC-AUD + 3 DEC-GOV; 16 AUD vẫn NOT VERIFIED tại vòng thẩm định đó. Không coi AUD là lỗi phần mềm đã tái hiện. Không tự đổi mã hoặc kết luận đóng.

## V1.2 (09/12/2026)
Hồ sơ trao đổi ghi Owner duyệt V12-01/02/03/05/06/07/08; V12-04 OPEN. Bản trích nội dung từ MASTER_PROMPT_V04_BUILD_LOP_HOC.md (tài liệu PROPOSED, đã dừng Supervisor):
- V12-01: bằng chứng UI/nghiệp vụ/dữ liệu/hồi quy.
- V12-02: nghiên cứu Playwright, kiểm thiết bị thật.
- V12-03: Feature Map chỉ là chỉ mục.
- V12-04: OPEN, không tự cấm comment/TODO.
- V12-05: nhóm xanh/vàng/đỏ theo rủi ro.
- V12-06: Judge khác phiên theo rủi ro.
- V12-07: RED/GREEN/hồi quy khi khả thi.
- V12-08: Skill chỉ khi đã kiểm chứng và có quyền riêng.
Đối chiếu nguyên văn với APPROVED_V1.2/DECISION_ADDENDUM_V1.2.md và AGENTS_V1.2.md khi lấy được ZIP gốc. Không coi trích yếu này là bản thay thế đầy đủ.

## Kiến trúc cần đối chiếu
- Sổ DEC-AUD-01 xác nhận greenfield và không kế thừa Rust. Hướng ưu tiên Rust trong prompt ChatGPT trước đó là lỗi xung đột, không được dùng để đảo quyết định này.
- Sổ V1.1 còn OPEN-STACK; V04 PROPOSED ghi nhận A-01 A: TypeScript, React/Vite, Node.js, PostgreSQL, Modular Monolith, PWA/IndexedDB; A-02 A: Owner vận hành chính, vợ dự phòng, ngân sách mục tiêu 100–300k/tháng. Cần khôi phục chứng cứ A-01/A-02 đã duyệt trước khi chốt baseline, framework hoặc phiên bản. Không tự khởi tạo Rust; không tự chọn stack khác khi thiếu nguồn.
- V04 cũng ghi G1-01–04 B: ca 9A giả, 3 thiết bị, offline, mốc 18:45, kiểm Builder/Judge khác phiên/Owner; là đầu mối nguồn cần đối chiếu với tài liệu duyệt nguyên văn. G1 chưa được xác nhận đạt.
- Không trộn SUP-QD hoặc R01–R08 của Supervisor vào DEC-AUD, REQ nghiệp vụ. Supervisor tạm dừng.
