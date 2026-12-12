# CODEX_TASK_S0_S1 — quyền Owner 11/12/2026 16:35

Owner 11/12/2026 16:35 (Asia/Ho_Chi_Minh), thông điệp “[QUYẾT ĐỊNH OWNER - MỞ KHÓA S0/S1 & DỌN ĐƯỜNG CHO CODEX]”: O-01/O-02/O-07 APPROVED B trong phạm vi S0/S1 dữ liệu giả. Mốc A: Owner chấp thuận định hướng và phạm vi thiết kế S0/S1 sau khi khôi phục refs PARTIAL; không phải kết luận độc lập SEC PASS. GATE-G1: OPEN_OWNER_SCOPE_S0_S1, có hiệu lực với gói đã qua validator; Codex được tạo code/test trên nhánh phát triển. Preflight bắt buộc kiểm checkout, AGENTS scoped, quyền ghi giới hạn và môi trường giả cô lập; nếu thiếu quyền hoặc điều kiện an toàn thiết yếu, chặn đúng thao tác. Không cấp push/merge main, deploy, mua dịch vụ, dữ liệu thật, Mốc B/C hay S2–S7.

## 1. Preflight rồi code ngay phần đủ điều kiện
Giải nén snapshot hồ sơ riêng trong môi trường checkout; không trộn app/.git/evidence vào snapshot Manifest; xác minh AGENTS root/scoped tại checkout; đọc AGENTS, Decision Register, MASTER_SPEC, CORE_DESIGN, UI_UX_SPEC, BUILD_AND_TEST và register theo ID. Chạy `python scripts/validate_baseline.py`; xác nhận repo/branch/commit thực tế, nhánh dev riêng, sandbox ghi giới hạn và DB test cô lập. Không xóa repo, không push/merge/deploy. Nếu nguồn SEC thiếu, ghi rõ NOT VERIFIED và kiểm điều kiện an toàn thiết yếu; không tự đánh PASS. Nếu quyền môi trường không đủ, báo đúng blocker, không đòi Owner duyệt lại B. Builder chọn phiên bản tương thích, pin lockfile và ADR; không Rust/stack khác.

## 2. Phạm vi
- S0: React/Vite/TS + Node/TS + PostgreSQL modular monolith; shell/login/logout, server RBAC deny-by-default, fixture account riêng Owner/vợ/mẹ vợ/hỗ trợ theo B02-004 (quyền chưa cấp bị từ chối); session/reset test đề xuất, migrations, seed giả, health, runner/CI mẫu, audit. Không public signup, không secrets/PII thật.
- S1: 5 nhóm fixture (8, 9A, 9B, 10A, 10B), ca 9A online end-to-end. 17:00 mở, 17:30 bắt đầu, 18:00 giữa, 18:45:00 đóng/chốt vắng, 19:00 kết thúc; 17:45:00 đúng giờ, sau đó trễ. Server time Asia/Ho_Chi_Minh, không chốt do đóng tab. Đăng ký 5 trường, ID ổn định, tìm/quét, một HS/buổi, log 5/10, sắp tên Việt, giữ cuộn, xanh 1,2s sau commit; CARD 01 tròn #0055C7, 02 vuông #7825B5, 03 lục giác #665019 chữ trắng; 4+ ID ổn định không ký hiệu 04. Chốt đúng diện, giữ phép/hủy/chưa nhập/nghỉ, sửa riêng có quyền/lý do/audit; không ghi đè sửa tay. Mất mạng/API lỗi chặn ghi; mất ACK tra server, không auto replay, nhiều thiết bị online. UIR-01/02/03/04/06 tìm/quét/07 đọc fixture/15.
- Khóa S2–S7: lịch lặp đầy đủ, đổi nhóm/học bù/quản lý vòng đời ngoài fixture, FEE/REC/LC/hoàn/cấn, Excel, Smart Entry, báo cáo thật, thông báo gửi thật, PH. Log phí fixture có nhãn hoặc chưa sẵn sàng, nút thu khóa; không tạo nghĩa vụ/phiếu/ledger. Bảo toàn sự kiện nhập học, không triển khai nhánh tài chính. EXACT/O-04 A giữ nguyên trong tài liệu; không sửa lịch sử.

## 3. Ma trận nghiệm thu (REQ/TC gốc, NOT RUN lúc giao)
Mỗi dòng phải kiểm nhánh thuộc S0/S1; PASS toàn ca chỉ khi toàn bộ expected hiệu lực được chạy và đạt. Ca hỗn hợp có nhánh ngoài quyền giữ NOT RUN/BLOCKED ở cấp toàn ca, ghi actual nhánh riêng, không sửa expected để PASS. Các REQ quản trị là kiểm hồ sơ/quy trình, không phải test app độc lập.
| REQ | TC | phạm vi |
|---|---|---|
| REQ-ATT-001 | TC-ATT-001 | S1: ca 9A trước/đúng/sau mở và đóng; 9B giữ ngoài nghiệm thu lát, không PASS toàn ca nếu chưa kiểm. |
| REQ-ATT-002 | TC-ATT-002 | S1: server clock; trước/đúng/sau 17:45:00. |
| REQ-ATT-003 | TC-ATT-003 | S1: đóng tab không chốt; server chốt đúng giờ. |
| REQ-ATT-004 | TC-ATT-004 | S1: phân loại chuyên cần, buổi hủy riêng; nhánh phí nghỉ không phép S3, không tạo nghĩa vụ. |
| REQ-ATT-005 | TC-ATT-005 | S1: tab Chưa đến, Tất cả và thứ tự tên/ID. |
| REQ-ATT-006 | TC-ATT-006 | S1: feedback sau commit 1,2s, hai lượt liên tiếp, scroll/focus. |
| REQ-ATT-007 | TC-ATT-007 | S1: lọc trùng đúng nhóm/tab; tìm/quét ngoài nhóm không mở học bù/chuyển nhóm. |
| REQ-ATT-008 | TC-ATT-008 | S1: quét/tìm cùng ID; chống trùng; không popup thu. |
| REQ-ATT-009 | TC-ATT-009 | S1: log 5/10, giờ/nhóm, phí fixture có nhãn hoặc chưa sẵn sàng; thu bị khóa S3. |
| REQ-B02-001 | TC-B02-001 | S0: tài khoản nội bộ, không public signup; chỉ quản trị trong quyền giả. |
| REQ-B02-002 | TC-B02-002 | S1: online-only, mất mạng/API lỗi, mất ACK, reconnect và chống trùng. |
| REQ-B02-003 | TC-B02-003 | S0: kiểm hồ sơ ngân sách/phạm vi loại trừ, không mua; dự toán/host thật S7/O-10. |
| REQ-B02-004 | TC-B02-004 | S0: account giả riêng, hai admin ngang quyền, deny theo quyền; sửa thu/xem doanh thu/học bù giữ nghiệp vụ gốc ngoài lát. |
| REQ-B02-015 | TC-B02-015 | S1: 9A chốt đúng diện, nghỉ phép/hủy/chưa nhập/nghỉ, sửa riêng và audit; 9B ngoài nghiệm thu lát; không mở khóa tiền. |
| REQ-CARD-001 | TC-CARD-001 | S1: mã ổn định, tìm/quét và tìm tay; in thẻ đầy đủ S2. |
| REQ-CARD-002 | TC-CARD-002 | S1: đúng 01/02/03, 4+ ID ổn định, không 04; thẻ in thật ngoài lát. |
| REQ-GOV-001 | TC-GOV-001 | S0: kiểm hồ sơ/quy trình, không hạ P0/P1; release thật chưa cấp. |
| REQ-GOV-002 | TC-GOV-002 | S0: kiểm nguồn, truy vết, phiên bản, evidence và giới hạn quyền. |
| REQ-GOV-003 | TC-GOV-003 | S0: kiểm phiếu quyết định, không tự phê duyệt. |
| REQ-GOV-004 | TC-GOV-004 | S0: kiểm gói giả/không secret, không tự chia sẻ dữ liệu thật. |
| REQ-ORG-001 | TC-ORG-001 | S1: seed 5 nhóm và đọc ca 9A; không thêm khối 12. |
| REQ-RBAC-001 | TC-RBAC-001 | S0: account giả và quyền đã cấp, direct API deny, hai admin ngang quyền; nghiệp vụ ngoài lát không chạy. |
| REQ-RBAC-002 | TC-RBAC-002 | S0: deny server/resource/revoke với tài khoản hỗ trợ; học bù/chuyển nhóm giữ ngoài lát. |
| REQ-RBAC-003 | TC-RBAC-003 | S0: phân biệt quyền, không tự cấp duyệt/chi/điểm; nghiệp vụ tiền/điểm/khóa giữ ngoài lát. |
| REQ-STU-001 | TC-STU-001 | S1: đăng ký nhanh 5 trường, 3 bắt buộc, giờ server. |
| REQ-STU-002 | TC-STU-002 | S1: lưu hoặc lưu và điểm danh nguyên tử, lần đầu xác lập sự kiện; không tạo nghĩa vụ S3. |
| REQ-STU-003 | TC-STU-003 | S1: trùng tên cảnh báo, không gộp, ID ổn định; quay lại/tạo đợt đầy đủ S2. |
| REQ-UI-001 | TC-UI-001 | S1: màn được cấp, responsive, không tràn; thu/in và các màn ngoài lát không chạy. |

- REV-T01–05: kiểm hồ sơ/quyền; REV-T09/21/22/23/25/27/31/33/34/35/36/39: nhánh online, auth, UI, đồng thời, tài liệu/môi trường liên quan; không chạy nghiệp vụ offline/tài chính/production. REV-T07/43: fixture trạng thái/sĩ số, không mở S2. Không đánh PASS toàn ca nếu nhánh ngoài phạm vi.
- UI-REV-T01/02/03/04/05/09/10/12: kiểm nhánh S1; UI-REV-T04 chỉ log/nhãn phí, không thu; UI-REV-T09 chỉ đăng ký và trùng tên, không vòng đời đầy đủ; UI-REV-T10 kiểm deny và quyền giả, không sửa thu. UI-REV-T06/07/08/11 khóa.
- TC-ONLINE-01/02, G1-ATT-01–08: kiểm online theo BUILD_AND_TEST, trước/đúng/sau mốc, mất mạng trước ghi và mất ACK sau commit, reload, revoke, same ID/different payload conflict, đồng thời, không duplicate, không overwrite sửa tay. Ba nhóm thiết bị Windows/iPad Safari/phone thật: chỉ PASS khi có evidence thật, không thay bằng giả lập; nếu Cloud chưa có thiết bị ghi NOT RUN và hướng dẫn Owner test, không tuyên bố nghiệm thu.

## 4. Bàn giao
App chạy được với seed giả, hướng dẫn mở và reset, lockfile/migration/test, build/typecheck/lint, actual test + log/evidence/commit hoặc diff, lỗi P0/P1 và phần BLOCKED/NOT RUN, ảnh giao diện giả đã lọc. Judge phiên khác kiểm phần rủi ro; Owner nghiệm thu. Không chỉ trả kế hoạch. Không tự mở S2/Mốc B/C; không dữ liệu thật, production, mua dịch vụ. Nếu môi trường chỉ cho tạo patch, bàn giao patch và cách chạy, không giả có URL chạy.

## 5. Làm rõ phase và nhánh nghiệm thu (R1; không tăng quyền)
Phase trong register là roadmap, không phải lệnh build. Cột s0_s1_scope chỉ giới hạn phạm vi của ma trận trên và các fixture đã được task cấp. Dùng given_effective/when_effective/expected_effective. Các ca hỗn hợp (đặc biệt 9B, tài chính, in thẻ, chuyển nhóm, học bù, vòng đời, quyền production) không PASS toàn ca khi còn nhánh chưa chạy. Không thêm 11 ca dưới đây vào ma trận nghiệm thu toàn ca; các fixture độc lập chỉ kiểm trong B02-015/STU-001/002/ORG-001, REV-T07/43 hoặc nhánh được task cấp sẵn.
| REQ | TC | Ranh giới |
|---|---|---|
| REQ-B02-010 | TC-B02-010 | Fixture nhóm/kỳ chỉ nếu cần đọc trong S1; không triển khai kỳ/học bù. TC toàn ca để S2/S3. |
| REQ-B02-021 | TC-B02-021 | Ngoài lát: quản lý lịch lặp và ba phạm vi sửa S2; S1 chỉ đọc ca seed. |
| REQ-B02-022 | TC-B02-022 | S1: kiểm sĩ số fixture đã có trong task/REV-T43; ngưỡng/ngoại lệ/học bù để S2/O-03. |
| REQ-ORG-002 | TC-ORG-002 | S1: chỉ dữ liệu mẫu nếu cần, không tạo kỳ/nghĩa vụ; guard tài chính tài liệu, test app S3. |
| REQ-ORG-003 | TC-ORG-003 | S1: phân biệt ID nhóm/ca/buổi, đọc fixture; lịch lặp và sửa S2. |
| REQ-ORG-004 | TC-ORG-004 | S1: chỉ fixture buổi hủy không chốt vắng theo B02-015; hủy/thay đầy đủ S2, tiền S3. |
| REQ-ORG-005 | TC-ORG-005 | Ngoài lát: khóa kỳ song song/học bù S2/S3, O-03/O-04/O-05. |
| REQ-STU-004 | TC-STU-004 | S1: fixture năm trạng thái để chốt vắng; chỉnh hồ sơ/vòng đời S2. |
| REQ-STU-005 | TC-STU-005 | S1: fixture đã nghỉ theo hiệu lực, không chốt vắng; nghiệp vụ nghỉ học S2, tiền S3/S4. |
| REQ-STU-006 | TC-STU-006 | S1: giữ sự kiện/lịch sử điểm danh đầu và sửa cá nhân trong task; đối soát phiếu thu và nghĩa vụ S3. |
| REQ-STU-007 | TC-STU-007 | S1: trường học tùy chọn trong đăng ký; lọc/đổi trường đầy đủ S2, học tập S4. |

## 6. Preflight và evidence thực tế
Trước ghi, ghi repo/branch/commit (hoặc repo rỗng), AGENTS root/scoped, quyền đọc/ghi/commit/push/merge/deploy riêng, đường dẫn ghi, Node/runtime/lockfile, khả năng chạy PostgreSQL giả và cô lập DB, tình trạng validator/hash. Không in secrets. Thiếu quyền chỉ tạo patch nếu môi trường cho phép; thiếu điều kiện thiết yếu chặn thao tác, không tự mở quyền. Không dùng cổng trước dữ liệu thật làm điều kiện đòi app PASS trước code.
Builder lưu lệnh, exit code, expected/actual theo REQ/TC/nhánh, baseline/commit hoặc diff hash, OS/browser/DB, fixture, log/trace, lỗi/BUG và cách chạy lại ngoài snapshot; chạy lại sau sửa. Judge phiên khác tái hiện độc lập ca rủi ro; Owner nghiệm thu trải nghiệm. Xem kỷ luật ĐỎ/XANH tại AGENTS và BUILD_AND_TEST; không thay status baseline gốc bằng kết quả chạy app. Không gọi ghi evidence là quyền push/commit. Chỉ preflight chưa đủ thì chưa ghi code.

## 7. Làm rõ các ca hỗn hợp sau Judge R1 (không cấp quyền mới)
R1.1: Nếu TEST_REGISTER có đủ given_s0_s1/when_s0_s1/expected_s0_s1 thì bắt buộc dùng ba cột này cho nhánh S0/S1; given_effective/when_effective/expected_effective vẫn là tiêu chí toàn ca. Nếu ba cột nhánh trống, chỉ chọn phần đã cấp trong s0_s1_scope và ma trận task. Không chạy toàn ca ngoài lát, không xây thêm chức năng để chạy test. Actual nhánh riêng, toàn ca NOT RUN/BLOCKED khi chưa đủ phạm vi.
Sáu bộ nhánh riêng: TC-RBAC-001/002/003, TC-B02-004 (S0, policy/account/resource giả), TC-STU-003 (S1, trùng tên không gộp), TC-CARD-002 (S1, fixture 0/2/3/4+). Đối chiếu REV-T07/23/33 và UI-REV-T03/09/10; không làm nghiệp vụ chuyển nhóm, học bù, quay lại, duyệt/chi/điểm, khóa kỳ, in thẻ, export hoặc restore để chạy các nhánh này. Các phần ngoài lát giữ yêu cầu và expected đầy đủ.
