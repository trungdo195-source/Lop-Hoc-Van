# Đề xuất sửa theo từng tệp

Mọi mục là đề xuất dưới dạng vị trí và nội dung thay đổi. Áp dụng trên nhánh tài liệu sau Owner duyệt nội dung nghiệp vụ hoặc quyền. Giữ snapshot gốc, mọi mã và expected gốc. Khi thêm errata ghi ngày, nguồn phê duyệt, REVIEW, phạm vi và test. B0.3 và MASTER là tên rút gọn trong báo cáo.

| Tệp | Dòng | Thay đổi đề xuất | Truy vết |
|---|---|---|---|
| 00_START_HERE_REVIEW.md | 5–11 | Thêm đường dẫn báo cáo này, phiên bản ZIP, manifest tệp được phép dùng và điều kiện Owner. | 003–004 |
| REVIEW_PROTOCOL.md | 8–10 | Nêu rõ tài liệu, dự đoán, ứng dụng đã chạy; link mẫu findings và cổng từng lát. | 002, 036 |
| FILE_INVENTORY.md | 7,11–16,33 | Bổ sung errata về phạm vi cũ của MASTER, số luồng prototype và scope checksum. | 004, 039 |
| CROSS_REVIEW_MATRIX.md | 7–23 | Gắn kết quả XR-01–16 và các REVIEW, giữ cột trạng thái cũ theo snapshot. | 003_Ma_tran_xung_dot.md |
| SOURCE_GAPS.md | 5–9 | Bổ sung nguồn/Owner/mốc, nguồn này đã rà soát ZIP và tra cứu công khai, liệt kê nguồn chưa được kiểm kết luận pháp lý. | 001, 002, 006, 024, 038 |
| HUONG_DAN_CHU_DU_AN.md | 3–10 | Gắn ngữ cảnh lịch sử, bỏ hướng kéo cả docs khỏi bản hướng dẫn mới, thay bằng manifest nhánh/lát/quyền. | 003 |
| SHA256SUMS.txt | 1–28 | Giữ nguyên theo ZIP. Khi xuất phiên bản mới, tạo checksum mới từ tệp thực tế và giữ lịch sử. | 039 |
| EDU_FINAL_REVIEW_BEFORE_CODEX_2026-12-10.md | 42,512–523,555–570 | Đính chính sáu tệp có mặt ở gói 29, bốn luồng demo, liên kết bảng 100 TC, vị trí của kết luận review mới. | 004–005, 036 |
| 00_START_HERE.md | 5–18 | Nêu trước tiên xác minh nhánh/AGENTS, bản nguồn/phạm vi được phép, tính quyền theo từng lát. Tách lệnh sau duyệt khỏi gói review. | 001–003 |
| 01_EXECUTE_CODEX.md | 2,7–23 | Tạo biến thể mỗi lát có nhánh, quyền, mốc, dữ liệu giả, chỉ dẫn dừng theo rủi ro, staging được cấp riêng, kết quả expected gốc được giữ. | 001–003, 027 |
| 02_SOURCE_AND_DECISIONS.md | 4–11,33–51 | Thêm bảng bằng chứng cho DEC/V12/A-01/A-02, mapping GATE, trích yếu chưa xác minh, ưu tiên nguồn đúng phạm vi. | 001–002, 038 |
| 03_PRODUCT_ROADMAP.md | 2–14 | Thêm phụ thuộc và cổng cho 0–6, đặc biệt đối chiếu offline trước 9A và tài chính trước lát 3–4, quyết định từng lát. | 002, 009, 012–019 |
| 04_TEST_ACCEPTANCE.md | 2–16 | Liên kết RTM, ca bổ sung, fixtures, mốc chốt thời gian, thiết bị thật, phiên kiểm độc lập, điều kiện fail/blocked. | 002, 009, 026, 036 |
| 05_DEPLOYMENT_AND_OPERATIONS.md | 2–17 | Cập nhật Cloud/workspace flow chính thức, bảng ngân sách, hai môi trường tách, runbook xử lý paper/queue, RPO/RTO và test phục hồi. | 018, 024, 026–027 |
| 06_OPEN_ITEMS.md | 2–16 | Giữ OPEN-FEE-01–10. Thêm mục review mới riêng có người, mốc và nguồn đóng, miền EXACT và hòa giải vận hành. | 012–022, 040, 043 |
| 07_SOURCE_INVENTORY.md | 7–28 | Thêm nguồn có byte/metadata/trích, hash và phạm vi cần phục hồi, cờ PII/local-only. | 001–002, 038 |
| 08_BUSINESS_DECISIONS_EXTRACT.md | 1–3,42 | Ghi phiên bản sinh trích, giữ bảng nguyên văn. Chỉ dẫn errata TC-B02-026 khi được duyệt và quy tắc nguồn có hiệu lực. | 005, 017, 039 |
| 09_TEST_CASES_EXTRACT.md | 1–3,120 | Giữ expected gốc, dẫn phụ lục TC, liên kết scope/thiết bị/kịch bản đồng thời, trạng thái NOT RUN. | 036, 039 |
| Build-Lop-Hoc_B0.3_Codex.md | 37–51,70–108,178–209,282–296,325–415 | Tạo phụ lục errata ngoài bản gốc. Chốt trạng thái STU, hòa giải offline, khóa/cấn/thu/sửa và snapshot EXACT, các điểm OPEN. Phân biệt 91 lịch sử và 100 tổng, thêm anchor/nguồn thiếu. Mọi thay đổi nghiệp vụ cần quyết định Owner. | 005, 007–020, 040, 043 |
| DESIGN_SYSTEM.md | 15–22 | Bảo toàn CARD-002, thêm trạng thái focus/feedback, lỗi/cache/pending bằng chữ và icon, token chỉ dự thảo, tuyên bố phạm vi kiểm. | 031, 033–034 |
| RESPONSIVE_RULES.md | 7–11 | Chốt đề xuất tablet dọc đối chiếu mockup, thêm viewport, thiết bị thật, bàn phím/rotate, form thu/tìm/quét và in. | 034 |
| SCREEN_INVENTORY.md | 7–30 | Bổ sung từng hợp đồng UIR có quyền, state, data, audit, ngoại lệ, offline, test. Giữ 20 mã. | 035 |
| UI_ACCEPTANCE_TESTS.md | 8–20 | Giữ 12 ca, thêm ràng buộc đổi HS giữ/đặt lại CK, thứ tự thời gian và đồng bộ, test transfer/refund/deep link. | 009, 031–036 |
| UI_PROTOTYPE.html | 1 (mark, render, pay, feeCheck, responsive CSS) | Dự thảo mới giữ demo giả, state theo HS/kỳ, feedback tại dòng và scroll, thêm dấu 03, giờ trên nhật ký, phí/tổng/CK rõ, chỉnh tablet theo mockup. | 031–034, 042 |
| UI_UX_MASTER_SPEC.md | 5–6,49–56 | Gắn từng trạng thái và mockup nguồn/hợp đồng UIR, chốt pending/correction theo nghiệp vụ được duyệt. Giữ hướng và token nghiệp vụ. | 006, 031–035 |
| ARCHITECTURE_REVIEW.md | 5–12 | Thêm ADR nguồn, contract API scope server, operation keys, revalidate và giao dịch/job, scale/health/rollback. | 001, 025–027, 030 |
| DATA_MODEL_REVIEW.md | 5–20 | Thêm hiệu lực, identity và lock, tách overpayment/advance, snapshot/phân số, correction, lifecycle dữ liệu, FK/uniqueness/idempotency. | 008–018, 025–026, 028 |
| FINANCE_INVARIANTS_REVIEW.md | 159–165 | Giữ trích nguyên văn, thêm phụ lục số: mẫu số chưa xác định, dưới 1đ, chi lớn hơn tiền đã nhận, thiếu U, khóa kỳ và sửa phiếu. | 010, 012–020, 037, 040–042 |
| OFFLINE_SECURITY_REVIEW.md | 7–12 | Thêm bảng vắng tạm/chốt, TTL, hết quyền, queue fail/storage quota, reconcile hai ID và phiếu giấy, mã bằng chứng có trước/sau. | 009, 018, 021–024, 043 |

## Ví dụ thay đổi tài liệu để duyệt

- Ở MASTER:42, thay câu về sự hiện diện bằng nội dung nói rõ tại bản 29 tệp đã có sáu bản dự thảo, demo minh họa bốn màn hình, mockup đã duyệt còn thiếu. Đây là đính chính danh mục.
- Gắn ghi chú vào B0.3:292 rằng 91 là số ca ở nền B0.2, thêm 9 ca DEC-TUITION thành 100, tất cả NOT RUN. Đây là đính chính truy vết.
- Đính errata vào TC-B02-026. Owner xác nhận trường hợp 200.000đ đã cấn hợp lệ thuộc đích riêng, 400.000đ còn thuộc đích bị hủy, hoặc cung cấp nguồn cho tiền đề khác. Giữ ca và expected nguyên văn trong lịch sử. Bản bổ sung ghi rõ tại sao 400.000đ thuộc danh sách.
- Thêm đề mục thiết kế pending cho REQ-B02-015, có trạng thái trung gian, giờ máy chủ/thiết bị, thứ tự sửa và người duyệt khi chốt. Chỉ điền phương án sau khi Owner chọn.
