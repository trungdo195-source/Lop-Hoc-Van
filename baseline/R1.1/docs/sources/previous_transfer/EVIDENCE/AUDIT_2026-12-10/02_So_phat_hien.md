# Sổ phát hiện độc lập

**43 mục**. 13 P0, 23 P1, 5 P2, 2 P3. 24 NEED FIX, 9 OPEN, 4 MISSING SOURCE, 4 NOT VERIFIED, 2 OK.

B0.3 = Build-Lop-Hoc_B0.3_Codex.md. MASTER = EDU_FINAL_REVIEW_BEFORE_CODEX_2026-12-10.md. Dòng trích tính từ 1 trong mỗi tệp gốc, HTML là một dòng. NEED FIX là lỗi hoặc thiếu sót của hồ sơ, kể cả sai biệt demo phát hiện khi đọc mã HTML. OPEN là câu hỏi chưa quyết. MISSING SOURCE là thiếu hồ sơ gốc. NOT VERIFIED là rủi ro dự kiến cần bằng chứng. OK chỉ cho kiểm tra tài liệu/số học đã làm. Không có lỗi ứng dụng tái hiện thực nghiệm.

| Mã | Mức | Trạng thái | Vấn đề |
|---|---|---|---|
| REVIEW-001 | P1 | MISSING SOURCE | Quản trị |
| REVIEW-002 | P1 | MISSING SOURCE | Quản trị |
| REVIEW-003 | P1 | NEED FIX | Quản trị |
| REVIEW-004 | P2 | NEED FIX | Tài liệu |
| REVIEW-005 | P2 | NEED FIX | Tài liệu |
| REVIEW-006 | P1 | MISSING SOURCE | UI |
| REVIEW-007 | P1 | NEED FIX | Học sinh |
| REVIEW-008 | P1 | OPEN | Lịch và kỳ |
| REVIEW-009 | P1 | NEED FIX | Điểm danh offline |
| REVIEW-010 | P0 | NEED FIX | Học bù và khóa kỳ |
| REVIEW-011 | P1 | NEED FIX | Chuyển nhóm |
| REVIEW-012 | P1 | OPEN | EXACT |
| REVIEW-013 | P0 | NEED FIX | Kỳ đầu và hủy buổi |
| REVIEW-014 | P0 | OPEN | Quyền lợi và tiền đã thu |
| REVIEW-015 | P0 | NEED FIX | Hoàn/cấn đồng thời |
| REVIEW-016 | P0 | NEED FIX | Thu và sửa sai |
| REVIEW-017 | P0 | NEED FIX | Nhận trước, dư và không mở kỳ |
| REVIEW-018 | P0 | NEED FIX | Offline tiền mặt và CK |
| REVIEW-019 | P1 | OPEN | Nghỉ hẳn và tạm nghỉ |
| REVIEW-020 | P1 | NEED FIX | Hạn và khoản thu kỳ kế |
| REVIEW-021 | P0 | OPEN | Thu hồi quyền và dữ liệu offline |
| REVIEW-022 | P0 | NOT VERIFIED | Độ bền hàng đợi |
| REVIEW-023 | P0 | OPEN | Xác thực và phân quyền |
| REVIEW-024 | P0 | OPEN | Dữ liệu trẻ em, secrets và audit |
| REVIEW-025 | P1 | NEED FIX | Hợp đồng đồng thời |
| REVIEW-026 | P0 | NOT VERIFIED | Migration, backup và phục hồi |
| REVIEW-027 | P1 | NOT VERIFIED | Cloud, ngân sách và phát hành |
| REVIEW-028 | P1 | NEED FIX | Excel |
| REVIEW-029 | P2 | NEED FIX | Học tập |
| REVIEW-030 | P1 | NEED FIX | Thông báo |
| REVIEW-031 | P1 | NEED FIX | Prototype điểm danh |
| REVIEW-032 | P1 | NEED FIX | Prototype thu học phí |
| REVIEW-033 | P2 | NEED FIX | Thẻ và nhận diện |
| REVIEW-034 | P2 | NOT VERIFIED | Thiết bị và khả năng tiếp cận |
| REVIEW-035 | P1 | NEED FIX | Thiếu trạng thái 20 màn hình |
| REVIEW-036 | P1 | NEED FIX | Độ phủ kiểm thử |
| REVIEW-037 | P1 | NEED FIX | Đối soát và báo cáo |
| REVIEW-038 | P1 | MISSING SOURCE | Nguồn yêu cầu nghiệp vụ |
| REVIEW-039 | P3 | OK | Toàn vẹn gói |
| REVIEW-040 | P0 | OPEN | Can thiệp sau khóa/thực chi |
| REVIEW-041 | P3 | OK | Kiểm số ví dụ chuẩn |
| REVIEW-042 | P1 | OPEN | Tách tiền nhận và phân bổ trực tiếp |
| REVIEW-043 | P1 | NEED FIX | Sĩ số offline |

## REVIEW-001 · Quản trị

**P1 · MISSING SOURCE**

- **Mã liên quan** — DEC-AUD-01/04/07/09, A-01/A-02, V12-01–08, REQ-GOV-002
- **Nguồn** — 02_SOURCE_AND_DECISIONS.md:14–50; 07_SOURCE_INVENTORY.md:7–16,28; 01_EXECUTE_CODEX.md:8–15
- **Kết quả mong đợi** — Xác định baseline và quyền theo commit trước khi chọn stack hoặc ghi repo.
- **Vấn đề và nội dung thực tế** — Bản trích V1.1 ghi OPEN-STACK; V04 dự thảo ghi A-01/A-02 A; không có APPROVED_V1.2, AGENTS hiệu lực hoặc checkout xác minh.
- **Tình huống giả lập hoặc phép đối chiếu** — Một task chọn Node/React theo V04 rồi khởi tạo main dù GATE và quyền ghi chưa được chứng minh.
- **Ảnh hưởng** — Chọn sai kiến trúc, ghi sai nhánh hoặc vượt quyền.
- **Nguyên nhân** — Chuỗi bằng chứng phê duyệt chưa đủ.
- **Khắc phục đề xuất** — Khôi phục nguồn, lập bảng phiên bản/phạm vi/hash và phiếu quyền theo lát; V12-04 giữ OPEN; ghi nhận greenfield và loại Rust kế thừa theo quyết định trích yếu, không dùng Supervisor.
- **Rủi ro của phương án** — Khôi phục nhầm bản draft có thể tái nhập ràng buộc cũ; kiểm provenance từng dòng.
- **Kiểm thử bổ sung** — T01 − rehearsal checkout giả, kiểm repo/branch/commit/AGENTS/nguồn/ủy quyền; khóa task ghi nếu thiếu.
- **Owner duyệt và người phụ trách** — Có − xác nhận nguồn, lát và quyền; Owner + quản trị repo

## REVIEW-002 · Quản trị

**P1 · MISSING SOURCE**

- **Mã liên quan** — G1-01–04, G1–G6, SEC-C01–08, DEC-AUD-03/07/08/11/14, TC-GOV-001/002
- **Nguồn** — 02_SOURCE_AND_DECISIONS.md:19–30,50; B0.3:21,23–27,282–293; 06_OPEN_ITEMS.md:14; 04_TEST_ACCEPTANCE.md:2,10,16
- **Kết quả mong đợi** — Cổng theo lát có đầu vào, bằng chứng, người kiểm và điều kiện dừng.
- **Vấn đề và nội dung thực tế** — G1/SEC và mapping G0–G5/G1–G6 chưa có gốc, 16 AUD chưa xác minh, chỉ có trích yếu ba thiết bị và Builder/Judge/Owner.
- **Tình huống giả lập hoặc phép đối chiếu** — Nhóm báo đạt G1 từ ảnh Chromium hoặc gọi tên TC là GATE.
- **Ảnh hưởng** — Chuyển mốc khi nghiệm thu thiếu.
- **Nguyên nhân** — Ký hiệu cổng và bộ bằng chứng chưa đối chiếu.
- **Khắc phục đề xuất** — Khôi phục danh mục, lập bảng GATE↔bằng chứng↔người duyệt, lưu độc lập các AUD cũ và mã TEST.
- **Rủi ro của phương án** — Mapping sai làm mất cổng; rà soát hóa giải theo nguồn gốc.
- **Kiểm thử bổ sung** — T02 − thử thiếu bằng chứng gốc, thiết bị, kiểm độc lập hoặc có P0/P1; trạng thái chưa đạt.
- **Owner duyệt và người phụ trách** — Có − xác nhận cổng; Owner + QA

## REVIEW-003 · Quản trị

**P1 · NEED FIX**

- **Mã liên quan** — REQ-GOV-002/004, DEC-AUD-04/05/09, TC-GOV-002/004
- **Nguồn** — HUONG_DAN_CHU_DU_AN.md:3–10; 00_START_HERE_REVIEW.md:3–11; 01_EXECUTE_CODEX.md:2,8–10,18,23
- **Kết quả mong đợi** — Hướng dẫn chỉ kích hoạt task/PR/staging theo mốc và quyền Owner.
- **Vấn đề và nội dung thực tế** — Hướng dẫn cũ nói kéo cả docs, prompt yêu cầu staging và có 'BẮT ĐẦU'; tài liệu review cấm upload toàn bộ và task nội bộ mới chỉ chuẩn bị staging.
- **Tình huống giả lập hoặc phép đối chiếu** — Owner đọc riêng hướng dẫn và đưa 10 dự thảo vào nguồn thực thi hoặc bật staging ngoài ủy quyền.
- **Ảnh hưởng** — Sai quy trình, phát tán tài liệu chưa lọc, nhầm AI draft là baseline.
- **Nguyên nhân** — Hai điểm vào có ngữ cảnh hiệu lực khác nhau.
- **Khắc phục đề xuất** — Thêm nhãn lịch sử ở đầu hướng dẫn, manifest allow-list có trạng thái, thay prompt bằng mẫu có nhánh/lát/quyền cụ thể sau duyệt.
- **Rủi ro của phương án** — Manifest cứng dễ lỗi thời; ghi phiên bản và hiệu lực.
- **Kiểm thử bổ sung** — T03 − lấy riêng hướng dẫn và task; không có quyền ghi/staging khi thiếu ủy quyền; kiểm manifest bằng dữ liệu giả.
- **Owner duyệt và người phụ trách** — Có − cấp quyền cụ thể; Owner + quản trị repo

## REVIEW-004 · Tài liệu

**P2 · NEED FIX**

- **Mã liên quan** — REQ-GOV-002, TC-GOV-002, UIR-01–20
- **Nguồn** — EDU_FINAL_REVIEW_BEFORE_CODEX_2026-12-10.md:39–42; FILE_INVENTORY.md:11–16; 00_START_HERE_REVIEW.md:8
- **Kết quả mong đợi** — Danh mục phân biệt tệp hiện diện, trạng thái dự thảo và mức bao phủ.
- **Vấn đề và nội dung thực tế** — MASTER nói sáu tệp UI chưa có trong ZIP, nhưng ZIP hiện có cả sáu; prototype có bốn luồng mô phỏng.
- **Tình huống giả lập hoặc phép đối chiếu** — Reviewer bỏ qua sáu tệp vì tin MASTER hoặc xem sự hiện diện như phê duyệt.
- **Ảnh hưởng** — Mất phạm vi review, sai kết luận về UI.
- **Nguyên nhân** — MASTER mô tả gói 15 tệp trước khi đóng gói 29 tệp.
- **Khắc phục đề xuất** — Thêm đính chính phạm vi phiên bản và số luồng mô phỏng.
- **Rủi ro của phương án** — Đổi câu hiện diện dễ bị hiểu thành đã duyệt; giữ nhãn PROPOSED.
- **Kiểm thử bổ sung** — T04 − đối chiếu ZIP/manifest và banner demo.
- **Owner duyệt và người phụ trách** — Không − đính chính danh mục; quản lý tài liệu

## REVIEW-005 · Tài liệu

**P2 · NEED FIX**

- **Mã liên quan** — REQ-GOV-002, REQ-LC-005/006, TC-GOV-002, TC-LC-005–013
- **Nguồn** — B0.3:178,282–296,386–398; 04_TEST_ACCEPTANCE.md:2; MASTER:556–568
- **Kết quả mong đợi** — Chỉ mục đếm đủ 100 TC và dẫn đúng mục đang hiệu lực.
- **Vấn đề và nội dung thực tế** — B0.3 dòng 292 đếm 91 trong khối lịch sử cạnh mục IV trùng số; dòng 178 dẫn 05_Open_Items.md không có trong ZIP, số 16 AUD cũng chưa đối chiếu mã nguồn.
- **Tình huống giả lập hoặc phép đối chiếu** — Bộ sinh kế hoạch bám mục IV đầu, bỏ 9 ca bổ sung.
- **Ảnh hưởng** — Thiếu truy vết và kiểm hồi quy tài chính.
- **Nguyên nhân** — Chưa có mục lục rõ phần kế thừa và bổ sung.
- **Khắc phục đề xuất** — Thêm errata/anchor, chỉ định 91 là subtotal và liên kết 10 OPEN đúng vị trí; giữ mọi mã.
- **Rủi ro của phương án** — Sửa heading có thể gãy liên kết cũ; bảo lưu alias.
- **Kiểm thử bổ sung** — T05 − đếm ID duy nhất 65+26+9, resolve anchor và đủ 10 OPEN.
- **Owner duyệt và người phụ trách** — Không − biên tập và xác nhận mapping; tài liệu + QA

## REVIEW-006 · UI

**P1 · MISSING SOURCE**

- **Mã liên quan** — REQ-ATT-005–009, REQ-FEE-006, REQ-REC-001/002, REQ-CARD-002, UIR-03/06/11/13
- **Nguồn** — MASTER:39–42; UI_UX_MASTER_SPEC.md:5–6,21–48; SOURCE_GAPS.md:6
- **Kết quả mong đợi** — Giữ nguyên hướng V2.2 A, A+ V6.3 A, P1 A, hình/màu CARD-002.
- **Vấn đề và nội dung thực tế** — Có văn bản, thiếu mockup gốc, QC2–4 và bằng chứng thị giác; Adaptive Hybrid là C dự thảo.
- **Tình huống giả lập hoặc phép đối chiếu** — Nhóm xem prototype là chuẩn và đổi nhật ký, thu A+ hoặc cấu trúc phiếu.
- **Ảnh hưởng** — Mất thiết kế đã duyệt, phát sinh làm lại.
- **Nguyên nhân** — Thiếu gói UI đối chiếu theo phiên bản.
- **Khắc phục đề xuất** — Thu hồi mockup/QC hoặc Owner phê duyệt rõ wireframe đối chiếu có diff; giữ mã, hình và màu đã chốt.
- **Rủi ro của phương án** — Khôi phục sai bản A/B/C; gắn số phiên bản và bằng chứng.
- **Kiểm thử bổ sung** — T06 − review visual/state trên 3 loại thiết bị, đối chiếu mockup đã duyệt.
- **Owner duyệt và người phụ trách** — Có − chỉ với nguồn thay thế hoặc thay đổi hướng; Owner + UX

## REVIEW-007 · Học sinh

**P1 · NEED FIX**

- **Mã liên quan** — REQ-STU-002–006, REQ-B02-017/019/020, TC-STU-002/005/006, TC-B02-017/019, UIR-04/05
- **Nguồn** — B0.3:104–108,198,200,202–203; DATA_MODEL_REVIEW.md:7; UI_UX_MASTER_SPEC.md:52
- **Kết quả mong đợi** — Mô hình trạng thái và điều kiện hiệu lực thống nhất giữa hồ sơ, điểm danh, nợ và trở lại.
- **Vấn đề và nội dung thực tế** — STU-004 có 3 trạng thái, B02-017 có 5; chưa rõ ánh xạ tạm nghỉ/hoàn thành, buổi ở đúng ngày hiệu lực, và quay lại trước lần có mặt mới.
- **Tình huống giả lập hoặc phép đối chiếu** — Tạm nghỉ từ D, ca lúc 17:30 ngày D; thiết bị cũ tiếp tục chốt vắng hoặc tạo lại phí.
- **Ảnh hưởng** — Sai chuyên cần và nghĩa vụ; hồ sơ hiển thị sai trạng thái.
- **Nguyên nhân** — Thiếu bảng chuyển trạng thái có thời gian và tác động.
- **Khắc phục đề xuất** — Ưu tiên quyết định mới đúng phạm vi, viết bảng trạng thái/quyền/hiệu lực/bảo lưu, giữ ID và lịch sử, khóa hiệu ứng tài chính chưa duyệt.
- **Rủi ro của phương án** — Ánh xạ 3→5 sai làm mất phân biệt lịch sử; kiểm chuyển đổi và snapshot.
- **Kiểm thử bổ sung** — T07 − từng chuyển trạng thái, trước/đúng/sau D, quay lại trùng tên, thao tác đồng thời và offline cũ.
- **Owner duyệt và người phụ trách** — Có − xác nhận hiệu lực/hoàn thành/bảo lưu; Owner + nghiệp vụ

## REVIEW-008 · Lịch và kỳ

**P1 · OPEN**

- **Mã liên quan** — REQ-ORG-001–005, REQ-B02-010/021/022, TC-ORG-003–005, TC-B02-021/022, UIR-07/08
- **Nguồn** — B0.3:18,34–38,193,204–205,290–291; 06_OPEN_ITEMS.md:14
- **Kết quả mong đợi** — Lịch thật, xung đột phòng/ca và sức chứa an toàn được xác minh trước sử dụng.
- **Vấn đề và nội dung thực tế** — Có năm nhóm và lịch mẫu; thiếu lịch thật, sức chứa xác nhận, khái niệm trùng theo phòng/giáo viên và hậu quả dời/hủy ca với roster offline.
- **Tình huống giả lập hoặc phép đối chiếu** — Hai nhóm được đặt cùng phòng hoặc thiết bị vào khách bù khi ca đã đủ.
- **Ảnh hưởng** — Sai lịch, sai tiền và rủi ro an toàn sức chứa.
- **Nguyên nhân** — Cấu hình lịch nghiệp vụ và nguồn sức chứa còn thiếu.
- **Khắc phục đề xuất** — Khảo sát lịch/sức chứa qua Owner, tách ngưỡng cảnh báo và giới hạn cứng, preview lịch lặp và giữ instance quá khứ.
- **Rủi ro của phương án** — Chặn quá rộng có thể ảnh hưởng ca hợp lệ; hiển thị nguyên nhân và thuật toán theo cấu hình.
- **Kiểm thử bổ sung** — T08 − thử giao nhau, đầu-cuối kề nhau, sửa chuỗi, hủy/thay thế, hai lượt tranh chỗ cuối và ngoại lệ trái quyền.
- **Owner duyệt và người phụ trách** — Có − lịch, sức chứa và quyền ngoại lệ; Owner + vận hành

## REVIEW-009 · Điểm danh offline

**P1 · NEED FIX**

- **Mã liên quan** — REQ-ATT-001–004, REQ-B02-002/015, REQ-STU-002/006, TC-ATT-001/002, TC-B02-015, UIR-03/15
- **Nguồn** — B0.3:43–46,104,108,185,198,221–224; 04_TEST_ACCEPTANCE.md:6–7; OFFLINE_SECURITY_REVIEW.md:8–10
- **Kết quả mong đợi** — Tại 18:45/20:45 một trạng thái cuối đúng; phân biệt thời điểm ghi, nhận và đối chiếu.
- **Vấn đề và nội dung thực tế** — Đòi chốt vắng tại giờ đóng đồng thời không kết luận vắng sai với lượt offline máy chủ chưa thấy; thiếu trạng thái tạm, deadline hòa giải và thứ tự ưu tiên sửa tay.
- **Tình huống giả lập hoặc phép đối chiếu** — iPad ghi 18:44:59, Windows chốt vắng 18:45, điện thoại sửa nghỉ phép 18:47, iPad gửi 19:05; đồng hồ iPad có thể lệch.
- **Ảnh hưởng** — Sai vắng, nhập học, học bù và hoàn phí.
- **Nguyên nhân** — Máy chủ chưa biết sự kiện offline tại thời điểm chốt.
- **Khắc phục đề xuất** — Owner chọn quy trình vắng tạm/đối chiếu hoặc cơ chế khác có bằng chứng; ghi giờ chính thức và lịch phiên bản, trạng thái nguồn, giữ audit, không tự lật sổ tiền đã khóa.
- **Rủi ro của phương án** — Chờ đối chiếu làm chậm báo cáo; deadline quá ngắn bỏ lượt hợp lệ.
- **Kiểm thử bổ sung** — T09 − 17:45:00/17:45:01, 18:44:59/18:45:00, 9B tương tự, đủ 6 thứ tự gửi, sai giờ, sửa tay và đóng màn hình.
- **Owner duyệt và người phụ trách** — Có − mốc hòa giải/quyền sửa; Owner + nghiệp vụ + QA

## REVIEW-010 · Học bù và khóa kỳ

**P0 · NEED FIX**

- **Mã liên quan** — REQ-ORG-005, REQ-MU-001–004, REQ-LC-006, REQ-B02-016/022, TC-ORG-005, TC-MU-002, TC-LC-010, UIR-09/14
- **Nguồn** — B0.3:38,62–65,199,205,374–382; DATA_MODEL_REVIEW.md:10,16,20
- **Kết quả mong đợi** — Một buổi gốc chỉ được tiêu thụ một lần; học bù và hoàn loại trừ atomically.
- **Vấn đề và nội dung thực tế** — Nguồn có quy tắc nhưng không định nghĩa ai/cách khóa nhóm song song, trạng thái giữ chỗ và thắng khi học bù cùng lúc tổng kết.
- **Tình huống giả lập hoặc phép đối chiếu** — Quyền 62.500đ được iPad dùng lúc Windows tổng kết thành 63.000đ, rồi cả hai được ghi.
- **Ảnh hưởng** — Hoàn sai và mất quyền gốc.
- **Nguyên nhân** — Hai luồng tiêu thụ cùng quyền chưa có invariant xuyên giao dịch.
- **Khắc phục đề xuất** — Dùng bản ghi quyền gốc chung, khóa và revalidate cùng giao dịch trong các đường học bù/hoàn/chốt; phát hiện sau khóa theo OPEN-FEE-06.
- **Rủi ro của phương án** — Khóa cạnh tranh hoặc bỏ hạn đối chiếu có thể trì hoãn kết kỳ.
- **Kiểm thử bổ sung** — T10 − hai ca tranh cùng quyền; học bù vs duyệt hoàn/khóa; lỗi giữa chừng; cùng lúc tranh chỗ cuối.
- **Owner duyệt và người phụ trách** — Có − chọn điều kiện chốt và xử lý quyền còn; kỹ thuật + Owner

## REVIEW-011 · Chuyển nhóm

**P1 · NEED FIX**

- **Mã liên quan** — REQ-TR-001–004, REQ-FEE-003/004, REQ-B02-018/020, TC-TR-003/004, TC-B02-018/020, UIR-10
- **Nguồn** — B0.3:70–73,80–81,193,201–203; DATA_MODEL_REVIEW.md:7,11–12
- **Kết quả mong đợi** — Tại một thời điểm có một enrollment và một nghĩa vụ kỳ hiện tại, lịch sử và quyền gốc giữ nguyên.
- **Vấn đề và nội dung thực tế** — Chưa định danh kỳ nối tiếp giữa hai nhóm, nguồn buổi tính chuyên cần sau chuyển, xử lý nợ hai nhóm và thời điểm có mặt thắng.
- **Tình huống giả lập hoặc phép đối chiếu** — 9A còn nợ 200.000đ, 9B kỳ sau 600.000đ. Thu 600.000đ không thể tự dùng phân bổ hai kỳ cùng nhóm; ghi nghĩa vụ mới song song làm sai nợ.
- **Ảnh hưởng** — Nợ trùng hoặc nợ cũ không thu được; học bù mất liên kết.
- **Nguyên nhân** — Nghĩa vụ định danh HS/nhóm/kỳ chưa đủ để diễn đạt kế thừa xuyên nhóm.
- **Khắc phục đề xuất** — Ghi nhóm/kỳ gốc, enrollment hiệu lực và liên kết phục vụ báo cáo; định nghĩa phương án thu riêng/đối chiếu; không tự mở rộng phân bổ.
- **Rủi ro của phương án** — Mô hình nối kỳ sai có thể dời tiền/quyền; giữ chứng từ và quyền gốc.
- **Kiểm thử bổ sung** — T11 − chuyển hiệu lực hiện tại/buổi sau/kỳ sau, hai nhóm lệch lịch, còn nợ/nhận trước/bù, rollback và hai thiết bị.
- **Owner duyệt và người phụ trách** — Có − quy tắc kỳ nối và nợ chéo; Owner + phân tích

## REVIEW-012 · EXACT

**P1 · OPEN**

- **Mã liên quan** — DEC-TUITION-01, REQ-LC-005, REQ-B02-014, TC-LC-005–007, TC-B02-014
- **Nguồn** — B0.3:197,310,319–344; DATA_MODEL_REVIEW.md:20; FINANCE_INVARIANTS_REVIEW.md:160; UI_PROTOTYPE.html:1 (Number.isSafeInteger)
- **Kết quả mong đợi** — EXACT lưu và thu đúng số hợp lệ trong miền cấu hình rõ.
- **Vấn đề và nội dung thực tế** — Đổi phí kỳ có hiệu lực được duyệt, nhưng chưa có miền phí/số buổi phù hợp thanh toán VND nguyên; prototype chỉ nhận số nguyên.
- **Tình huống giả lập hoặc phép đối chiếu** — 650.000đ/12, còn 11 buổi → 595.833⅓đ. Làm tròn 595.833đ phá EXACT; lưu fixed decimal hữu hạn vẫn mất ⅓.
- **Ảnh hưởng** — Sai nghĩa vụ và số còn nợ, lệch đối soát.
- **Nguyên nhân** — Chưa thống nhất biểu diễn giá trị toán học và đơn vị thu.
- **Khắc phục đề xuất** — Đưa Owner lựa chọn, ví dụ giới hạn cấu hình chia hết hoặc lưu phân số và quy tắc thanh toán riêng; giữ nguyên trường hợp chuẩn.
- **Rủi ro của phương án** — Giới hạn làm mất linh hoạt; phân số tăng phức tạp và vẫn cần xử lý thực thu.
- **Kiểm thử bổ sung** — T12 − cấu hình 500k/8, 600k/12, 650k/12; kiểm schema/API/UI/import/phiếu cùng kết quả.
- **Owner duyệt và người phụ trách** — Có − miền/đơn vị; Owner + tài chính

## REVIEW-013 · Kỳ đầu và hủy buổi

**P0 · NEED FIX**

- **Mã liên quan** — DEC-TUITION-01/02, REQ-ORG-004, REQ-FEE-002, REQ-STU-006, REQ-LC-005/006, TC-LC-007, OPEN-FEE-08
- **Nguồn** — B0.3:37,79,104,108,325–344,352–360,411; DATA_MODEL_REVIEW.md:8,12
- **Kết quả mong đợi** — Xác lập mẫu số và tập buổi có phí tại thời điểm nghĩa vụ tạo; mẫu số dương; thay đổi có kiểm soát.
- **Vấn đề và nội dung thực tế** — ORG yêu cầu đủ buổi, ví dụ B0.3 cho dùng lịch đã điều chỉnh khi chưa xác định đủ, chưa rõ hoãn tạo, chốt theo quota hay tính lại; phạm vi hủy ảnh hưởng hoàn còn mở.
- **Tình huống giả lập hoặc phép đối chiếu** — 600.000đ, 2 buổi đã diễn ra: mẫu số 12 ra 500.000đ, mẫu số 11 ra 490.909 1/11đ; khi không còn buổi S_student=0 thì ADJUSTED chia 0; nếu lượt đầu dời từ sau 3 sang sau 4 ở 500k/8 thì 312.500→250.000đ.
- **Ảnh hưởng** — Đòi sai tiền hoặc tự sửa nghĩa vụ đã thu/khóa.
- **Nguyên nhân** — Thiếu nguồn ổn định và trạng thái chưa xác định ở thời điểm tạo nghĩa vụ.
- **Khắc phục đề xuất** — Owner chốt khi nào snapshot, buổi hợp lệ, hủy/thay thế trước/sau thu, guard 0 và luồng điều chỉnh; phiên bản hóa danh sách buổi.
- **Rủi ro của phương án** — Hoãn nghĩa vụ trì hoãn thu; snapshot cứng cần quy trình điều chỉnh.
- **Kiểm thử bổ sung** — T13 − hủy chưa có/sau có buổi thay thế, mẫu số 0, vào cuối kỳ, sửa lượt đầu trước/sau thu và kỳ khóa.
- **Owner duyệt và người phụ trách** — Có − cách chốt và điều chỉnh; Owner + tài chính

## REVIEW-014 · Quyền lợi và tiền đã thu

**P0 · OPEN**

- **Mã liên quan** — DEC-TUITION-02, REQ-LC-001/004/006, REQ-B02-005/008, TC-LC-008/009/011/013, OPEN-FEE-03/04/10
- **Nguồn** — B0.3:95,98,188,191,350–381,406–407,413; FINANCE_INVARIANTS_REVIEW.md:84–115
- **Kết quả mong đợi** — Hiển thị quyền lợi H, mức thực tế có thể cấn/chi, nợ và dư riêng theo chính sách.
- **Vấn đề và nội dung thực tế** — Công thức dùng số phải nộp; ví dụ test là HS đã nộp đầy đủ, chưa rõ khi chưa thu, nợ hoặc thu ít; bất biến H=K+R+U chỉ được nêu có điều kiện và TC chỉ thử ≤.
- **Tình huống giả lập hoặc phép đối chiếu** — Nghĩa vụ 312.500đ, thực nhận 100.000đ, quyền lợi 188.000đ. Chi toàn bộ tạo dòng tiền ròng -88.000đ; giảm vào chính kỳ hay cấn kỳ sau cho số nợ khác nhau.
- **Ảnh hưởng** — Thực chi vượt số cho phép hoặc tự giảm nợ hai lần.
- **Nguyên nhân** — Thiếu quy tắc hạch toán và giới hạn thực chi trong trường hợp thu thiếu.
- **Khắc phục đề xuất** — Giữ công thức quyền lợi, chặn lựa chọn tài chính chưa chốt; Owner xác nhận giới hạn, thứ tự, số dư, tách dự chi và thực chi, dùng bất biến đối soát theo phiên bản.
- **Rủi ro của phương án** — Giới hạn ở nhầm tầng sẽ sửa DEC-TUITION-02; phải tách quyền lợi và xử lý.
- **Kiểm thử bổ sung** — T14 − đã thu 0/100k/312.500 và có dư; giữ H, kiểm từng K/R/U, nợ và tổng tiền.
- **Owner duyệt và người phụ trách** — Có − chính sách hạch toán; Owner + tài chính

## REVIEW-015 · Hoàn/cấn đồng thời

**P0 · NEED FIX**

- **Mã liên quan** — REQ-LC-004/006, REQ-B02-008/026, TC-LC-011/012/013, OPEN-FEE-04/07/10
- **Nguồn** — B0.3:191,209,374–382,394–396; DATA_MODEL_REVIEW.md:16,20; ARCHITECTURE_REVIEW.md:10
- **Kết quả mong đợi** — Quyền lợi hoặc tiền ứng trước chỉ có một lần sử dụng cho mỗi phần; lưu trạng thái chi chưa xác định.
- **Vấn đề và nội dung thực tế** — Có invariant và test tuần tự; chưa mô tả ngân quỹ đang giữ, khóa đồng thời, định danh chi ngoài hệ thống và phiên bản sau sửa.
- **Tình huống giả lập hoặc phép đối chiếu** — H=188.000đ, máy A cấn 120.000đ, B chi 100.000đ từ cùng U; chênh 32.000đ. Hai máy cùng xác nhận một lần chuyển khoản bằng hai operation ID.
- **Ảnh hưởng** — Chi/cấn trùng, lệch sổ và chứng từ.
- **Nguyên nhân** — Idempotency retry một lệnh chưa phát hiện hai lệnh cho cùng sự kiện.
- **Khắc phục đề xuất** — Giữ số dư nguồn trong giao dịch, phân biệt giữ trước/đã ghi/đã đối soát/đối chiếu, định danh tham chiếu thực trả nghiệp vụ và audit.
- **Rủi ro của phương án** — Giao dịch chờ quá lâu giữ số tiền; cần quy trình xác nhận giải phóng và truy vết.
- **Kiểm thử bổ sung** — T15 − cấn/chi song song, chi một phần, mất phản hồi, retry mới, thực chi chưa rõ; H-K-R=U cho bản ổn định.
- **Owner duyệt và người phụ trách** — Có − quy trình thực chi và đối chiếu; Owner + tài chính + kỹ thuật

## REVIEW-016 · Thu và sửa sai

**P0 · NEED FIX**

- **Mã liên quan** — REQ-FEE-007, REQ-REC-001/002, REQ-B02-004/009, TC-B02-009, OPEN-FEE-09/10, UIR-12/13/19
- **Nguồn** — B0.3:84,89–90,187,192,408–413; DATA_MODEL_REVIEW.md:13–15; FINANCE_INVARIANTS_REVIEW.md:164
- **Kết quả mong đợi** — Sửa số thực nhận, thành phần, phân bổ, doanh thu, nợ và chứng từ nhất quán, lưu gốc.
- **Vấn đề và nội dung thực tế** — Ví dụ -100.000đ không xác định trừ từ phân bổ nào, loại TM/CK, thời điểm báo cáo và phiếu điều chỉnh khi một kỳ khóa.
- **Tình huống giả lập hoặc phép đối chiếu** — 600.000đ gốc phân 200.000đ kỳ cũ khóa và 400.000đ kỳ mới; actual 500.000đ. Giữ phân bổ 600.000đ sinh âm nguồn 100.000đ; trả thật 100.000đ khác ghi sai lúc đầu.
- **Ảnh hưởng** — Sổ tiền, công nợ và phiếu không khớp; rủi ro vượt khóa.
- **Nguyên nhân** — Chưa có hợp đồng điều chỉnh xuyên sổ và loại sự kiện.
- **Khắc phục đề xuất** — Tách sửa ghi sai khỏi thực hoàn, phương án append-only với phân bổ/phiếu điều chỉnh có liên kết, kiểm kỳ và quyền một lần, có tuyến đối chiếu kỳ khóa.
- **Rủi ro của phương án** — Hiệu lực hồi tố làm đổi báo cáo; xác định kỳ ghi và hiển thị gốc/hiện hành.
- **Kiểm thử bổ sung** — T16 − đúng/sai TM/CK, hai kỳ một khóa, đã dùng dư, lỗi giữa chừng, in lại phiếu gốc và hiệu chỉnh.
- **Owner duyệt và người phụ trách** — Có − chính sách chứng từ/kỳ; Owner + tài chính

## REVIEW-017 · Nhận trước, dư và không mở kỳ

**P0 · NEED FIX**

- **Mã liên quan** — REQ-FEE-003/004, REQ-LC-003, REQ-B02-006/025/026, TC-FEE-004, TC-LC-003, TC-B02-006/026, UIR-08/12/14
- **Nguồn** — B0.3:80–81,97,189,208–209,243,251; DATA_MODEL_REVIEW.md:14,16
- **Kết quả mong đợi** — Phân loại từ lúc thu; cấn nhận trước đúng đích khi đủ; dư cần xác nhận; chỉ hoàn số sẵn còn.
- **Vấn đề và nội dung thực tế** — LC-003 ghi xác nhận trong khi B02-006 tự cấn có điều kiện. TC-B02-026 có 200.000đ đã cấn nhưng đích không mở, không nêu 200.000đ thuộc đích nào hoặc lịch sử hủy kỳ đã mở.
- **Tình huống giả lập hoặc phép đối chiếu** — Nhận 600.000đ, đã cấn hợp lệ 200.000đ vào đích A còn hoạt động, 400.000đ dành đích B bị hủy: hoàn tối đa 400.000đ nếu truy được phân loại. Nếu cả hai cùng đích chưa mở, tiền đề 200.000đ mâu thuẫn.
- **Ảnh hưởng** — Có thể hoàn nhầm tiền hoặc mất số dư; AI dễ tự cấn nộp dư.
- **Nguyên nhân** — Thiếu phân bổ nguồn/đích đến từng phần và case phân biệt.
- **Khắc phục đề xuất** — Ghi nguồn tiền, đích, phần đã cấn, điều kiện tự cấn trong phạm vi chốt; sửa Given bằng errata sau duyệt, giữ expected 400k/250k khi dữ kiện phù hợp.
- **Rủi ro của phương án** — Nhập lại đích có thể sai; bắt xác nhận và kiểm lịch sử.
- **Kiểm thử bổ sung** — T17 − chạy lặp, tiền không rõ đích, chuyển/nghỉ, dư 100k, đích khóa hoặc không mở, tranh mở/không mở, hoàn từng phần.
- **Owner duyệt và người phụ trách** — Có − xác nhận nguồn đích của ví dụ và hợp đồng; Owner + tài chính

## REVIEW-018 · Offline tiền mặt và CK

**P0 · NEED FIX**

- **Mã liên quan** — REQ-FEE-005/007, REQ-REC-001, REQ-B02-011/012, TC-FEE-007, TC-B02-011/012, UIR-11/15
- **Nguồn** — B0.3:82–84,89,194–195; ARCHITECTURE_REVIEW.md:10; 05_DEPLOYMENT_AND_OPERATIONS.md:8; OFFLINE_SECURITY_REVIEW.md:8–10
- **Kết quả mong đợi** — Một lần nhận thật có một giao dịch và phiếu chính thức; giữ khả năng đối soát khoản nhận khi mạng lỗi.
- **Vấn đề và nội dung thực tế** — Operation ID ổn định xử lý gửi lại, thiếu liên kết cùng khoản giữa thiết bị hoặc phiếu tạm giấy, và người xử lý tiền đã cầm khi quyền/kỳ đổi.
- **Tình huống giả lập hoặc phép đối chiếu** — Hai thiết bị ghi cùng khoản TM 300k với ID khác nhau, máy chủ còn nợ 600k nên cả hai có thể hợp lệ bề ngoài. Ngược lại hai khoản thật 300k không được gộp.
- **Ảnh hưởng** — Tăng sai thực thu 300k hoặc thất lạc khoản tiền mặt.
- **Nguyên nhân** — Chưa có nhận dạng sự kiện nghiệp vụ/điểm bàn giao tiền mặt.
- **Khắc phục đề xuất** — Định danh chứng từ tạm theo quy trình, lưu đối chiếu khác namespace với retry; chỉ xác nhận chính thức sau revalidate; quy trình ngoại lệ có người phụ trách.
- **Rủi ro của phương án** — Match theo tiền/ngày gây gộp nhầm; phụ thuộc phối hợp vận hành và giữ chứng từ.
- **Kiểm thử bổ sung** — T18 − hai ID/same cash, same amount hai khoản thật, mất ACK, nhập giấy và online cạnh tranh, quyền bị thu hồi sau nhận.
- **Owner duyệt và người phụ trách** — Có − chính sách nhận tiền offline và đối soát; Owner + tài chính

## REVIEW-019 · Nghỉ hẳn và tạm nghỉ

**P1 · OPEN**

- **Mã liên quan** — REQ-LC-001/002, REQ-B02-007/019, TC-LC-002, TC-B02-007/019, OPEN-FEE-05/08
- **Nguồn** — B0.3:95–96,190,202,249–250,313,408,411,419
- **Kết quả mong đợi** — Phân biệt giảm nghĩa vụ vì nghỉ hẳn, nghỉ phép đủ điều kiện và bảo lưu khi tạm nghỉ.
- **Vấn đề và nội dung thực tế** — Thiếu cơ sở tính cụ thể khi HS mới nghỉ hẳn, cùng ngày hiệu lực, hủy/thay, vắng chưa xử lý và phần bảo lưu trước quay lại.
- **Tình huống giả lập hoặc phép đối chiếu** — Một buổi gốc 62.500đ rơi đúng ngày hiệu lực; có thể bị gắn vừa giảm 63.000đ vừa quyền lợi nghỉ phép 63.000đ.
- **Ảnh hưởng** — Giảm/hoàn sai, bảo lưu trùng.
- **Nguyên nhân** — Thiếu phân loại theo buổi gốc và nguồn ngoại lệ.
- **Khắc phục đề xuất** — Giữ các nhánh tham khảo/duyệt/thực chi riêng; ledger buổi gốc loại trừ; chặn tính tự động ngoài nguồn được duyệt.
- **Rủi ro của phương án** — Cần thêm thao tác xử lý ngoại lệ; tránh đưa trường hợp B0.3 ADJUSTED sang nghỉ hẳn.
- **Kiểm thử bổ sung** — T19 − tạm nghỉ/không bảo lưu/quay lại, cùng ngày hiệu lực, hủy và buổi trước/sau, học bù rồi nghỉ.
- **Owner duyệt và người phụ trách** — Có − từng chính sách OPEN; Owner + tài chính

## REVIEW-020 · Hạn và khoản thu kỳ kế

**P1 · NEED FIX**

- **Mã liên quan** — REQ-FEE-001/003, REQ-B02-006, REQ-NT-002, TC-FEE-001/003, TC-NT-002, UIR-08/11/18
- **Nguồn** — B0.3:78–81,133,189,208,240–243
- **Kết quả mong đợi** — Hạn, số thứ tự buổi và thời điểm được nhận kỳ kế thống nhất với lịch điều chỉnh.
- **Vấn đề và nội dung thực tế** — Chưa rõ ngày/giờ quá hạn, tính buổi thứ 4 theo buổi có phí của kỳ hay lần của HS; thu từ buổi cuối nếu kỳ mới chưa mở cần phân loại.
- **Tình huống giả lập hoặc phép đối chiếu** — Buổi thứ 4 theo lịch bị hủy; HS vào buổi 5; nhắc nợ có thể gửi trước thời hạn hoặc tạo nghĩa vụ kỳ sau chưa mở.
- **Ảnh hưởng** — Nhắc sai công nợ và thu nhầm kỳ.
- **Nguyên nhân** — Thiếu đồng hồ và ngữ nghĩa kỳ áp dụng.
- **Khắc phục đề xuất** — Mô tả đường thời gian kỳ, ngày chốt và thứ tự buổi, khi chưa có nghĩa vụ thì theo nhận trước có đích/đối chiếu đúng quy tắc.
- **Rủi ro của phương án** — Dời ngưỡng nhắc gây thay đổi vận hành; cần duyệt minh họa.
- **Kiểm thử bổ sung** — T20 − trước/đúng/sau hạn, hủy buổi 4, vào muộn, kỳ sau chưa mở, vừa thanh toán trước gửi.
- **Owner duyệt và người phụ trách** — Có − định nghĩa hạn/nhắc; Owner + nghiệp vụ

## REVIEW-021 · Thu hồi quyền và dữ liệu offline

**P0 · OPEN**

- **Mã liên quan** — REQ-GOV-004, REQ-RBAC-001–003, REQ-B02-002/004/011, TC-RBAC-002/003, TC-B02-011, SEC-C01–08, UIR-01/15
- **Nguồn** — B0.3:29,138–140,185,187,194; OFFLINE_SECURITY_REVIEW.md:6–12; DATA_MODEL_REVIEW.md:20
- **Kết quả mong đợi** — Giới hạn truy cập cache và việc ghi khi quyền thu hồi, giữ phần tạm cần đối chiếu an toàn.
- **Vấn đề và nội dung thực tế** — Máy chủ revalidate khi nối mạng nhưng không thể báo thu hồi ngay cho thiết bị mất mạng; chưa chốt TTL, thiết bị dùng chung và xử lý pending khi đăng xuất.
- **Tình huống giả lập hoặc phép đối chiếu** — iPad đã tải roster, tài khoản bị thu hồi trong lúc mất mạng; người dùng tiếp tục đọc cache hay chuyển sang tài khoản khác.
- **Ảnh hưởng** — Lộ dữ liệu trẻ em hoặc mất chứng cứ tiền/nghiệp vụ.
- **Nguyên nhân** — Chưa có mô hình vòng đời dữ liệu và quyền ngoại tuyến.
- **Khắc phục đề xuất** — Giới hạn dữ liệu theo ca/quyền/TTL; tách tài khoản, xác thực lại khi phù hợp, khóa truy cập local sau logout; pending đi luồng đối chiếu được cấp quyền, thiết bị thất lạc có runbook.
- **Rủi ro của phương án** — TTL ngắn làm gián đoạn ca; xóa cache/queue không phân lớp có thể mất lượt/tiền.
- **Kiểm thử bổ sung** — T21 − thu hồi/đổi mật khẩu đăng nhập, logout rồi đổi tài khoản, hết TTL khi offline, pending hợp lệ vào đối chiếu.
- **Owner duyệt và người phụ trách** — Có − mức offline và chính sách máy; Owner + bảo mật

## REVIEW-022 · Độ bền hàng đợi

**P0 · NOT VERIFIED**

- **Mã liên quan** — REQ-B02-002/011, TC-B02-002/011, UI-REV-T05/T07, UIR-15
- **Nguồn** — B0.3:185,194; OFFLINE_SECURITY_REVIEW.md:8–10; RESPONSIVE_RULES.md:11; 05_DEPLOYMENT_AND_OPERATIONS.md:8
- **Kết quả mong đợi** — Chỉ báo đã ghi tạm sau khi lưu thành công, có phương án nếu bộ nhớ thất bại.
- **Vấn đề và nội dung thực tế** — IndexedDB ứng viên, chưa kiểm thiết bị thật hay xác nhận quy tắc xử lý hết quota, bị dọn, cập nhật PWA hoặc sau commit mất ACK.
- **Tình huống giả lập hoặc phép đối chiếu** — Thiết bị lưu trữ đầy tại thời điểm điểm danh; nhấn có mặt báo xanh nhưng bản ghi không tồn tại nếu render trước commit local.
- **Ảnh hưởng** — Mất lượt, mất ghi nhận tiền và không thể đối chiếu.
- **Nguyên nhân** — Chưa có tiêu chí lưu lỗi/dữ liệu đồng bộ dở và điều kiện fallback.
- **Khắc phục đề xuất** — Chỉ báo thành công sau lưu durable, hiện lỗi không lưu và chuyển dự phòng được duyệt; test bản app cũ/mới tương thích queue; không đồng nhất cache offline với backup.
- **Rủi ro của phương án** — Phương án giấy tăng nhập lại và trùng nếu thiếu định danh.
- **Kiểm thử bổ sung** — T22 − quota, offline cold start, đóng app, cập nhật SW, cache bị xóa và reconnect sau commit mất ACK.
- **Owner duyệt và người phụ trách** — Có − ngưỡng và fallback; QA thiết bị + Owner

## REVIEW-023 · Xác thực và phân quyền

**P0 · OPEN**

- **Mã liên quan** — REQ-RBAC-001–003, REQ-B02-004, REQ-GOV-004, TC-RBAC-001–003, TC-B02-004, OPEN-FEE-01/02/09, SEC-C01–08
- **Nguồn** — B0.3:138–170,187,404–405,412; MASTER:10–11; ARCHITECTURE_REVIEW.md:10–12; OFFLINE_SECURITY_REVIEW.md:12
- **Kết quả mong đợi** — Quyền server dựa vào actor đã xác thực, đối tượng và trạng thái; đúng hai quản trị viên, đúng quyền mẹ vợ.
- **Vấn đề và nội dung thực tế** — Có bảng lịch sử và mục quyền nhưng thiếu ma trận hiệu lực, xác thực phiên/reset/MFA nếu áp dụng, quyền xem file/backup/export, phân quyền duyệt và chi.
- **Tình huống giả lập hoặc phép đối chiếu** — Một nhân viên thấy nút thu đúng phạm vi, nhưng truy vấn báo cáo/file của nhóm khác hoặc nhờ identity trong payload có thể bị tin nếu thiếu kiểm server.
- **Ảnh hưởng** — Lộ dữ liệu và ghi giao dịch trái quyền.
- **Nguyên nhân** — Phạm vi quyền theo tài nguyên và nguồn phê duyệt chưa cụ thể.
- **Khắc phục đề xuất** — Deny mặc định, kiểm mọi API/file/sync theo principal server, quy trình phiên/reset và audit, chặn quyền OPEN; mẹ vợ sửa trong quyền và rào khóa, không tự cấp thêm.
- **Rủi ro của phương án** — Quyền quá thô vừa chặn làm việc vừa dư truy cập; thiết kế hành động và phạm vi riêng.
- **Kiểm thử bổ sung** — T23 − kiểm 18×3 lịch sử để đối chiếu và ma trận hiệu lực theo tài khoản, bỏ quyền giữa phiên, truy cập tài nguyên ngoài quyền, export và phục hồi.
- **Owner duyệt và người phụ trách** — Có − quyền hiệu lực/cấp duyệt nghỉ/chi; Owner + bảo mật

## REVIEW-024 · Dữ liệu trẻ em, secrets và audit

**P0 · OPEN**

- **Mã liên quan** — REQ-GOV-004, REQ-CARD-001, REQ-DX-001, DEC-AUD-05/14, TC-GOV-004, SEC-C01–08
- **Nguồn** — B0.3:29,56,123,132–140; OFFLINE_SECURITY_REVIEW.md:10–12; DATA_MODEL_REVIEW.md:18–20; 05_DEPLOYMENT_AND_OPERATIONS.md:5,17; 06_OPEN_ITEMS.md:14
- **Kết quả mong đợi** — Dữ liệu thu tối thiểu, giữ đúng mục đích, truy cập và xóa theo quy trình, có log sự kiện bảo vệ.
- **Vấn đề và nội dung thực tế** — Chưa có inventory PII/ảnh CK/tệp xuất/Telegram/cache/backup, lưu bao lâu, xử lý mất máy/sự cố, nguồn pháp lý và boundaries audit.
- **Tình huống giả lập hoặc phép đối chiếu** — Một ảnh CK hoặc bảng điểm lọt vào log/tệp xuất/backup có quyền rộng; xóa ảnh khỏi app nhưng bản sao tiếp tục tồn tại.
- **Ảnh hưởng** — Lộ dữ liệu trẻ em, tài chính và thông tin xác thực.
- **Nguyên nhân** — Phân loại dữ liệu, vòng đời, nhà cung cấp và quyền vận hành chưa quyết định.
- **Khắc phục đề xuất** — Lập data-flow và retention, kiểm secrets trước commit/CI, dùng secret manager cho deploy, bảo vệ audit, quy trình sự cố và xem xét pháp lý trước dữ liệu thật.
- **Rủi ro của phương án** — Log quá chi tiết tự tạo dữ liệu nhạy cảm, xóa mù làm mất chứng cứ nghiệp vụ.
- **Kiểm thử bổ sung** — T24 − kiểm manifest, export/file/log/notification/backup bằng fixture giả; kiểm xóa hết hạn, tiếp cận audit và khôi phục quyền.
- **Owner duyệt và người phụ trách** — Có − Owner + người phụ trách dữ liệu/chuyên gia

## REVIEW-025 · Hợp đồng đồng thời

**P1 · NEED FIX**

- **Mã liên quan** — REQ-B02-002/011/020, REQ-FEE-007, REQ-TR-004, TC-B02-020, TC-FEE-007, TC-TR-004
- **Nguồn** — ARCHITECTURE_REVIEW.md:8–12; DATA_MODEL_REVIEW.md:7–20; B0.3:73,84,185,194,203
- **Kết quả mong đợi** — Danh sách giao dịch và ràng buộc dữ liệu ngăn ghi đôi trong cùng và khác thiết bị.
- **Vấn đề và nội dung thực tế** — Mới liệt kê operation ID và version; thiếu scope, xử lý cùng ID khác payload, khóa nguồn tiền/quyền/kỳ, ràng buộc khoảng hiệu lực, và tiêu chí retry.
- **Tình huống giả lập hoặc phép đối chiếu** — Hai đăng ký tương lai có khoảng giao nhau nhưng từng request thấy chưa có enrollment đang hiệu lực; cả hai commit.
- **Ảnh hưởng** — Chồng enrollment và tác dụng thứ cấp tiền/điểm danh; race đa bảng.
- **Nguyên nhân** — Thiếu schema và hợp đồng consistency được duyệt.
- **Khắc phục đề xuất** — Một transaction mỗi command có invariant; unique business key, kiểm khoảng hiệu lực, khóa theo thứ tự, kết quả retry ổn định, job bên ngoài sau commit.
- **Rủi ro của phương án** — Lock/block hoặc retry lặp nếu thứ tự bất nhất; test cạnh tranh theo nghiệp vụ.
- **Kiểm thử bổ sung** — T25 − cùng ID cùng/khác payload, hai enrollment tương lai, rollback điểm danh, lần gửi lại sau commit; assert bản ghi và side effects.
- **Owner duyệt và người phụ trách** — Có − ADR/thiết kế nền; kỹ thuật + QA

## REVIEW-026 · Migration, backup và phục hồi

**P0 · NOT VERIFIED**

- **Mã liên quan** — DEC-AUD-12/13/14, REQ-GOV-002/004, TC-GOV-001/004, UIR-20
- **Nguồn** — 05_DEPLOYMENT_AND_OPERATIONS.md:5–14; OFFLINE_SECURITY_REVIEW.md:12; DATA_MODEL_REVIEW.md:20; 02_SOURCE_AND_DECISIONS.md:28–30
- **Kết quả mong đợi** — Có sao lưu ngày, bản sao tách biệt, restore tháng, giữ dữ liệu qua cập nhật và có chứng cứ.
- **Vấn đề và nội dung thực tế** — Chưa có RPO/RTO đã xác minh, restore drill, migration tương thích app/queue cũ, recovery sau mở lại hay chi phí bản sao.
- **Tình huống giả lập hoặc phép đối chiếu** — Deploy đổi schema, app cũ vẫn gửi queue. Rollback DB về trước deploy làm mất khoản thu đã ghi sau mốc nếu không đối soát.
- **Ảnh hưởng** — Mất dữ liệu chính thức và trùng tiền khi replay.
- **Nguyên nhân** — Chưa kiểm khôi phục toàn bộ có dữ liệu phát sinh giữa phiên bản.
- **Khắc phục đề xuất** — Tách rollback code với forward-fix/restore DB có kế hoạch, cơ chế diễn tập cô lập, checksum/số dư/lượt/phiếu, khóa ghi và đối soát sau mốc phục hồi.
- **Rủi ro của phương án** — Thời gian ngừng, chi phí backup, dữ liệu chờ chạy lại cần kiểm soát.
- **Kiểm thử bổ sung** — T26 − fail migration nửa chừng, code cũ/mới, restore cô lập, mất hạ tầng, replay queue và định danh phiếu, đo RPO/RTO.
- **Owner duyệt và người phụ trách** — Có − mục tiêu và quy trình; Owner + vận hành

## REVIEW-027 · Cloud, ngân sách và phát hành

**P1 · NOT VERIFIED**

- **Mã liên quan** — REQ-B02-003, DEC-AUD-03/12/13/14, A-02, TC-B02-003
- **Nguồn** — B0.3:186; 05_DEPLOYMENT_AND_OPERATIONS.md:1–14; 01_EXECUTE_CODEX.md:8–10,18–22
- **Kết quả mong đợi** — Biết Cloud build có quyền, staging giả, production bền, chi phí và người chịu trách nhiệm đã kiểm.
- **Vấn đề và nội dung thực tế** — Không có môi trường/repo thật đã xác minh, cấu hình runtime/CI, hosting và DB, phương án scheduler/backup, báo giá hoặc A-02 gốc.
- **Tình huống giả lập hoặc phép đối chiếu** — Một gói rẻ không có storage bền/scheduler/backup phù hợp; giao việc trên workflow legacy nhưng workspace chỉ dùng hành trình mới.
- **Ảnh hưởng** — Build hoặc vận hành thất bại, chi vượt mục tiêu 100–300k/tháng.
- **Nguyên nhân** — Chưa có bảng so sánh dịch vụ và checkout được cấp quyền; thiếu kiểm khả thi.
- **Khắc phục đề xuất** — Xác minh hành trình Cloud theo workspace, dựng dự toán có staging, DB/storage/backup/log, yêu cầu health và diện trách nhiệm; đợi Owner chọn.
- **Rủi ro của phương án** — Gói tiết kiệm có thể tăng trực vận hành; ghi chi phí biên và giới hạn.
- **Kiểm thử bổ sung** — T27 − build reproducible/CI, scheduler chạy khi app idle, health và kiểm chi phí, rehearsal hotfix/rollback giả.
- **Owner duyệt và người phụ trách** — Có − duyệt quyền chi/host và người vận hành; Owner + vận hành

## REVIEW-028 · Excel

**P1 · NEED FIX**

- **Mã liên quan** — REQ-DX-001–005, REQ-LEARN-005, TC-DX-001–005, UI-REV-T11, UIR-16/17
- **Nguồn** — B0.3:118,123–127,265–269; DATA_MODEL_REVIEW.md:19; SOURCE_GAPS.md:6
- **Kết quả mong đợi** — Preview và commit áp dụng đúng template, quyền, phiên bản và đơn vị batch.
- **Vấn đề và nội dung thực tế** — Chưa có mẫu gốc, hợp đồng all-or-nothing hay cho dòng hợp lệ, schema/version, xóa chủ động và revalidate sau preview; thiếu replay/export an toàn.
- **Tình huống giả lập hoặc phép đối chiếu** — Preview sửa tên/trường, người khác đổi dữ liệu trước xác nhận; phiên bản đã cũ không được ghi đè. SĐT dạng số có thể mất 0 đầu.
- **Ảnh hưởng** — Hỏng hồ sơ, điểm hoặc tạo lịch sử giả.
- **Nguyên nhân** — Chưa có sample giả đối chiếu, identity/version/transaction contract chưa đủ.
- **Khắc phục đề xuất** — Định nghĩa template có marker kiểu/phiên bản, kết quả từng dòng, typed columns, cache tối thiểu, export cho giá trị văn bản an toàn; tách mẫu báo cáo.
- **Rủi ro của phương án** — Commit từng dòng làm khó rollback; nguyên lô có thể buộc xử lý nhiều lỗi trước.
- **Kiểm thử bổ sung** — T28 − trống/0, SĐT 0 đầu, sheet sai, preview stale, retry, file lớn, hàng lỗi và báo cáo ngoài phạm vi.
- **Owner duyệt và người phụ trách** — Có − nguyên lô hay từng phần và mapping; Owner + nhập liệu

## REVIEW-029 · Học tập

**P2 · NEED FIX**

- **Mã liên quan** — REQ-LEARN-001–005, REQ-B02-023, TC-LEARN-001–005, TC-B02-023, UIR-16/19
- **Nguồn** — B0.3:114–118,199,206,260–264; DATA_MODEL_REVIEW.md:17
- **Kết quả mong đợi** — Điểm 0 khác trống, phân biệt đã dự học và học đủ, đối chiếu mỗi bài/thang và chuyên cần.
- **Vấn đề và nội dung thực tế** — Thiếu thang điểm/mã bài, phạm vi nhập hàng loạt, công thức tỷ lệ chuyên cần với bù lệch bài/hoàn thành và quyền xuất riêng.
- **Tình huống giả lập hoặc phép đối chiếu** — HS có mặt lớp bù bài B nhưng gốc bài A chưa học; biểu đồ so 8/10 với 8/20 như nhau nếu không có thang.
- **Ảnh hưởng** — Báo cáo học tập dễ hiểu sai.
- **Nguyên nhân** — Thiếu hợp đồng chỉ số và dữ liệu đánh giá.
- **Khắc phục đề xuất** — Bổ sung định danh bài, thang điểm được GV xác nhận; những gì chưa đánh giá hiển thị riêng, phiếu học tập kiểm thông tin ngoài phạm vi.
- **Rủi ro của phương án** — Chuẩn hóa điểm khi chưa duyệt sẽ đổi ý nghĩa; hiển thị thang gốc.
- **Kiểm thử bổ sung** — T29 − điểm 0/null, nhiều bài/thang, gốc vắng có bù lệch, hàng loạt + sửa cá nhân và PDF không nợ.
- **Owner duyệt và người phụ trách** — Có − cách tính/chốt học tập; GV + Owner

## REVIEW-030 · Thông báo

**P1 · NEED FIX**

- **Mã liên quan** — REQ-NT-001/002, REQ-B02-024/025/026, TC-NT-001/002, TC-B02-024/025, UIR-18
- **Nguồn** — B0.3:13,132–133,207–209,270–271; ARCHITECTURE_REVIEW.md:8; 03_PRODUCT_ROADMAP.md:14
- **Kết quả mong đợi** — Nhắc mở kỳ trong app đúng hai tài khoản, 09:00 giờ Việt Nam, không trùng và dừng; Telegram/Zalo tuân đúng phạm vi.
- **Vấn đề và nội dung thực tế** — TC-NT-001 chỉ kiểm nội bộ và Zalo, chưa kiểm Telegram; chưa rõ xử lý cron trễ, event mở kỳ cùng giờ, phạm vi khối/phụ huynh khi có nhiều liên hệ.
- **Tình huống giả lập hoặc phép đối chiếu** — 09:00 scheduler chọn 9A, Owner chọn Không mở ngay sau đó; job cũ vẫn gửi nhắc hoặc có nhắc nhầm ngày sau dời buổi cuối.
- **Ảnh hưởng** — Nhắc phiền, lộ nợ hoặc giao việc sai.
- **Nguyên nhân** — Chưa có trạng thái và danh tính sự kiện cùng guard lúc phát, thiếu ca kênh.
- **Khắc phục đề xuất** — Lập trạng thái theo nhóm/kỳ/người/ngày, revalidate trước phát, ghi lịch, quyền, retry, template và hạn dùng nháp; nhắc mở kỳ chỉ trong app, Zalo thủ công.
- **Rủi ro của phương án** — Dedupe thiếu kỳ có thể nuốt thông báo hợp lệ; retry của kênh ngoài có độ trễ.
- **Kiểm thử bổ sung** — T30 − 9A/9B, D/D+1, 08:59/09:00, restart trễ, No-open đồng thời, Telegram không lộ nợ và Zalo chưa tự gửi.
- **Owner duyệt và người phụ trách** — Có − retry bù và phạm vi dữ liệu kênh; Owner + vận hành

## REVIEW-031 · Prototype điểm danh

**P1 · NEED FIX**

- **Mã liên quan** — REQ-ATT-005–009, REQ-UI-001/002, UIR-03, UI-REV-T02–05
- **Nguồn** — B0.3:47–51,145–146; UI_UX_MASTER_SPEC.md:50; UI_PROTOTYPE.html:1 (mark, render, recent)
- **Kết quả mong đợi** — Giữ đúng mặc định, thứ tự/tab, phản hồi tại dòng 1,2 giây, nhật ký 5/10 có giờ/nhóm/phí, phân biệt pending.
- **Vấn đề và nội dung thực tế** — Demo xóa khỏi Chưa đến ngay, phản hồi chung cuối trang, chưa sắp theo tên/tab, thiếu lọc trùng/quét, giờ và trạng thái phí trên nhật ký.
- **Tình huống giả lập hoặc phép đối chiếu** — Đánh dấu 2 em liền khi cuộn danh sách; timeout lượt đầu có thể xóa phản hồi lượt sau; DOM thay toàn bộ gây mất focus.
- **Ảnh hưởng** — Chậm đường thao tác chính và dễ chọn nhầm học sinh.
- **Nguyên nhân** — Prototype dùng checklist minh họa, không mô tả state đầy đủ.
- **Khắc phục đề xuất** — Trong draft mới giữ khóa HS/ca, trạng thái phản hồi tại dòng, gắn focus/scroll; giữ tìm tay nhanh và nhật ký 5/10 tách chính thức/chờ.
- **Rủi ro của phương án** — Cố giữ dòng 1,2 giây có thể cản phím nếu xử lý blocking; đưa phản hồi không chặn.
- **Kiểm thử bổ sung** — T31 − 70 HS giả, ba lượt liên tục, thứ tự tên Việt, tab, focus, quét lặp, log có giờ và phí riêng.
- **Owner duyệt và người phụ trách** — Không nếu giữ hướng đã duyệt; UX + QA

## REVIEW-032 · Prototype thu học phí

**P1 · NEED FIX**

- **Mã liên quan** — REQ-FEE-003–007, REQ-REC-001, REQ-UI-002, UIR-11/13, UI-REV-T06/T07
- **Nguồn** — B0.3:80–90,146; UI_UX_MASTER_SPEC.md:51; UI_PROTOTYPE.html:1 (pay, feeCheck, confirmFee)
- **Kết quả mong đợi** — Một màn hình A+ buộc xác nhận đúng HS/lần nhận, từng kỳ, từng phần TM/CK và giữ trạng thái lỗi hữu ích.
- **Vấn đề và nội dung thực tế** — Demo dùng số nợ cố định, không có tên/ngày kỳ đầy đủ, không hiện số CK cụ thể khi kết hợp; pay chỉ đổi selected/xóa message, thao tác nhập cũ và checkbox CK vẫn giữ.
- **Tình huống giả lập hoặc phép đối chiếu** — Chọn HS001 xác nhận CK giả, chuyển HS002; checkbox trước có thể còn checked và số 400.000đ của HS001 vẫn nằm trên form. Đây là suy luận từ HTML.
- **Ảnh hưởng** — Nếu sao nguyên mô hình sẽ thu nhầm HS hoặc xác nhận nhầm CK.
- **Nguyên nhân** — State cấp trang, thiếu reset/version theo phiếu và HS.
- **Khắc phục đề xuất** — Gắn draft theo HS/kỳ, reset xác nhận khi đổi HS, kỳ hoặc số tiền; xác định thu thật và phân bổ ngoài số preview; hiển thị riêng hai thành phần và tổng.
- **Rủi ro của phương án** — Reset toàn bộ gây mất draft có ích; chỉ khôi phục draft đúng danh tính và ghi chú rõ.
- **Kiểm thử bổ sung** — T32 − A→B, đổi phương thức/tiền sau check, stale nợ, bấm đôi, pending và quay lại form trên mobile.
- **Owner duyệt và người phụ trách** — Không nếu giữ A+; UX + tài chính

## REVIEW-033 · Thẻ và nhận diện

**P2 · NEED FIX**

- **Mã liên quan** — REQ-CARD-001/002, REQ-ATT-007/008, TC-CARD-001/002, UI-REV-T03, UIR-06
- **Nguồn** — B0.3:49–57; DESIGN_SYSTEM.md:17–22; UI_PROTOTYPE.html:1 (tag)
- **Kết quả mong đợi** — Ký hiệu đúng 01 tròn #0055C7, 02 vuông #7825B5, 03 lục giác #665019 chữ trắng; ID ổn định; chỉ tên trùng có dấu.
- **Vấn đề và nội dung thực tế** — Demo chỉ có 01/02; chưa rõ canonical họ tên, phạm vi cấp ký hiệu, 4+ người trùng và thay đổi khi sửa/chuyển.
- **Tình huống giả lập hoặc phép đối chiếu** — Bốn HS trùng tên, hoặc một em đổi nhóm làm mã hiển thị khác thẻ in, hỗ trợ quét khó xác minh.
- **Ảnh hưởng** — Nhầm người gây sai thao tác và in lại thẻ.
- **Nguyên nhân** — Thiếu vòng đời ký hiệu và test in/quét.
- **Khắc phục đề xuất** — Giữ 3 ký hiệu gốc; xin quyết định cho >3 và khác nhóm, luôn kèm tên/ID; nhãn trợ năng phân biệt.
- **Rủi ro của phương án** — Đổi cách cấp dấu có thể làm thẻ cũ lệch UI; cần chính sách in lại.
- **Kiểm thử bổ sung** — T33 − 0/2/3/4 người trùng, thẻ và màn hình, QR/barcode, tìm tay, trùng ngoài tab, đổi tên/nhóm.
- **Owner duyệt và người phụ trách** — Có − trường hợp >3/nhận diện; Owner + UX

## REVIEW-034 · Thiết bị và khả năng tiếp cận

**P2 · NOT VERIFIED**

- **Mã liên quan** — REQ-UI-001/002, REQ-ATT-006/009, TC-UI-001, UI-REV-T01/T12, UIR-03/11/13
- **Nguồn** — RESPONSIVE_RULES.md:5–11; DESIGN_SYSTEM.md:15–22; UI_PROTOTYPE.html:1 (760px, scroll); UI_UX_MASTER_SPEC.md:54–56
- **Kết quả mong đợi** — Tác vụ nhanh trên Windows, iPad và mobile; lỗi, focus và danh tính HS vẫn rõ khi zoom, xoay và bàn phím mở.
- **Vấn đề và nội dung thực tế** — Các breakpoint dự thảo xung đột ở 768/820 với CSS 2 cột trên 760, prototype chưa có đo tốc độ, focus sau đổi view, in hoặc scan thật.
- **Tình huống giả lập hoặc phép đối chiếu** — iPad dọc mở bàn phím tại thu phí, vùng cuộn lồng nhau hoặc nút xác nhận nằm dưới fold; chưa đo trên máy thật.
- **Ảnh hưởng** — Rườm rà, khó tìm và dễ bấm sai.
- **Nguyên nhân** — Chưa có chuẩn đo và thực nghiệm thiết bị.
- **Khắc phục đề xuất** — Lập quy trình đo thời gian thao tác trên thiết bị thật, 44px mục tiêu, focus và nhãn trạng thái, ưu tiên sticky vùng nhận diện/nút; đề nghị Owner xác nhận bố cục sau so mockup.
- **Rủi ro của phương án** — Nhật ký thu gọn có thể che lỗi; giữ ưu tiên hiển thị trạng thái.
- **Kiểm thử bổ sung** — T34 − ngang/dọc, 360–1440, 200%, bàn phím, riêng iPad Safari, điện thoại, máy quét và máy in.
- **Owner duyệt và người phụ trách** — Có − bố cục nếu thay hướng; UX + QA

## REVIEW-035 · Thiếu trạng thái 20 màn hình

**P1 · NEED FIX**

- **Mã liên quan** — REQ-GOV-002, REQ-RBAC-002, UIR-01–20, UI-REV-T01–12
- **Nguồn** — SCREEN_INVENTORY.md:7–30; UI_UX_MASTER_SPEC.md:49–56; 04_TEST_ACCEPTANCE.md:5
- **Kết quả mong đợi** — Mỗi luồng có vai trò, route, đầu vào/ra, trạng thái, hồ sơ audit, ngoại lệ và nghiệm thu.
- **Vấn đề và nội dung thực tế** — Inventory chỉ có tên/nguồn, bốn màn hình có demo; màn còn lại không đủ hợp đồng, 12 test không phủ trực tiếp nhiều luồng.
- **Tình huống giả lập hoặc phép đối chiếu** — Deep-link mở kết kỳ của nhóm khác hoặc thao tác từ màn báo cáo stale; luồng không mô tả phản hồi/đối chiếu.
- **Ảnh hưởng** — Codex phải tự điền UI/nghiệp vụ và dễ quyền hở.
- **Nguyên nhân** — Danh sách chưa được triển khai thành đặc tả trạng thái.
- **Khắc phục đề xuất** — Bổ sung hợp đồng mỗi UIR theo lát, khóa các nhánh OPEN; xem phụ lục UI mô tả từng luồng.
- **Rủi ro của phương án** — Phân rã quá sớm gây gánh nặng; ưu tiên inflight/finance/permissions trước.
- **Kiểm thử bổ sung** — T35 − deep link/back/reload, lỗi, hết quyền, offline, authoritative/pending cho mọi màn hình có quyền ghi.
- **Owner duyệt và người phụ trách** — Có − duyệt từng lát/hướng ảnh hưởng nghiệp vụ; UX + Owner

## REVIEW-036 · Độ phủ kiểm thử

**P1 · NEED FIX**

- **Mã liên quan** — REQ-GOV-002, DEC-AUD-10/11/14, TC-GOV-002, UI-REV-T01–12
- **Nguồn** — B0.3:212,282–286,386–398; 09_TEST_CASES_EXTRACT.md:8–118; 04_TEST_ACCEPTANCE.md:5–16; UI_ACCEPTANCE_TESTS.md:8–20
- **Kết quả mong đợi** — RTM hai chiều có bằng chứng, phủ phủ định, biên, đồng thời, rollback và hồi quy theo rủi ro.
- **Vấn đề và nội dung thực tế** — 93/93 có TC gốc liên kết, nhưng các hàng chưa liên kết API/schema/quyền thực thi; 100 + 12 đều NOT RUN; một số expected không chứng minh hành vi chính.
- **Tình huống giả lập hoặc phép đối chiếu** — TC-LC-008/009 dùng số mà công thức sai dùng đơn giá trọn kỳ vẫn ra kết quả giống; TC-LC-011 chỉ kiểm ≤, không bắt U bị mất.
- **Ảnh hưởng** — Đạt số lượng mã nhưng bỏ lỗi quan trọng.
- **Nguyên nhân** — Fixture chưa phân biệt thuật toán và điều kiện biên.
- **Khắc phục đề xuất** — Giữ mã gốc; bổ sung fixture snapshot/phạm vi và assert đường sử dụng F/S hợp lệ, kiểm H/K/R/U và các ca mới trong phụ lục.
- **Rủi ro của phương án** — Fixture không hợp lệ nếu tự thay chính sách; ghi rõ ca phụ thuộc OPEN.
- **Kiểm thử bổ sung** — T36 − kiểm truy vết hai chiều, mutate giả định tính theo buổi ngoài phạm vi, U thiếu, fixture không có thứ tự song song giả.
- **Owner duyệt và người phụ trách** — Không đối với tăng độ phủ; có nếu thay expected gốc. QA + tài chính

## REVIEW-037 · Đối soát và báo cáo

**P1 · NEED FIX**

- **Mã liên quan** — REQ-FEE-001/005, REQ-REC-001/002, REQ-B02-004/005/009/011/012, TC-B02-005/009/011/012, UIR-12/13/19
- **Nguồn** — B0.3:78–90,187–195; DATA_MODEL_REVIEW.md:12–16; SCREEN_INVENTORY.md:25; OPEN-FEE-10 (B0.3:413)
- **Kết quả mong đợi** — Phân biệt tiền thực nhận, doanh thu báo cáo, nghĩa vụ/đã phân bổ, nhận trước/dư, tiền ra, pending và số lượng phiếu.
- **Vấn đề và nội dung thực tế** — Bảng mức cao chưa định nghĩa báo cáo kỳ/nhóm và ngày nhận so với ngày ghi/điều chỉnh, tiền nhận trước và phần TM/CK.
- **Tình huống giả lập hoặc phép đối chiếu** — 300.000đ TM+300.000đ CK đã xác nhận, 200.000đ pending tiền mặt; tổng thực nhận 600.000đ. Nếu cộng thêm phân bổ 600.000đ hoặc pending thì báo cáo ra 1.200.000đ hoặc 800.000đ.
- **Ảnh hưởng** — Báo cáo tiền sai, sai đối soát giấy/CK.
- **Nguyên nhân** — Nguồn thuật ngữ có tách nhưng thiếu hợp đồng số liệu và TM/CK.
- **Khắc phục đề xuất** — Chốt từ điển chỉ số, ngày ghi vs ngày nhận, bộ lọc và quy tắc hiện phiếu; giữ tổng tiền và phương thức có checksum nghiệp vụ.
- **Rủi ro của phương án** — Chỉ số mới nếu dùng chữ doanh thu dễ gây nhầm hạch toán; Owner xác nhận thuật ngữ.
- **Kiểm thử bổ sung** — T37 − đủ TM/CK/hỗn hợp, chưa xác nhận, nhận trước, dư, cấn, chi, điều chỉnh, báo cáo theo kỳ/ca/ngày và in lại.
- **Owner duyệt và người phụ trách** — Có − chỉ số và đối soát; Owner + tài chính

## REVIEW-038 · Nguồn yêu cầu nghiệp vụ

**P1 · MISSING SOURCE**

- **Mã liên quan** — REQ-ORG-001–005, REQ-FEE-001–007, REQ-DX-004/005, REQ-GOV-002, TC-ORG-002, TC-DX-004
- **Nguồn** — B0.3:8–13,23–42,75–76,120–127,178,300; SOURCE_GAPS.md:5–8; 07_SOURCE_INVENTORY.md:13–24
- **Kết quả mong đợi** — Mỗi quy tắc ảnh hưởng nghiệp vụ có bản gốc hoặc xác nhận bổ sung rõ phạm vi.
- **Vấn đề và nội dung thực tế** — Thiếu QD/SRC/CHAT gốc, mẫu Excel giả có cấu trúc tương đương, CFG-01, nguồn .35/.36/.38/.39 và dẫn chiếu CR-001; nguồn chat tuition chỉ có ghi nhận.
- **Tình huống giả lập hoặc phép đối chiếu** — Mẫu Excel cập nhật không giữ số 0 đầu hoặc một quan điểm dự thảo được dùng như CR mới.
- **Ảnh hưởng** — Khó xác nhận độ ưu tiên và ngoại lệ nghiệp vụ.
- **Nguyên nhân** — Tên trong inventory và trích yếu không chứng minh nội dung gốc.
- **Khắc phục đề xuất** — Owner cung cấp bản gốc đã lọc hoặc xác nhận lại từng đoạn cần thiết; Excel chỉ mẫu trắng/giả dùng đối chiếu.
- **Rủi ro của phương án** — Sao toàn bộ lịch sử nguy cơ lộ dữ liệu và đưa vào draft cũ.
- **Kiểm thử bổ sung** — T38 − kiểm nguồn/hash/phạm vi, mẫu cấu trúc giả và quy tắc phiên bản, giữ danh sách chưa thu hồi.
- **Owner duyệt và người phụ trách** — Có − xác nhận thay thế nguồn nếu cần; Owner + quản lý tài liệu

## REVIEW-039 · Toàn vẹn gói

**P3 · OK**

- **Mã liên quan** — REQ-GOV-002, TC-GOV-002/004, XR-16
- **Nguồn** — SHA256SUMS.txt:1–28; FILE_INVENTORY.md:5–33; B0.3:180–209,211–280,384–398; 08_BUSINESS_DECISIONS_EXTRACT.md:4–42; 09_TEST_CASES_EXTRACT.md:4–120
- **Kết quả mong đợi** — Tệp trong manifest khớp và các trích đoạn kiểm có đủ mã/expected nguyên văn tại phiên bản này.
- **Vấn đề và nội dung thực tế** — 29 tệp trong ZIP, checksum 28/28 khớp; đối chiếu dòng các bảng quyết định/100 TC và khối B0.3 trong MASTER, không thấy đổi expected.
- **Tình huống giả lập hoặc phép đối chiếu** — TC-LC-009 giữ 187.500→188.000đ ở cả hai bản.
- **Ảnh hưởng** — Giữ truy vết tài liệu; độ đúng nghiệp vụ và phê duyệt vẫn cần kiểm riêng.
- **Nguyên nhân** — Bản trích được duy trì đồng nhất với B0.3 trong ZIP.
- **Khắc phục đề xuất** — Giữ manifest và kiểm đếm mỗi lần xuất; dùng B0.3 làm neo.
- **Rủi ro của phương án** — Chỉ dựa checksum nội bộ không xác minh provenance ngoài ZIP.
- **Kiểm thử bổ sung** — T39 − đối chiếu checksum, mã và expected lại khi phát hành gói tài liệu.
- **Owner duyệt và người phụ trách** — Không; tài liệu + QA

## REVIEW-040 · Can thiệp sau khóa/thực chi

**P0 · OPEN**

- **Mã liên quan** — REQ-ORG-005, REQ-STU-006, REQ-LC-004/006, TC-LC-004/010/012, OPEN-FEE-06/07/09
- **Nguồn** — B0.3:38,98,108,382,409–412; FINANCE_INVARIANTS_REVIEW.md:116,143–146; 05_DEPLOYMENT_AND_OPERATIONS.md:13
- **Kết quả mong đợi** — Giữ lịch sử khóa và tiền đã chi, có hồ sơ ngoại lệ và quy trình sửa đã duyệt.
- **Vấn đề và nội dung thực tế** — B0.3 chặn tự mở và nêu OPEN; chưa có trạng thái tra soát, quyền phê duyệt hoặc dấu vết đảo/điều chỉnh.
- **Tình huống giả lập hoặc phép đối chiếu** — Đã chi 63.000đ cho một nghỉ phép, sau khóa phát hiện lượt học bù hợp lệ hoặc phát hiện chi nhầm; phép tính H mới bằng 0 không được làm biến mất khoản R cũ.
- **Ảnh hưởng** — Sai báo cáo và mất khả năng chứng minh tiền đã ra.
- **Nguyên nhân** — Quy tắc sau khóa và vai trò chưa được Owner quyết.
- **Khắc phục đề xuất** — Trong lát liên quan, chặn xử lý tự động, lưu case/phiên bản và tham chiếu gốc; Owner phê duyệt quy trình điều chỉnh kỳ và đối soát.
- **Rủi ro của phương án** — Phải tiếp nhận khiếu nại trong thời gian chờ; mở quyền quá rộng phá khóa.
- **Kiểm thử bổ sung** — T40 − xuất hiện bù sau khóa, sai sau chi, rollback sai và quyền sửa cá nhân không lan sang tiền.
- **Owner duyệt và người phụ trách** — Có − tất cả chính sách hậu khóa; Owner + tài chính

## REVIEW-041 · Kiểm số ví dụ chuẩn

**P3 · OK**

- **Mã liên quan** — DEC-TUITION-01/02, REQ-LC-005/006, TC-LC-005–009, TC-B02-005/006/013/026
- **Nguồn** — B0.3:188–189,196,209,329–372,388–392; 04_TEST_ACCEPTANCE.md:8
- **Kết quả mong đợi** — Ví dụ chuẩn khớp công thức với dữ kiện được nêu và không đổi DEC-TUITION.
- **Vấn đề và nội dung thực tế** — Các phép tính trong danh mục tài chính khớp số học trong miền dữ kiện đã nêu; TC-B02-026 cần làm rõ tiền đề theo REVIEW-017.
- **Tình huống giả lập hoặc phép đối chiếu** — 500.000×5/8=312.500đ; 312.500÷5×3=187.500đ, quyền lợi 188.000đ.
- **Ảnh hưởng** — Cơ sở số học cho kiểm thử; chưa có kết quả từ app.
- **Nguyên nhân** — Dùng tính phân số và làm tròn tổng một lần theo quyết định.
- **Khắc phục đề xuất** — Giữ fixture số, thêm dữ kiện biên và assert sổ tiền riêng.
- **Rủi ro của phương án** — Ví dụ trung tâm không phân biệt hai công thức khi F/S bằng nhau.
- **Kiểm thử bổ sung** — T41 − tính chính xác lại tất cả fixture và kiểm rounding tổng so từng buổi khi app có.
- **Owner duyệt và người phụ trách** — Không; QA + tài chính

## REVIEW-042 · Tách tiền nhận và phân bổ trực tiếp

**P1 · OPEN**

- **Mã liên quan** — REQ-FEE-003/004/006, REQ-B02-005/013, TC-FEE-003/004, TC-B02-013, UIR-11/12
- **Nguồn** — B0.3:80–84,188,196,242–245; UI_UX_MASTER_SPEC.md:51; UI_PROTOTYPE.html:1 (feeCheck)
- **Kết quả mong đợi** — Một khoản thực nhận có thể lớn hơn số phân bổ; phân biệt còn nợ, nhận trước, nộp dư, và tiền còn chưa phân.
- **Vấn đề và nội dung thực tế** — B0.3 cho tổng phân bổ ≤ tiền nhận và có nộp dư, demo lấy tổng nhận bằng tổng hai ô phân bổ, không có cách biểu diễn 1,1 triệu nhận khi nợ 1 triệu.
- **Tình huống giả lập hoặc phép đối chiếu** — Nợ 500k+500k, nhận 1,1 triệu. Phải có hai dòng 500k, dư 100k và một phiếu 1,1 triệu; form hiện chỉ biểu diễn tổng 1 triệu ở trường hợp tương đương.
- **Ảnh hưởng** — Thất lạc tiền dư hoặc phiếu sai, báo nhầm nợ.
- **Nguyên nhân** — Thiếu trường và phân loại chênh lệch trong draft flow.
- **Khắc phục đề xuất** — Giữ một màn A+, cho thấy tổng nhận, tổng phân bổ, phần dư/nhận trước rõ kỳ đích và cách xác nhận; giữ hạn hai kỳ cùng nhóm.
- **Rủi ro của phương án** — Thêm ô làm chậm thu theo giá gợi ý; chỉ hiện chi tiết khi có chênh hoặc cần sửa.
- **Kiểm thử bổ sung** — T42 − 2 kỳ, kỳ thứ 3/khác nhóm bị chặn, phân bổ thiếu/dư, tiền mặt/CK và xác nhận nộp dư.
- **Owner duyệt và người phụ trách** — Có − xác nhận cách giao diện phân loại; UX + tài chính

## REVIEW-043 · Sĩ số offline

**P1 · NEED FIX**

- **Mã liên quan** — REQ-MU-004, REQ-B02-002/016/022, TC-MU-004, TC-B02-022, UIR-03/09
- **Nguồn** — B0.3:65,185,199,205,235; OFFLINE_SECURITY_REVIEW.md:8–10
- **Kết quả mong đợi** — Tổng thực tế chính xác và giới hạn an toàn tuyệt đối thực thi trong ca thật.
- **Vấn đề và nội dung thực tế** — Offline nhiều máy không biết tổng người tại cùng một thời điểm; không có quy trình kiểm sức chứa tại cửa hoặc giữ suất bù.
- **Tình huống giả lập hoặc phép đối chiếu** — Chỉ còn một suất, hai thiết bị mất mạng cùng đón hai khách. Máy chủ sau đó chặn một lượt nhưng người đã vào phòng.
- **Ảnh hưởng** — Quá sức chứa đã duyệt hoặc dữ liệu sĩ số sai.
- **Nguyên nhân** — Giới hạn vật lý không thể đảm bảo chỉ bằng đối chiếu sau đồng bộ.
- **Khắc phục đề xuất** — Chọn quy trình điều phối vật lý/giữ suất hoặc chặn xác nhận bù sát giới hạn khi mất mạng, phân biệt tạm với vào phòng; giữ điểm danh offline trong MVP.
- **Rủi ro của phương án** — Có thể làm chậm vào lớp, cần hướng dẫn người trực cửa.
- **Kiểm thử bổ sung** — T43 − hai offline tranh suất cuối, ngoại lệ quyền, số liệu chính thức vs thực tế, runbook khi offline toàn bộ.
- **Owner duyệt và người phụ trách** — Có − quy trình tại cửa và sức chứa; Owner + vận hành
