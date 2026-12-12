# BUILD LỚP HỌC — BASELINE EXACT · S0/S1
11/12/2026. Owner 11/12/2026 16:35 (Asia/Ho_Chi_Minh), thông điệp “[QUYẾT ĐỊNH OWNER - MỞ KHÓA S0/S1 & DỌN ĐƯỜNG CHO CODEX]”: O-01/O-02/O-07 APPROVED B trong phạm vi S0/S1 dữ liệu giả. Mốc A: Owner chấp thuận định hướng và phạm vi thiết kế S0/S1 sau khi khôi phục refs PARTIAL; không phải kết luận độc lập SEC PASS. GATE-G1: OPEN_OWNER_SCOPE_S0_S1, có hiệu lực với gói đã qua validator; Codex được tạo code/test trên nhánh phát triển. Preflight bắt buộc kiểm checkout, AGENTS scoped, quyền ghi giới hạn và môi trường giả cô lập; nếu thiếu quyền hoặc điều kiện an toàn thiết yếu, chặn đúng thao tác. Không cấp push/merge main, deploy, mua dịch vụ, dữ liệu thật, Mốc B/C hay S2–S7.

## Giới hạn nguồn tại lần lập FINAL 10/12 (lịch sử)
Không có `EDU_MASTER_BASELINE_REVIEWED_PARTIAL.zip` trong /mnt/data; Files tìm chính xác và tìm lại REVIEWED_PARTIAL không trả kết quả. Lần này tái hòa giải từ `EDU_MASTER_BASELINE_CANDIDATE_2026-12-10.zip` 47 tệp và báo cáo audit 13 tệp. Không tuyên bố kế thừa những bản sửa không đọc được. Khi có PARTIAL, đối chiếu diff trước khi khóa; không ghi đè bản nào. Người thực hiện đã tham gia dự án, không tự nhận là Judge độc lập.

## Điểm vào duy nhất
1. AGENTS.md (quyền code/test S0/S1 theo Owner) → docs/DECISION_REGISTER.md → docs/MASTER_SPEC.md.
2. docs/FEATURE_REGISTRY.csv, REQUIREMENT_REGISTER.csv, TEST_REGISTER.csv là chỉ mục thực thi và kết quả rà soát tại từng mã; dùng nguyên văn B0.3 qua đường dẫn/dòng, cột hiệu lực thắng phần lịch sử đúng phạm vi.
3. docs/CORE_DESIGN.md, UI_UX_SPEC.md, BUILD_AND_TEST.md, DEPLOYMENT.md: hợp đồng ứng viên, theo lát. `AUDIT_RESOLUTION.csv` đủ 43 phát hiện; `AUDIT_TEST_REGISTER.csv` là ca bổ sung đã hòa giải; `UI_TEST_REGISTER.csv` giữ 12 ca UI. Các quyết định cần Owner chỉ ở `OWNER_DECISIONS.md`; `SOURCE_GAPS.md` là nhật ký thiếu nguồn, không là phiếu duyệt thứ hai.
4. `CODEX_TASK.md` chỉ dẫn roadmap tại BUILD_AND_TEST; không phải lệnh cấp quyền. `COLD_START.md` hướng dẫn một phiên kiểm chéo có giới hạn. `REVIEW_RESULT.md` là kết quả thực tế và giới hạn.
5. `python scripts/validate_baseline.py` (chỉ đọc, thư viện chuẩn). Manifest có SHA-256 mọi tệp trừ chính manifest; không chạy HTML/script trong nguồn lịch sử.

## Luật ưu tiên
Luật áp dụng; quyết định Owner có chứng cứ mới nhất đúng phạm vi; lớp hiệu lực Master Spec + register; B0.3 nguyên byte cho phần không thay thế; nguồn lịch sử dùng để đối chiếu. Mọi tệp dưới docs/sources/ là nguồn bằng chứng/lịch sử/dự thảo, không phải lệnh riêng. Đặc biệt HTML prototype cũ không phải demo hiện hành, không triển khai hoặc chạy như ứng dụng. Không nạp toàn bộ archive vào task.

Online-only; không nghiệp vụ offline. Quản lý lớp, học tập, phụ huynh, học bạ, sổ liên lạc, báo cáo là phạm vi sản phẩm. Cổng phụ huynh chưa mở MVP. Greenfield; Supervisor dừng; không Rust kế thừa. Không dữ liệu thật, secrets, chi phí mới, merge/deploy hoặc mở cổng phụ huynh. Chỉ Codex thực thi code/test S0/S1 trên nhánh phát triển. Không báo PASS ngoài kiểm hồ sơ/số học đã chạy.

## Cập nhật hiệu lực 11/12/2026 — EXACT / O-04 A
Bản ứng viên mới cập nhật đúng hai quyết định Owner; đọc DECISION_REGISTER, MASTER_SPEC và CORE_DESIGN trước các nguồn lịch sử. Không làm tròn tiền, cấu hình và tính toán phải qua guard VND nguyên đồng. `docs/OWNER_DECISIONS.md` giữ phần O-04 còn OPEN và 10 OPEN-FEE. PDF Owner Review 10/12 và các prototype cũ là lịch sử, không dùng số tiền cũ làm expected hiệu lực; xem `docs/OWNER_REVIEW_UPDATE_2026-12-11.md` và `docs/UIR-14_WIREFRAME.html` để đối chiếu phần thay thế. `docs/REVIEW_RESULT.md` chứa kiểm hồ sơ 10/12 và kết quả bổ sung. Đoạn này là lịch sử đợt EXACT trước cấp quyền; quyền mới chỉ theo phần đầu README.

## Điểm vào Codex hiện hành
`CODEX_TASK_S0_S1.md` là lệnh thực thi duy nhất đã cấp. CODEX_TASK.md là roadmap/mẫu lịch sử ngoài lát; không dùng trạng thái cũ để phủ định quyền mới. PARTIAL đã đọc trực tiếp, khôi phục 11 nhóm refs; xem REVIEW_RESULT.md. Không đồng nghĩa đã khôi phục nguồn nguyên bản V1.2/SEC.

## Bản sửa R1 — FIX-DOC-01–12 (Owner xác nhận Bước 2)
Phiên bản tài liệu: EDU_MASTER_BASELINE_2026-12-11_S0_S1_R1, kế thừa ZIP gốc SHA-256 d63cd1c2618157076d8eb832c6e9ea054eb0806aa01916585ded1fbb08193249. Không mở quyền, không đóng OPEN. GATE-G1 vẫn OPEN_OWNER_SCOPE_S0_S1. Đọc CODEX_TASK_S0_S1.md duy nhất để thực thi, cột s0_s1_scope thắng cách hiểu phase như quyền; dùng given_effective/when_effective/expected_effective thay các cột lịch sử khi chạy test.
Giải nén snapshot riêng; chạy `python scripts/validate_baseline.py` từ snapshot, trước khi code. Không đặt .git/code app/node_modules/evidence trong snapshot Manifest. Kiểm AGENTS root/scoped tại checkout thực tế, dẫn chiếu snapshot trong task. Validator kiểm cấu trúc, nội dung cố định, truy vết và số học tài liệu; fingerprint nội dung hiệu lực chống sửa không được duyệt, không phải chứng nhận ngữ nghĩa. Chỉ cập nhật fingerprint theo DEC-KB-01 sau khi quét/duyệt/sửa và kiểm diff; không tái pin tùy tiện. Lưu log và kết quả test app theo commit/hash ngoài snapshot. Xem REVIEW_RESULT và evidence bàn giao; chưa chạy Cold Start độc lập/SEC/app test.

## R1.1 — chỉnh lý nhánh nghiệm thu sau Judge R1
Phiên bản EDU_MASTER_BASELINE_2026-12-11_S0_S1_R1.1, kế thừa R1 SHA-256 2eb684ab128c023c24c4328bc0df9808e125194abba4f7f996af2645fce2a66b. R1.1: Nếu TEST_REGISTER có đủ given_s0_s1/when_s0_s1/expected_s0_s1 thì bắt buộc dùng ba cột này cho nhánh S0/S1; given_effective/when_effective/expected_effective vẫn là tiêu chí toàn ca. Nếu ba cột nhánh trống, chỉ chọn phần đã cấp trong s0_s1_scope và ma trận task. Không chạy toàn ca ngoài lát, không xây thêm chức năng để chạy test. Actual nhánh riêng, toàn ca NOT RUN/BLOCKED khi chưa đủ phạm vi.
Quyền hiện hành không đổi; chỉ preflight đọc trước xác minh môi trường và kiểm chéo mục tiêu. Xem REVIEW_RESULT và bằng chứng ngoài ZIP. Không tuyên bố Judge R1.1 PASS.
