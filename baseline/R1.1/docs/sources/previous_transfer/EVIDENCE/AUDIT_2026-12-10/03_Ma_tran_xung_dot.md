# Ma trận xung đột và đối chiếu chéo

B0.3 là Build-Lop-Hoc_B0.3_Codex.md. MASTER là EDU_FINAL_REVIEW_BEFORE_CODEX_2026-12-10.md. Số trong cột REVIEW mang tiền tố REVIEW-. Phê duyệt có chứng cứ gốc được áp dụng đúng phạm vi.

| XR | Hai nguồn | Kết quả và hướng xử lý | REVIEW |
|---|---|---|---|
| 01 | B0.3:11,43,198; 04_TEST_ACCEPTANCE.md:6; CROSS_REVIEW_MATRIX.md:7 | Mốc 18:45/20:45 nhất quán trong nguồn hiện có. Prompt cũ chưa có nguyên văn. Chốt vắng trong lúc mất mạng còn xung đột hành vi. | 009, 038 |
| 02 | B0.3:37,79,104,108,197,325–344; DATA_MODEL_REVIEW.md:20 | Quota 12 và mẫu số lịch điều chỉnh có thể cho kết quả khác. Miền EXACT chưa chốt. | 012–013 |
| 03 | B0.3:95–98,190,313,350–382; FINANCE_INVARIANTS_REVIEW.md:84–116,161–165 | Tách nghỉ hẳn và hoàn nghỉ phép. Thiếu xử lý nợ/thu thiếu, sử dụng quyền lợi đồng thời và hậu khóa. | 010, 014–015, 019, 040 |
| 04 | B0.3:80–81,97,189,196,209; DATA_MODEL_REVIEW.md:14–16; UI_PROTOTYPE.html:1 | Dư xác nhận, nhận trước có đích tự cấn khi đủ điều kiện. Thiếu tiền đề đã cấn khi Không mở và form không biểu diễn dư. | 017, 042 |
| 05 | B0.3:148–170,187,192,404–405,412; MASTER:11 | Bảng lịch sử chưa cấp thêm quyền. Quyền sửa khoản nhập nhầm còn thiếu quy trình khóa kỳ và phân bổ. | 016, 023 |
| 06 | B0.3:82–90,194–195; ARCHITECTURE_REVIEW.md:10; UI_PROTOTYPE.html:1 | Văn bản nhất quán về CK/pending. Mockup giữ check CK khi đổi HS, thiếu quy tắc correction và phiếu. | 016, 018, 032, 037 |
| 07 | B0.3:62–73,80–81,193,199,201–203; DATA_MODEL_REVIEW.md:7–12 | Chuyển giữ nghĩa vụ kỳ hiện tại. Thiếu mô hình kỳ nối tiếp chéo nhóm và khóa quyền bù theo buổi gốc. | 010–011, 025 |
| 08 | B0.3:185,194,198; OFFLINE_SECURITY_REVIEW.md:8–10; 02_SOURCE_AND_DECISIONS.md:50 | Chốt vắng và lượt offline chưa lên cần cơ chế hòa giải. Cache và thu hồi còn mở. | 002, 009, 018, 021–022 |
| 09 | B0.3:37–38,193,204–205,325–344; DATA_MODEL_REVIEW.md:8–10,20 | Hủy buổi, chốt song song, giới hạn vật lý còn thiếu. | 008, 010, 013, 043 |
| 10 | B0.3:13,132–133,207–209,270–271; ARCHITECTURE_REVIEW.md:8; 03_PRODUCT_ROADMAP.md:14 | Nhắc mở kỳ trong app, Telegram báo cáo nội bộ, Zalo thủ công. Test gốc chưa chứng minh Telegram và tranh chấp lúc 09:00. | 020, 030 |
| 11 | B0.3:114–127,260–269; DATA_MODEL_REVIEW.md:17,19; UI_ACCEPTANCE_TESTS.md:18 | Trống và 0 nhất quán. Thiếu commit stale/atomic, thang điểm và mẫu gốc. | 028–029, 038 |
| 12 | 02_SOURCE_AND_DECISIONS.md:17,47–50; ARCHITECTURE_REVIEW.md:6; 01_EXECUTE_CODEX.md:8 | Trích yếu không kế thừa Rust. OPEN-STACK và A-01 từ V04 cần nguồn gốc có hiệu lực. | 001 |
| 13 | 02_SOURCE_AND_DECISIONS.md:14–45,50; HUONG_DAN_CHU_DU_AN.md:3–10; 00_START_HERE_REVIEW.md:3–11 | Hướng dẫn upload/staging cũ dễ bị dùng như quyền đã được cấp. | 001–003, 038 |
| 14 | B0.3:47–57,83,89–90,145–146; MASTER:39–42; FILE_INVENTORY.md:11–16; UI_PROTOTYPE.html:1; RESPONSIVE_RULES.md:7–11 | MASTER nói thiếu sáu tệp, ZIP có. Prototype lệch trạng thái, bố cục và dấu nhận diện. Mockup gốc còn thiếu. | 004, 006, 031–035, 042 |
| 15 | 02_SOURCE_AND_DECISIONS.md:28–30,49; 05_DEPLOYMENT_AND_OPERATIONS.md:2,5–14; OFFLINE_SECURITY_REVIEW.md:12 | Nhịp backup/restore có trích yếu. RPO/RTO 24 giờ chỉ là đầu mối dự thảo. | 024, 026–027 |
| 16 | B0.3:180–209,211–292,384–413; 08_BUSINESS_DECISIONS_EXTRACT.md:4–42; 09_TEST_CASES_EXTRACT.md:4–120; MASTER:44–373 | Bảng trích khớp. 91 ở khối lịch sử, tổng 100. Hai mục IV và dẫn chiếu Open Items cũ còn gây nhầm. | 005, 036, 039 |
| Bổ sung 01 | B0.3:106,200,202–203; DATA_MODEL_REVIEW.md:7 | 3 trạng thái hồ sơ và 5 trạng thái vòng đời cần ánh xạ. | 007 |
| Bổ sung 02 | B0.3:310–311,350–380,391–395; FINANCE_INVARIANTS_REVIEW.md:84–116 | Ví dụ ADJUSTED cho cùng đơn giá trọn kỳ. Cần assert snapshot/phạm vi buổi và phép tính theo chính sách. | 014–015, 036, 041 |
