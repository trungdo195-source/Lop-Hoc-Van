# Thẩm định tài chính

Các phép tính dùng dữ kiện giả và số hữu tỷ chính xác. Trạng thái phép tính là đối chiếu hồ sơ. Ca phần mềm NOT RUN. B0.3 là Build-Lop-Hoc_B0.3_Codex.md.

## Đối chiếu mỗi ví dụ số về tiền

| Nguồn | Tính độc lập | Kết luận |
|---|---|---|
| B0.3:339 | 600.000×12÷12=600.000đ | EXACT khớp |
| B0.3:340,388 | 600.000×9÷12=450.000đ | EXACT khớp |
| B0.3:341,389 và 04_TEST_ACCEPTANCE.md:8 | 500.000×5÷8=312.500đ | EXACT khớp, không làm tròn nghìn |
| B0.3:342 | 500.000×3÷8=187.500đ | EXACT khớp |
| B0.3:344,390 | 600.000×(12−2)÷12=500.000đ, buổi hủy không tính đã diễn ra | Đúng nếu mẫu số 12 đã xác lập |
| B0.3:366–368,391 | 450.000÷9×2=100.000đ | ADJUSTED khớp |
| B0.3:370–372,392 và 04_TEST_ACCEPTANCE.md:8 | 312.500÷5×3=187.500đ. Làm tròn tổng lên 188.000đ | ADJUSTED khớp. Làm tròn mỗi buổi ra 189.000đ, sai 1.000đ |
| B0.3:249–250 | 500.000÷8=62.500đ, làm tròn đạt 63.000đ cho một buổi | Khớp số ở cả hai fixture. Một ca là quyền lợi nghỉ phép, ca khác là giảm nghĩa vụ do nghỉ hẳn. Nếu đã học bù theo điều kiện, quyền hoàn cho buổi đó bằng 0 |
| B0.3:188 và 04_TEST_ACCEPTANCE.md:8 | 600.000−300.000=300.000, tiếp −200.000=100.000, tiếp −100.000=0 | Đúng. Giữ ba khoản thực nhận; test phiếu cho từng khoản |
| B0.3:189 | 600.000−min(400.000,600.000)=200.000đ | Khớp khi đúng kỳ và đã có nghĩa vụ. Thực nhận giữ 400.000đ khi cấn. Replay giữ kết quả |
| B0.3:191 | H=100.000, cấn toàn bộ K=100.000, R=0, U=0 | Đúng về số. Giữ riêng số phải thu còn lại và khoản thực nhận |
| B0.3:192 | 600.000−100.000=500.000đ | Đúng số thực nhận. Nợ và phiếu phụ thuộc phân bổ/correction còn thiếu |
| B0.3:194–195,244 | Ghi tạm 600.000 khi offline. Chính thức 0 khi còn chờ, sau xác nhận hợp lệ 600.000 và một phiếu. CK chỉ có ảnh vẫn 0 | Khớp ý định, thiếu đối soát hai ID/cùng món tiền |
| B0.3:196 | 200.000+400.000=600.000, nợ mới còn 200.000đ. Ví dụ chỉnh 100.000+500.000, hai kỳ còn 100.000 mỗi kỳ | Khớp tổng và trần từng kỳ |
| B0.3:197 | Kỳ mới 650.000đ, kỳ cũ 600.000đ. Phiếu gốc không đổi | Khớp quy tắc thời điểm. Mức mới đưa ra biên EXACT dưới 1đ |
| B0.3:209 | 600.000−200.000=400.000, 400.000−150.000=250.000đ | Số học đúng. Cần chứng minh nguồn/đích của phần 200.000đ đã cấn |
| B0.3:242 | Hai kỳ 500.000đ, nhận 900.000đ chia 500.000+400.000; còn 100.000đ | Đúng. Một giao dịch và phiếu chi tiết hai kỳ |
| B0.3:243 | Nợ 1.000.000, nhận 1.100.000, dư 100.000đ | Đúng. Dùng dư không tăng thực nhận |
| B0.3:394–396 | H=188.000, K=100.000, R=50.000, U=38.000 là fixture minh họa để kiểm đối soát, nếu chính sách cho chia phần. H vừa tính thì K=R=0, U=H | TC kiểm không vượt H còn yếu. Nếu U bị ghi 10.000đ thay vì 38.000đ, tổng 160.000 vẫn ≤188.000 nhưng thất lạc 28.000đ |
| UI_PROTOTYPE.html:1 (feeCheck) | Mặc định 200.000+400.000=600.000đ. Khi kết hợp và nhập TM 300.000đ, CK suy ra 300.000đ | Demo không hiện số CK cụ thể, không thể hiện dư. REVIEW-032/042 |

Các bảng số lặp trong MASTER:285–324, FINANCE_INVARIANTS_REVIEW.md:69–116 và 08/09 chứa cùng dữ kiện hoặc expected đã kiểm. Ví dụ 55+3=58 ở B0.3:235 là kiểm số học sĩ số, không phải tiền.

## Mô hình đối soát đề xuất

| Hạng mục | Ranh giới và phép kiểm |
|---|---|
| Nghĩa vụ kỳ đầu | S_student=S_full−E_before. F_student=F_full×S_student/S_full. S_full>0, S_student>0 khi ghi nghĩa vụ phát sinh từ một buổi đủ điều kiện. Giữ snapshot buổi và mức phí. Cách xử lý trạng thái chưa xác định cần Owner duyệt, bảo toàn EXACT. |
| Lịch hủy | Buổi bị hủy không được tính có phí hoặc đã diễn ra. Khi chưa chốt 12 hay 11 buổi, ví dụ cùng 600.000/2 buổi đã diễn ra cho 500.000 hoặc 490.909 1/11đ. Với 650.000/12 và còn 11 buổi cho 595.833⅓đ. Xác định miền cấu hình, tránh float và lần làm tròn ngầm ở UI/DB. |
| Hoàn nghỉ phép | H_gốc=(F_student/S_student)×E_refund. H=1.000×floor((H_gốc+500)/1.000). Chỉ chọn buổi thuộc tập phí, nghỉ phép đã duyệt và chưa học bù. Nếu F_student chính xác từ F_full và mẫu số cùng snapshot, đơn giá hai công thức về đại số bằng nhau. Test phải assert nguồn snapshot và danh sách buổi, gồm buổi ngoài phạm vi, buổi đã bù và phiên bản lịch sai. |
| Nghỉ hẳn/tạm nghỉ | Giữ số tham khảo, quyết định, khoản giảm nghĩa vụ và thực chi riêng. Không tự đưa ADJUSTED vào LC-002. Tạm nghỉ/bảo lưu, hủy/thay và hậu khóa cần nghiệp vụ riêng. |
| Khoản thực nhận | Một giao dịch gốc mỗi lần xác nhận. Tổng thành phần TM+CK bằng tổng nhận đã xác nhận. Không lấy ảnh/pending/giá trị hiển thị hay tổng phân bổ làm bằng chứng dòng tiền. Tổng doanh thu quản trị cần tên/chính sách riêng đã duyệt. |
| Phân bổ và dư | Nợ còn lại theo B02-005 là nghĩa vụ trừ phân bổ hợp lệ, kết hợp chỉ những điều chỉnh/offset được duyệt theo chính sách. Không vượt nợ đích và nguồn sẵn có. Phần dư/nhận trước chưa dùng cần cấu phần và đích riêng, tránh ghi nhận lần hai khi phân bổ. |
| Cấn/chi | Với một kết quả ổn định sau khi ghi đủ, H=K+R+U và các phần không âm. Theo dõi khoản đang giữ trước khi chi tách khỏi đã thực chi, để tránh hai thiết bị cùng tiêu U. Ví dụ H=188.000, K=120.000 và R=100.000 thì vượt 32.000đ. |
| Chưa thu đủ | Thu 100.000 nhưng quyền lợi 188.000. Phần xử lý cần chính sách giới hạn tiền chi, cấn nợ, kỳ áp dụng và xử lý U, thuộc OPEN-FEE-03/04/10. Giữ công thức H và không tự áp lựa chọn. |
| Correction/phiếu | Giữ phiếu và dòng gốc, bản điều chỉnh có lý do, người/giờ và tác động tiền/đích. Phân biệt sửa sai ghi nhận và trả tiền thực tế. Nếu thu 600.000, đã phân 200.000 về kỳ khóa và 400.000 kỳ mở, sửa -100.000 mà giữ phân bổ sẽ vượt nguồn 100.000. |
| Khóa kỳ/đối soát | Trước và sau khóa cần đối soát theo từng đồng, TM/CK và nguồn. Khi phát hiện đã chi 63.000đ nhầm do bù sau khóa, lịch sử R vẫn phải tồn tại, lấy OPEN-FEE-06/07/09 làm điều kiện quyết định xử lý. |

Các phát hiện tiền P0/P1 và test theo từng case nằm ở REVIEW-010, 012–020, 037, 040–042. Phần xác nhận CK/TM, phát hành chứng từ, theo dõi số phiếu tạm, thu nhiều lần, hủy và khôi phục được kiểm cùng sổ, API và UI ở T12–T20, T26, T32, T37, T40–T42.
