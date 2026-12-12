# Phụ lục cập nhật Owner Review — 11/12/2026
Áp dụng cùng PDF EDU_MASTER_PRODUCT_SPEC_OWNER_REVIEW.pdf ngày 10/12/2026. PDF cũ giữ lịch sử, **không dùng số tiền cũ hoặc phương án miền tiền chưa chốt làm căn cứ thực thi**. Phụ lục này chỉ là chỉ dẫn đọc, không phải sổ quyết định mới; nguồn chuẩn DECISION_REGISTER/MASTER_SPEC và register hiệu lực. Không thay các mục ngoài phạm vi được Owner duyệt.

| Vị trí PDF cũ | Nội dung hiệu lực |
|---|---|
| Trang 36, 89–90; Mục 6.1–6.2 | EXACT: H=H_gốc=F_student/S_student×E_refund; học trọn kỳ F_full/S_full×E_refund. Không làm tròn; 1 buổi khối 8/10=62.500đ; 3 buổi=187.500đ. F_student tính theo DEC-TUITION-01. O-04 A guard nguyên đồng; 650.000/12 chặn cấu hình, 660.000/12 đạt điều kiện; 600.000/11 do biến động mẫu số chặn tự xác lập và đối soát. Snapshot/quota còn OPEN. |
| Trang 76 UIR-14 | Wireframe cập nhật: H=187.500đ, K=100.000đ, R=0, U=87.500đ; nếu đã chi 50.000đ thì U=37.500đ. Xem UIR-14_WIREFRAME.html. Đây là fixture có điều kiện, không duyệt cấn/chi. |
| Trang 92–93 OPEN-FEE-03/04/07 | H/K/R/U như trên; OPEN-FEE-07: đã chi 62.500đ, H tính lại 0 không xóa R lịch sử; tất cả vẫn OPEN. |
| Trang 127, 177, 206 TC-B02-014 | Nhánh đổi học phí giả 660.000/12 đạt guard; 650.000/12 chặn lưu; không đổi kỳ/chứng từ lịch sử. Expected gốc ở phụ lục giữ nguyên. |
| Trang 140 Kịch bản 06 | HS khối 8 đã nộp 500.000đ, nghỉ hẳn còn 3 buổi hợp lệ chưa diễn ra: giảm tham khảo 187.500đ, chỉ sau GV duyệt đủ điều kiện; không tự thực chi. |
| Trang 142 TC-FIN-LEDGER-01 | H=187.500, K=100.000, R=50.000, U=37.500; U sai=10.000 thì thiếu 27.500đ. TC-FIN-SNAPSHOT-01 thêm guard. |
| Trang 153–154 O-04/O-05 | O-04 A đã chốt riêng miền tiền nguyên đồng; snapshot, mẫu số, kỳ nối, hạn/buổi 4 và đích 200k/400k vẫn OPEN; O-05/10 OPEN-FEE không đổi. |
| Trang 183,185,217,220 | REQ-LC-001/002/006 và TC-LC-001/002/009: EXACT, 62.500đ và 187.500đ; cột expected gốc là lịch sử. |
| Trang 240–243,246,260–261 | REVIEW-012 đã giải quyết chính sách miền tiền; REV-T10/12/13/14/15/19/36/37/40/41 theo AUDIT_TEST_REGISTER mới. REVIEW-040 minh họa 62.500đ, OPEN-FEE-07 OPEN; REVIEW-039 giữ nguyên câu lịch sử “TC-LC-009 giữ 187.500→188.000đ ở cả hai bản”. |
| Các trang liên quan khác | Ưu tiên các register hiệu lực mới; không áp dụng câu làm tròn lịch sử. |

Không có dữ liệu thật; mockup/fixture chưa chạy. Trạng thái lịch sử trước 16:35 ngày 11/12/2026: Mốc A chưa đạt; GATE-G1 BLOCKED. Hiện hành theo DECISION_REGISTER: Mốc A được Owner chấp thuận phạm vi thiết kế S0/S1, GATE-G1 = OPEN_OWNER_SCOPE_S0_S1, preflight bắt buộc; không phải SEC/app PASS. O-04/OPEN-FEE giữ phạm vi đã chốt/chưa chốt như trên.
