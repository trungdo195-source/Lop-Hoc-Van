# Build Lớp Học — Master Spec, quyết định và kiểm thử B0.3
08/12/2026 · Bản kế thừa B0.2, bổ sung có kiểm soát quyết định học phí học sinh mới giữa kỳ DEC-TUITION-01/02. Không thay thế lịch sử B0.2; G1 và nghiệm thu phần mềm chưa hoàn tất.

## Cách dùng cho Codex

Đọc tài liệu này trước các bản B0.1 và gói demo AI Studio. Giữ bản gốc làm lịch sử. Phần I là đặc tả kế thừa đã hòa giải các dòng mâu thuẫn trực tiếp. Phần II là đăng ký phê duyệt, yêu cầu mới và ca nghiệm thu; Phần III giữ mã RTM cũ. Khi có xung đột, áp dụng quyết định có nguồn duyệt mới hơn trong đúng phạm vi. Không coi việc duyệt nghiệp vụ là PASS của ứng dụng.

- [Đợt 1: 10 quyết định và quyền tài khoản](https://chatgpt.com/c/6b100793-77b0-83ec-a15e-96ee836ce266?messageId=ced0373a-10c9-4f10-aec3-6bf9c7383bbb)
- [Đợt 2: 6 quyết định](https://chatgpt.com/c/6b100793-77b0-83ec-a15e-96ee836ce266?messageId=ddb1c005-9a94-4b88-a838-251ff010e665)
- [Đợt 3: 8 quyết định](https://chatgpt.com/c/6b100793-77b0-83ec-a15e-96ee836ce266?messageId=4d058075-4a92-4052-89c4-0252453ee0ac)
- Ngày 03/12/2026, chủ lớp xác nhận trực tiếp trong chat Dot: đóng điểm danh trước tan học 15 phút, sửa riêng nếu sót; đồng ý tự cấn tiền nhận trước khi đủ điều kiện, danh sách hoàn nếu không mở lớp; nhắc mở kỳ cho cả hai vợ chồng ở buổi cuối và hằng ngày lúc 09:00.
- Nguồn kế thừa: Master Spec, RTM và Open Items B0.1 (02/12/2026). Gói đề xuất đợt 4 không được tự nâng thành đã duyệt.
- Lựa chọn triển khai cho luồng nhắc: thông báo nội bộ theo tài khoản; chưa chọn kênh ngoài. Thông báo đầu trong buổi cuối; các ngày sau cố định 09:00 giờ Việt Nam. Xác nhận Không mở là nhánh kết thúc để xử lý hoàn, không phải để tiếp tục nhắc mở kỳ mãi.

# Phần I · Đặc tả nghiệp vụ kế thừa

## Phạm vi và thuật ngữ
Lớp Ngữ văn gia đình; phòng khoảng 70 m², dự kiến vận hành 60–70 em/ca, không phải sức chứa pháp lý. 339 dòng nguồn theo báo cáo QC, chưa xác minh danh tính; không dùng TEST làm dữ liệu thực. Khối 12 ngoài phạm vi. HS = học sinh; PH = phụ huynh; GV = giáo viên; kỳ = kỳ học phí theo số buổi có phí; ca = cửa sổ học thực tế; nhóm đăng ký khác nhóm học bù; thực nhận khác nghĩa vụ và phân bổ; khóa màn hình khác khóa kỳ.

## Yêu cầu kế thừa
Các điều khoản sau là đặc tả hợp nhất ở mức nghiệp vụ; điều kiện, ngoại lệ và test tương ứng nằm trong RTM. Nhãn “kế thừa” không thay cho chứng cứ gốc; nếu nguồn thiếu thì G1 chưa được thông qua. Không coi toàn bộ UI hoặc data schema đã chốt.

### GOV — EDU-QD-SDLC-01 B; EDU-QC-01–08; G1–G6 phương pháp C (kế thừa, cần nguồn gốc G1–G6)
Căn cứ: SRC-37, SRC-34, SRC-33, SRC-35, SRC-14, CHAT-01. Trạng thái nguồn: Hiệu lực SDLC/QC; G1–G6 chỉ có bản tổng hợp.

- **REQ-GOV-001** — EDU-QC-01–08: rà ảnh hưởng, cảnh báo, đối chiếu UI/nghiệp vụ/file/báo cáo, tự sửa nhỏ, kiểm lại, chặn lỗi quan trọng, công khai chưa kiểm, lưu lịch sử.
- **REQ-GOV-002** — SDLC-01–10: nguồn chuẩn, gói trước/sau duyệt, RTM hai chiều, CR/BUG, gates, test bằng chứng, bàn giao, lưu phiên, độc lập.
- **REQ-GOV-003** — Không mặc định lựa chọn phê duyệt; phiếu A/B/C và góp ý, không đưa tải ảnh góp ý vào phạm vi sản phẩm.
- **REQ-GOV-004** — Bảo mật dữ liệu học sinh, không tự chia sẻ ra bên ngoài; test/handover dùng dữ liệu giả lập; không đưa secrets.

### ORG — EDU-QD-09 B, QD-13 C; bối cảnh lớp học
Căn cứ: SRC-47, SRC-14. Trạng thái nguồn: Kế thừa; QD gốc chưa đối chiếu.

- **REQ-ORG-001** — Quản lý 5 nhóm 8, 9A, 9B, 10A, 10B; khối 12 ngoài phạm vi.
- **REQ-ORG-002** — Khối 8/10: 500.000đ/8 buổi; khối 9: 600.000đ/12 buổi; 9 học 3 buổi/tuần, 10 học 2.
- **REQ-ORG-003** — Tách năm học, nhóm, ca, buổi và kỳ; lịch lặp và ngoại lệ từng buổi; tên nhóm linh hoạt.
- **REQ-ORG-004** — GV hủy buổi không tính phí; buổi thay thế hoặc kéo dài kỳ đến đủ số buổi có phí; tăng cường riêng.
- **REQ-ORG-005** — Khóa kỳ phối hợp nhóm song song để bảo toàn quyền học bù gốc; không ghi đè kỳ khóa.

### ATT — Dashboard V2.2 A; thời gian điểm danh và góp ý QC2
Căn cứ: SRC-17, SRC-12, SRC-14, CHAT-02. Trạng thái nguồn: Đã duyệt hướng, mốc giờ theo tổng hợp.

- **REQ-ATT-001** — Cửa sổ điểm danh đóng 15 phút trước giờ tan học. 9A mở 17:00, bắt đầu 17:30, mốc giữa 18:00, đóng 18:45, kết thúc 19:00; 9B tương ứng 19:00/19:30/20:00/20:45/21:00. Quy tắc chốt vắng/sửa riêng: REQ-B02-015.
- **REQ-ATT-002** — Đi trễ chỉ khi quá 15 phút kể từ bắt đầu ca thực tế.
- **REQ-ATT-003** — Phân biệt ca chính thức đến giờ đóng và đóng màn hình thao tác. Không dùng việc đóng màn hình để kết luận vắng. Sửa sót sau đóng theo REQ-B02-015, không cần mở lại toàn bộ ca.
- **REQ-ATT-004** — Chuyên cần có đúng giờ, trễ, nghỉ có phép có lý do/xác nhận, nghỉ không phép; buổi hủy riêng.
- **REQ-ATT-005** — Mặc định Chưa đến, sắp theo tên gọi tiếng Việt rồi họ tên và ID; Tất cả chưa đến trước.
- **REQ-ATT-006** — Danh sách cuộn riêng, giữ vị trí; phản hồi xanh 1,2 giây không chặn thao tác, sau đó chuyển dòng khỏi Chưa đến.
- **REQ-ATT-007** — Lọc trùng tên chỉ trong nhóm và tab đang chọn; ngoài nhóm chỉ xuất hiện khi chủ động tìm tên/mã hoặc quét.
- **REQ-ATT-008** — Quét mã và tìm tay cùng luồng; đúng nhóm tự điểm danh, không tăng sĩ số khi quét lại.
- **REQ-ATT-009** — 5/10 lượt vừa đến có giờ, nhóm gốc/thực tế, học phí; thu tại dòng; trạng thái điểm danh và học phí độc lập.

### CARD — CARD-01; nhận diện V2.2 A
Căn cứ: SRC-17, SRC-31, SRC-14. Trạng thái nguồn: Đã duyệt hướng; kỹ thuật thẻ còn mở.

- **REQ-CARD-001** — Mã HS lâu dài, thẻ có họ tên, nhóm, mã HS, QR và barcode; ảnh nếu có; không bắt buộc thẻ để điểm danh.
- **REQ-CARD-002** — Chỉ trùng họ tên mới có ký hiệu; 01 tròn #0055C7, 02 vuông #7825B5, 03 lục giác #665019, chữ trắng; đồng nhất thẻ/màn hình; không gộp theo tên.

### MU — Học bù; LC-02 A; V2.3 A
Căn cứ: SRC-08, SRC-41, SRC-14, CHAT-02. Trạng thái nguồn: Đã duyệt nguyên tắc; lịch/nội dung thật còn thiếu.

- **REQ-MU-001** — Học bù không giới hạn lượt hợp lệ, chỉ cùng khối; gắn buổi/kỳ/nhóm/nội dung gốc và buổi thực tế, không thay nhóm đăng ký, không thu phí.
- **REQ-MU-002** — Mỗi quyền theo từng buổi gốc, chỉ dùng một lần; không mất các quyền còn lại; không dùng quyền đã hoàn hoặc kỳ gốc đã khóa.
- **REQ-MU-003** — Không cho bù khác khối hoặc thiếu quyền hợp lệ; khác nội dung chỉ cảnh báo và ghi nhận theo REQ-B02-016. Không suy từ số thứ tự buổi.
- **REQ-MU-004** — Báo sĩ số đăng ký và khách học bù, tổng người thực tế; chuyên cần gốc không đếm trùng.

### TR — V2.3 A; V2.2 B kế thừa; chặn khác khối
Căn cứ: SRC-08, SRC-45, SRC-14, CHAT-02. Trạng thái nguồn: Đã duyệt V2.3; không mở rộng khác khối.

- **REQ-TR-001** — Chuyển nhóm lâu dài chỉ cùng khối, chọn hiện tại/buổi sau/kỳ sau; kiểm tra tiến độ, nội dung, kỳ, phí, quyền, sĩ số.
- **REQ-TR-002** — Chuyển hiện tại nếu có mặt thì một xác nhận chuyển và điểm danh; nếu chưa đến chỉ chuyển.
- **REQ-TR-003** — Chuyển tương lai áp dụng đúng buổi/kỳ hiệu lực; giữ nhóm lịch sử, ID, nghĩa vụ và quyền gốc; không tự chuyển dư/nợ.
- **REQ-TR-004** — Thay đổi chuyển nhóm và điểm danh phải đồng thời hoặc không ghi.

### FEE — 01.07.35, .36 A + CR-001, .38 A, .39 A, .40 A; A+ V6.3 A
Căn cứ: SRC-01, SRC-04, SRC-21, SRC-14. Trạng thái nguồn: Đã duyệt giới hạn; .35/.36/.38/.39 cần truy bản gốc.

- **REQ-FEE-001** — Thu trọn gói theo kỳ; hạn cuối kỳ, kỳ mới thu từ buổi cuối kỳ cũ; sang kỳ mới theo dõi cả hai nghĩa vụ; báo từ buổi 4 còn hạn/quá hạn.
- **REQ-FEE-002** — HS mới giữa kỳ tính nghĩa vụ kỳ đầu theo số buổi đủ điều kiện; kỳ sau trọn gói; trước lần có mặt không tự tạo nghĩa vụ từ dự kiến.
- **REQ-FEE-003** — Luồng phân bổ trực tiếp nhiều nhất 2 kỳ liên tiếp cùng HS/nhóm có nghĩa vụ xác lập; gợi ý kỳ trước trước, cho chỉnh, không vượt nợ hay tiền nhận. Tiền trả trước theo kỳ đích xử lý riêng tại REQ-B02-006.
- **REQ-FEE-004** — Nộp dư lưu riêng, không tự chuyển kỳ; áp dụng dư chỉ cho kỳ kế trực tiếp đúng HS/nhóm có nghĩa vụ, cần xác nhận; không tạo tiền thực nhận mới.
- **REQ-FEE-005** — TM, CK, TM/CK; chỉ nhập CK đã xác nhận thực nhận; ảnh tùy chọn không thay xác nhận; không tự xác minh ngân hàng.
- **REQ-FEE-006** — Một màn hình A+ V6.3, nhãn Học phí còn phải đóng, chỉnh Lần này đóng từng kỳ, tên kỳ và ngày khi biết; không lẫn dự kiến với số thực nhận.
- **REQ-FEE-007** — Không thu trùng khi gửi lại/bấm nhiều lần; cho phép một kỳ đóng nhiều lần theo REQ-B02-005, giữ lịch sử và không tự ghi qua khóa kỳ.

### REC — P1 A; thuật ngữ C; phản hồi phiếu thu QC4
Căn cứ: SRC-20, SRC-21, SRC-04, SRC-47, CHAT-03. Trạng thái nguồn: P1 đã duyệt; yêu cầu in/chi tiết; A5 là lựa chọn thử, chưa duyệt.

- **REQ-REC-001** — P1 một phiếu chung cho một khoản thực nhận, chi tiết từng kỳ; họ tên, nhóm đăng ký, ngày thu, kỳ/thời gian, phương thức/từng thành phần, tổng thực nhận.
- **REQ-REC-002** — Phiếu phải có thông tin cụ thể và nút in; xem/in lại không phát sinh khoản thu; dữ liệu lịch sử thiếu không bịa chứng từ.

### LC — V2.1 B; LC-01–04 A; hoàn cuối kỳ
Căn cứ: SRC-45, SRC-24, SRC-08, SRC-41, SRC-14, SRC-47. Trạng thái nguồn: Đã duyệt nguyên tắc; ngoại lệ tài chính mở.

- **REQ-LC-001** — Nghỉ có phép đủ điều kiện được hoàn một lần cuối kỳ; học phí kỳ/số buổi có phí × số buổi đủ điều kiện; làm tròn tổng nghìn gần nhất nửa lên; buổi học bù không hoàn.
- **REQ-LC-002** — Ngừng học giữa kỳ: GV duyệt giảm theo buổi hợp lệ chưa diễn ra từ hiệu lực; làm tròn tổng nghìn; không tính trùng với hoàn nghỉ phép; đối chiếu đã thu/nợ/dư.
- **REQ-LC-003** — Tiền nhận trước nhập học lưu riêng chưa phân bổ; khi nhập học đối chiếu nghĩa vụ và xác nhận; không tạo khoản thực nhận lần hai.
- **REQ-LC-004** — Tách duyệt giảm/hoàn và thực chi. Khoản đủ điều kiện có thể hoàn hoặc cấn kỳ sau theo REQ-B02-008. Không tự sửa kỳ đã khóa; luồng không mở kỳ xử lý theo REQ-B02-026.

### STU — V1.4 A; hồ sơ V2.0 B; V2.1 B
Căn cứ: SRC-15, SRC-23, SRC-24, SRC-45, SRC-14. Trạng thái nguồn: Đã duyệt thiết kế.

- **REQ-STU-001** — Đăng ký 5 trường: khối, nhóm, họ tên bắt buộc; SĐT PH và trường tùy chọn; điền sẵn nhóm ca, tự ghi thời gian đăng ký.
- **REQ-STU-002** — Chỉ đăng ký hoặc Lưu & điểm danh đúng ca; lần có mặt hợp lệ đầu tiên (kể cả trễ) xác lập nhập học, không tự vắng trước đó.
- **REQ-STU-003** — Trùng tên cảnh báo, không tự gộp; HS quay lại giữ ID và tạo đợt mới; giữ ngày nhập học đầu tiên và lịch sử.
- **REQ-STU-004** — Hồ sơ tập trung 3 trạng thái chờ nhập học/đang học/ngừng học; sửa tên/SĐT/trường/ảnh tại nguồn; nhóm, ngày nhập học, phí, điểm qua nghiệp vụ riêng.
- **REQ-STU-005** — Ngừng học có ngày hiệu lực, xem trước ảnh hưởng; không xóa lịch sử, không tự vắng sau hiệu lực, không tự hoàn.
- **REQ-STU-006** — Sửa lần điểm danh đầu phải đối chiếu lại nhập học và cảnh báo tài chính; không tự sửa giao dịch/kỳ khóa.
- **REQ-STU-007** — Trường chính khóa tùy chọn, danh mục/ lọc theo trường, không là nhóm phí; giáo viên cung cấp đề cương, không tự suy diễn.

### LEARN — Tiến độ V2.1 A; Smart Entry V3.1 B/V3.2
Căn cứ: SRC-38, SRC-40, SRC-43, SRC-18, SRC-14. Trạng thái nguồn: Đã duyệt thiết kế.

- **REQ-LEARN-001** — Nội dung dạy nhập một lần theo buổi thực tế; đánh giá SGK/vở/bút xanh đỏ, chuẩn bị bài/bài tập, tập trung, ghi chú, điểm khi kiểm tra.
- **REQ-LEARN-002** — Mức tốt/chưa đầy đủ/không hoàn thành/chưa đánh giá; không mặc định tốt; điểm 0 khác trống.
- **REQ-LEARN-003** — Chuyên cần lấy từ điểm danh, không đếm trùng bù, không tính hủy/chưa tổng kết; biểu đồ điểm toàn khóa xuyên kỳ/nhóm, không xếp hạng.
- **REQ-LEARN-004** — Phiếu từng buổi/tổng hợp hướng A4, nhận xét GV, in/PDF/gửi riêng sau kiểm tra; không chứa nợ.
- **REQ-LEARN-005** — Smart Entry nhập trực tiếp/Excel/dán; lọc khối/nhóm/trường/HS/buổi/tuần/tháng/kỳ; đánh giá hàng loạt sau quan sát, sửa cá nhân, nhiều bài.

### DX — Data Exchange V1 B; QC A; Excel V1.4 A
Căn cứ: SRC-18, SRC-33, SRC-15. Trạng thái nguồn: Đã duyệt thiết kế; importer chưa nghiệm thu.

- **REQ-DX-001** — Excel cập nhật có thể nhập lại, Excel báo cáo không import, PDF/in riêng; bộ lọc/phạm vi/quyền thống nhất.
- **REQ-DX-002** — Preview cũ/mới, kiểm tra mã/đích/trùng/lỗi/phiên bản; ô trống giữ nguyên, 0 hợp lệ; xung đột không ghi đè.
- **REQ-DX-003** — Smart Entry học tập không sửa học phí/chuyên cần; nhập hồ sơ không tự xác nhận thanh toán lịch sử.
- **REQ-DX-004** — Mẫu mới V1.4 5 cột; cập nhật 6 cột ID/khối/nhóm chỉ đọc, tên/SĐT/trường sửa được; kiểm tra cặp khối/nhóm, dòng thiếu/trùng.
- **REQ-DX-005** — Hỗ trợ ánh xạ Excel cũ, giữ file gốc, không suy diễn ô trống/X/mã nhóm hoặc CK thiếu tiền thành giao dịch/học bù thật.

### NT — Thông báo V1 B
Căn cứ: SRC-42, SRC-31. Trạng thái nguồn: Đã duyệt hướng; tần suất mở.

- **REQ-NT-001** — Telegram tự động báo cáo nội bộ; Zalo cá nhân tạo nội dung để người vận hành kiểm tra gửi thủ công; chưa OA.
- **REQ-NT-002** — Từ buổi 4 báo chưa nộp, phân biệt còn hạn/quá hạn; kiểm tra số dư trước gửi; không công khai nợ.

### RBAC — EDU-QD-RBAC-01 B
Căn cứ: SRC-36. Trạng thái nguồn: Đã duyệt bảng quyền.

- **REQ-RBAC-001** — Tài khoản riêng và quyền theo cấu hình; bảng dưới là mốc mẫu lịch sử, không phải giới hạn cứng. Quyền hai quản trị viên và mẹ vợ theo REQ-B02-004.
- **REQ-RBAC-002** — Vai trò hỗ trợ mẫu chỉ có quyền được cấp; quyền tùy chỉnh và phạm vi áp dụng được kiểm tra tại máy chủ. Không mặc định cấp các quyền chưa duyệt.
- **REQ-RBAC-003** — Tách quyền duyệt/hoàn thực trả/nhập điểm và quyền quản trị tài khoản; kiểm quyền theo cấu hình, không vượt khóa kỳ. Quy trình duyệt nghiệp vụ và thực chi vẫn riêng.

### UI — Dashboard V2.2 A; góp ý mobile QC3/QC4
Căn cứ: SRC-17, SRC-14, CHAT-03. Trạng thái nguồn: Hướng duyệt; token thiết kế chưa chốt toàn bộ.

- **REQ-UI-001** — Desktop/tablet danh sách chính + nhật ký phụ; mobile xếp dọc/thu gọn; không tràn ngang; nút gọn, giữ nhận diện khi cuộn; TEST tách luồng vận hành.
- **REQ-UI-002** — Góp ý thu phí: dùng từ dễ hiểu, không hiện tiền dư/nhận trước 0, không nhãn quá hạn cho kỳ đã đủ; không thêm popup sau điểm danh.

## Bảng mẫu quyền B0.1 (lịch sử, không áp đặt lên tài khoản cụ thể)
| Chức năng | Quản trị | Giáo viên | Hỗ trợ |
|---|---|---|---|
| Điểm danh | T | T | T |
| Thu học phí | T | T | T |
| Xem/in phiếu | T | T | T |
| Đăng ký nhanh | T | T | T |
| Học bù cùng khối | T | T | T |
| Chuyển nhóm lâu dài | T | T | — |
| Chỉnh hồ sơ | T | T | — |
| Ngừng học/học lại | T | T | — |
| Duyệt giảm phí | — | T | — |
| Duyệt hoàn nghỉ phép | — | T | — |
| Thực hiện hoàn tiền | T | T | — |
| Nhập điểm/đánh giá | X | T | — |
| Xem kết quả học tập | T | T | — |
| Báo cáo tài chính tổng thể | T | T | — |
| Cấu hình lịch/học phí | T | X | — |
| Nhập xuất Excel toàn bộ | T | T | — |
| Quản lý tài khoản | T | — | — |
| Sao lưu/phục hồi | T | — | — |

T = thao tác; X = chỉ xem; — = không cấp trong mẫu cũ. Mặc định không cấp quyền ngoài phạm vi; các quyền đã duyệt tại REQ-B02-004 có hiệu lực.

## Ràng buộc thiết kế và dữ liệu (đề xuất kỹ thuật thực thi, chưa duyệt schema)
- Học sinh ID ổn định; đợt đăng ký có hiệu lực và lịch sử nhóm; buổi có ID, kỳ, nhóm, nội dung; quyền bù tham chiếu buổi gốc và lượt thực tế; nghĩa vụ gắn HS/nhóm/kỳ; giao dịch thực nhận tách phân bổ/phiếu, giảm/hoàn và chi thực tế. Không dùng một cờ Có/Không thay nhiều quyền.
- UI: mỗi REQ có trạng thái cần đặc tả riêng tại G1; chưa chốt đầy đủ wireframe, token, kích thước thẻ, API, DB, lưu trữ hoặc hạ tầng.
- Không mở cổng phụ huynh hoặc đăng ký công khai. Tạo nhân viên nội bộ theo REQ-B02-004.

## Những quyết định không được đưa vào baseline hiệu lực
CFG-01 V1.0 B còn chờ duyệt (ngoại lệ theo nhóm/thời điểm hiệu lực, preview); thiết kế chi tiết phiếu thu A5, cơ chế camera/QR, công nghệ, báo cáo tổng thể, bảo mật/sao lưu, lịch thật và chính sách tài chính ngoại lệ còn mở. Xem 05_Open_Items.md.

# Phần II · 24 quyết định và 2 luồng chốt mới

| Phê duyệt | Yêu cầu B0.2 | Đối chiếu B0.1 | Hành vi cần triển khai | Ca kiểm thử | Kết quả mong đợi (dữ liệu giả lập) | Trạng thái |
|---|---|---|---|---|---|---|
| PRODUCT-01 B | REQ-B02-001 | ORG-001/GOV-004 | MVP phục vụ nội bộ lớp gia đình, kiến trúc có thể mở rộng; không đăng ký công khai, bán dịch vụ hoặc vận hành nhiều trung tâm. | TC-B02-001 | Khách chưa có tài khoản không tự đăng ký; quản trị viên thêm tài khoản nhân viên trong phạm vi lớp. | NOT RUN |
| PRODUCT-02 B | REQ-B02-002 | ATT-008/009 | Điểm danh offline bắt buộc ngay MVP. Với ca đã tải, cho tìm/quét và ghi nhận trên thiết bị; phân biệt số liệu cục bộ/chờ đồng bộ, giữ lượt khi đóng/mở ứng dụng. | TC-B02-002 | Tải ca, ngắt mạng, điểm danh thủ công và quét; mở lại, nối mạng, gửi lại; mỗi học sinh chỉ có một lượt hợp lệ. Thiết bị chưa tải ca không giả báo có dữ liệu. | NOT RUN |
| COST-01 B | REQ-B02-003 | GAP-12 | Mục tiêu hạ tầng 100.000–300.000đ/tháng cho hosting, cơ sở dữ liệu, lưu trữ; không gồm ChatGPT/Codex, thiết bị, tên miền và dịch vụ thông báo ngoài. Không tự mua hoặc cam kết chi phí. | TC-B02-003 | Bản dự toán liệt kê từng khoản, tổng, phạm vi loại trừ, và đánh dấu khoản vượt mục tiêu; không coi đây là báo giá đã xác minh. | NOT RUN |
| USER-01 B + bổ sung | REQ-B02-004 | RBAC-001–003 | Tài khoản riêng, Cài đặt tạo nhân viên và tùy chỉnh hành động/phạm vi; vợ có quyền quản trị ngang chủ lớp. Mẹ vợ xem tổng doanh thu và tự sửa khoản thu nhập nhầm, không cần chủ lớp duyệt lại. Không mặc định thêm quyền khác; kiểm tra quyền và lưu người thao tác. | TC-B02-004 | Hai quản trị viên có cùng quyền quản trị. Mẹ vợ xem tổng doanh thu và sửa sai được; nhân viên chưa được cấp quyền bị từ chối; chức năng học bù được cấp vẫn hoạt động. | NOT RUN |
| TUI-01 B | REQ-B02-005 | FEE-001/007 | Một nghĩa vụ theo kỳ nhận nhiều khoản thực thu riêng; số còn nợ bằng nghĩa vụ trừ phần đã phân bổ hợp lệ. Không biến thành thu phí theo buổi. | TC-B02-005 | Nghĩa vụ 600.000đ, thu 300.000đ + 200.000đ + 100.000đ, còn nợ lần lượt 300.000đ, 100.000đ, 0đ; giữ ba giao dịch. | NOT RUN |
| TUI-02 B + chốt 03/12 | REQ-B02-006 | FEE-003/004, LC-003 | Ghi tiền nhận trước theo học sinh và kỳ đích nếu đã chỉ định. Khi kỳ đích mở và nghĩa vụ tương ứng đã xác lập, tự cấn tối đa bằng số dư và số còn phải thu; lưu kết quả; không tăng thực thu, không sinh phiếu lần hai. Không có kỳ rõ, học sinh chuyển nhóm/nghỉ trước khi cấn hoặc dữ liệu xung đột: chuyển Cần đối chiếu. Không tự bỏ giới hạn phân bổ hiện hành ngoài phạm vi chốt này. | TC-B02-006 | Đã nhận trước 400.000đ cho kỳ phù hợp phí 600.000đ; trước khi có nghĩa vụ không cấn; sau khi có nghĩa vụ còn 200.000đ. Chạy lặp không cấn lần hai. Chuyển nhóm hoặc khoản chưa chỉ định không tự cấn. | NOT RUN |
| TUI-03 C | REQ-B02-007 | LC-002 | Nghỉ hẳn giữa kỳ xử lý theo từng trường hợp. Số hoàn tham khảo tách quyết định của người có quyền và tiền thực chi; lưu lý do, không tự hoàn. | TC-B02-007 | Hệ thống có thể tính số tham khảo, nhưng chưa duyệt thì không đổi trạng thái hoàn và không phát sinh chi. | NOT RUN |
| TUI-04 C | REQ-B02-008 | LC-004 | Khoản hoàn đủ điều kiện được chọn hoàn thực trả hoặc cấn kỳ sau, theo dõi riêng và chống áp dụng hai lần. Giữ rào chắn kỳ đã khóa. | TC-B02-008 | Khoản được duyệt 100.000đ, chọn cấn thì giảm phải thu kỳ sau đúng một lần và không ghi hoàn tiền thực trả cho cùng phần đã cấn. | NOT RUN |
| TUI-05 C | REQ-B02-009 | FEE-007, REC-001 | Ghi bản điều chỉnh liên kết giao dịch gốc, không xóa/ghi đè; lưu lý do, người sửa, thời điểm; cập nhật công nợ và doanh thu. Quyền sửa không tự mở kỳ đã khóa. | TC-B02-009 | Nhập nhầm 600.000đ thay vì 500.000đ; người được cấp quyền lưu -100.000đ; gốc vẫn còn, thực thu đúng 500.000đ, báo cáo và số nợ khớp. | NOT RUN |
| PERIOD-01 B | REQ-B02-010 | ORG-003/005, MU-001 | Kỳ riêng theo từng nhóm; giữ lịch sử; học bù không chuyển kỳ/học phí. | TC-B02-010 | Hai nhóm cùng khối có ngày kết kỳ khác nhau; học bù không dời kỳ gốc. | NOT RUN |
| OFFLINE-01 B | REQ-B02-011 | FEE-007, REC-001 | Ghi khoản thu tạm offline, lưu bền qua mở lại, hiển thị chờ đồng bộ; khi có mạng đối chiếu quyền, kỳ, số dư và dấu hiệu trùng trước khi ghi chính thức. Nhật ký lặp không được sinh khoản thu/phiếu trùng; số tiền giống nhau không tự coi là trùng. Khoản chờ không vào tổng thực thu chính thức. | TC-B02-011 | Ghi offline 600.000đ, mở lại app và đồng bộ lại sau đứt mạng: đúng một giao dịch và phiếu. Nếu quyền bị thu hồi, kỳ hoặc số dư thay đổi, chuyển đối chiếu thay vì tự ghi chính thức. | NOT RUN |
| TUI-06 B | REQ-B02-012 | FEE-005 | Tiền mặt, chuyển khoản xác nhận thủ công, giữ cả hình thức kết hợp đã có. Ảnh chứng từ không thay xác nhận thực nhận; không tự đối soát ngân hàng. | TC-B02-012 | Chuyển khoản chưa về, dù có ảnh, không giảm nợ/ra phiếu chính thức. | NOT RUN |
| TUI-07 C | REQ-B02-013 | FEE-003 | Gợi ý trả kỳ cũ trước; người có quyền chỉnh phân bổ trong phạm vi hợp lệ, không vượt tiền nhận hoặc dư nợ. | TC-B02-013 | Nợ kỳ cũ 200.000đ, kỳ sau 600.000đ; nhận 600.000đ, gợi ý 200.000đ + 400.000đ; có thể đổi hợp lệ mà tổng vẫn 600.000đ. | NOT RUN |
| TUI-08 B | REQ-B02-014 | ORG-002, GAP-09 | Đổi mức học phí từ kỳ được chọn; không thay giá, số tiền, nghĩa vụ và phiếu của kỳ lịch sử. Không coi toàn bộ CFG-01 đã duyệt. | TC-B02-014 | Mô phỏng 600.000đ lên 650.000đ ở kỳ mới: kỳ cũ và chứng từ cũ không đổi. | NOT RUN |
| ATT-01 B + chốt 03/12 | REQ-B02-015 | ATT-001–004, STU-006 | Mở 30 phút trước giờ bắt đầu, đóng 15 phút trước giờ kết thúc thực tế: 9A 17:00–18:45, 9B 19:00–20:45 theo lịch mẫu. Khi đóng, người thuộc diện điểm danh không có lượt hoặc trạng thái nghỉ đã xác nhận được chốt vắng. Không đánh vắng buổi hủy, học sinh chưa nhập học hoặc đã thôi học theo hiệu lực. Lượt hợp lệ đã ghi offline phải được đối chiếu, không kết luận vắng sai vì chưa đồng bộ. Người có quyền có thể sửa cá nhân khi quên điểm danh, kể cả sau đóng ca; có lý do, trước/sau, người thao tác và thời điểm. Không mở lại toàn bộ ca hoặc tự mở khóa kỳ tài chính. | TC-B02-015 | Tại mốc đóng, HS chưa đến thành vắng; giữ nghỉ phép đã xác nhận; HS thực sự có mặt mà sót được sửa riêng, không ảnh hưởng bạn khác. Lượt offline trước giờ đóng nối lại không tạo hai trạng thái cuối. | NOT RUN |
| MAKEUP-01 C | REQ-B02-016 | MU-001–004 | Học bù hợp lệ cùng khối, khác bài thì cảnh báo, không tự từ chối chỉ vì lệch nội dung; lưu bài gốc, bài thực học, phần còn thiếu. Vẫn áp dụng kiểm tra quyền học bù, một lần mỗi buổi gốc và sức chứa. | TC-B02-016 | HS 9A đủ quyền bù ở 9B có bài khác: hiện cảnh báo và có thể ghi nhận; khác khối/không có quyền thì vẫn chặn; không tạo phí hay nhóm chính thức mới. | NOT RUN |
| STUDENT-01 B | REQ-B02-017 | STU-003–005 | Hồ sơ có vòng đời chờ/đang học/tạm nghỉ/nghỉ hẳn/hoàn thành; quay lại giữ mã và lịch sử, không gộp theo tên. | TC-B02-017 | Hai HS trùng tên vẫn riêng; một em tạm nghỉ rồi quay lại giữ ID và lịch sử. | NOT RUN |
| STUDENT-02 C | REQ-B02-018 | TR-001–004 | Chuyển chính thức cùng khối giữa kỳ nhưng giữ học phí kỳ hiện tại. Kỳ sau theo nhóm mới; trường hợp chênh lệch đưa người có quyền đối chiếu, không tự thu hai lần. | TC-B02-018 | Chuyển 9A sang 9B sau 5/12 buổi: giữ phí kỳ đang học, không có hai nghĩa vụ cho cùng kỳ, kỳ sau theo 9B. | NOT RUN |
| STUDENT-03 C | REQ-B02-019 | STU-005, LC-004 | Tạm nghỉ xử lý từng trường hợp: bảo lưu, hoàn, cấn hoặc không bảo lưu; lưu quyết định, lý do, số tiền/buổi và xử lý khi quay lại. | TC-B02-019 | Tạm nghỉ chưa duyệt không sinh hoàn/cấn; khi quyết định bảo lưu cùng số buổi thì ghi và theo dõi đúng khi học lại. | NOT RUN |
| STUDENT-04 A | REQ-B02-020 | STU-003/004, TR-003 | Một đăng ký nhóm chính thức có hiệu lực tại một thời điểm. Học bù không tạo đăng ký; chuyển nhóm kết thúc hiệu lực cũ và mở hiệu lực mới, bảo toàn lịch sử. | TC-B02-020 | Hai thiết bị cùng đăng ký một HS vào 9A/9B: chỉ một đăng ký hiệu lực, không tạo nợ trùng; học bù hợp lệ vẫn được. | NOT RUN |
| SCHEDULE-01 C | REQ-B02-021 | ORG-003 | Sửa chỉ buổi này, từ buổi này về sau, hoặc tất cả buổi chưa diễn ra; kiểm tra trùng lịch, giữ nguyên buổi lịch sử. | TC-B02-021 | Chạy cả ba lựa chọn với dữ liệu giả; phạm vi không tràn sang buổi đã học hoặc nhóm khác. | NOT RUN |
| SCHEDULE-02 C | REQ-B02-022 | MU-004 | Cấu hình sức chứa/ngưỡng, cảnh báo và ngoại lệ đúng quyền; không vượt giới hạn an toàn bắt buộc nếu đã được xác định. Không đóng đinh các số minh họa. | TC-B02-022 | Thử ngay ngưỡng, ngoại lệ có/không quyền và vượt giới hạn an toàn. Khách học bù được tính vào sĩ số thực tế. | NOT RUN |
| LEARNING-01 B | REQ-B02-023 | LEARN-001–005 | Theo dõi chuyên cần, nội dung từng buổi, bài tập, điểm, nhận xét và phần còn thiếu sau nghỉ/học bù lệch bài; không mặc định có mặt là học đủ. | TC-B02-023 | Học bù khác bài vẫn có mặt, song nội dung gốc chưa học vẫn được nhìn thấy; giữ khác biệt điểm 0 và chưa nhập. | NOT RUN |
| NOTIFY-01 B | REQ-B02-024 | NT-001/002 | Thông báo nội bộ tự động theo quyền và sự kiện; thông báo phụ huynh chỉ gửi khi người có quyền chọn người nhận và xác nhận. Không mặc định tự gửi Zalo. | TC-B02-024 | Sự kiện tạo thông báo nội bộ; dự thảo gửi phụ huynh không tự rời hệ thống; dữ liệu công nợ không hiển thị ngoài phạm vi. | NOT RUN |
| Chốt 03/12 nhắc mở kỳ | REQ-B02-025 | NT-001, ORG-003 | Vào buổi cuối của kỳ mới nhất đã mở theo từng nhóm, nếu chưa có kỳ kế tiếp, thông báo trong ứng dụng cho hai tài khoản đã chỉ định của chủ lớp và vợ. Từ ngày kế tiếp, nhắc mỗi ngày lúc 09:00 giờ Việt Nam (Asia/Ho_Chi_Minh) khi vẫn chưa quyết định. Nếu kỳ mới đã mở thì dừng. Nếu chủ lớp/vợ chủ động xác nhận Không mở kỳ mới, kết thúc lời nhắc mở kỳ và chuyển số tiền liên quan còn dư sang luồng hoàn. Không tự mở kỳ; không gửi trùng cùng nhóm/ngày/người. | TC-B02-025 | Mô phỏng kỳ 9A kết thúc ngày D, 9B có kỳ sau: 9A báo cả hai ở buổi cuối, nhắc lại 09:00 ngày D+1/D+2; 9B không nhắc. Mở kỳ hoặc xác nhận Không mở trước lần chạy tiếp theo: không gửi nữa. Thử lại cùng ngày không nhân đôi. | NOT RUN |
| Chốt 03/12 hoàn khoản đóng trước | REQ-B02-026 | LC-003/004, FEE-004 | Chưa quyết mở kỳ thì chỉ theo dõi tiền nhận trước. Sau xác nhận không mở, tự tạo danh sách Chờ hoàn từ số dư chưa cấn đã xác định thuộc kỳ/nhóm bị hủy, có tham chiếu khoản thu gốc và liên hệ phụ huynh theo quyền. Tiền chưa xác định đích chuyển đối chiếu, không tự gán. Chỉ người được phép xác nhận số, ngày và phương thức thực trả; hoàn một phần tiếp tục hiện số còn phải trả. Không tự chuyển tiền. | TC-B02-026 | Đã nhận trước 600.000đ, đã cấn hợp lệ 200.000đ: danh sách hoàn 400.000đ, chạy lặp không tạo trùng. Hoàn 150.000đ thì còn 250.000đ; không đánh dấu hoàn tất khi chưa trả đủ. | NOT RUN |

# Phần III · RTM và ca kiểm thử kế thừa
Ngày 02/12/2026. Ma trận truy vết hai chiều ở mức yêu cầu nghiệp vụ. Không phải báo cáo chạy test. IMP/UI/DATA chi tiết chưa xác minh; không dùng kết quả QC cũ làm PASS của baseline này. Mỗi dòng liên kết quyết định nhóm trong Decision Register; TC tương ứng mã REQ. Môi trường, version/hash, actual, evidence để trống cho lần thực thi. Test dưới đây là tiêu chí thiết kế, chưa đủ bộ unit/integration/biên đầy đủ để qua G1.

| REQ | Quyết định nhóm / nguồn | TC | Given | When | Then | IMP | Kết quả |
|---|---|---|---|---|---|---|---|
| REQ-ORG-001 | ORG / SRC-47, SRC-14 | TC-ORG-001 | Danh sách nhóm cấu hình | Mở bộ chọn nhóm | Có 5 nhóm; không tự thêm khối 12. | Chưa xác minh | NOT RUN |
| REQ-ORG-002 | ORG / SRC-47, SRC-14 | TC-ORG-002 | Kỳ mẫu mỗi khối | Tạo kỳ | Đúng phí và số buổi; lịch thiếu không tự sinh. | Chưa xác minh | NOT RUN |
| REQ-ORG-003 | ORG / SRC-47, SRC-14 | TC-ORG-003 | Hai ca khác nhau | Đổi lịch một buổi | Lịch khác và lịch sử giữ nguyên; không đồng nhất ID nhóm/ca/buổi. | Chưa xác minh | NOT RUN |
| REQ-ORG-004 | ORG / SRC-47, SRC-14 | TC-ORG-004 | Kỳ 8 buổi có 1 buổi hủy | Hủy rồi tạo buổi thay thế | Chỉ đủ 8 buổi có phí; không thu hai lần. | Chưa xác minh | NOT RUN |
| REQ-ORG-005 | ORG / SRC-47, SRC-14 | TC-ORG-005 | 9A còn quyền bù 9B | Thử khóa sớm | Chặn khóa trái điều kiện; quyền không mất. | Chưa xác minh | NOT RUN |
| REQ-ATT-001 | ATT / SRC-17, SRC-12, SRC-14, CHAT-02 | TC-ATT-001 | Lịch 9A/9B | Mở ca đúng mốc | Theo lịch mẫu, 9A đóng 18:45 và 9B 20:45; mốc là 15 phút trước giờ kết thúc. | Chưa xác minh | NOT RUN |
| REQ-ATT-002 | ATT / SRC-17, SRC-12, SRC-14, CHAT-02 | TC-ATT-002 | 9A 17:45 và 17:46 | Điểm danh hai HS | 17:45 đúng giờ; 17:46 trễ. | Chưa xác minh | NOT RUN |
| REQ-ATT-003 | ATT / SRC-17, SRC-12, SRC-14, CHAT-02 | TC-ATT-003 | Màn hình điểm danh còn học sinh chưa đến | Đóng màn hình trước khi ca hết giờ | Đóng màn hình riêng không kết luận vắng. Ca chính thức xử lý theo REQ-B02-015. | Chưa xác minh | NOT RUN |
| REQ-ATT-004 | ATT / SRC-17, SRC-12, SRC-14, CHAT-02 | TC-ATT-004 | Buổi học hợp lệ và buổi hủy | Tổng kết theo trạng thái | Không biến buổi hủy thành vắng; nghỉ không phép vẫn tính phí. | Chưa xác minh | NOT RUN |
| REQ-ATT-005 | ATT / SRC-17, SRC-12, SRC-14, CHAT-02 | TC-ATT-005 | Danh sách nhiều tên trùng | Mở/đổi tab | Thứ tự ổn định, đúng tab. | Chưa xác minh | NOT RUN |
| REQ-ATT-006 | ATT / SRC-17, SRC-12, SRC-14, CHAT-02 | TC-ATT-006 | Danh sách dài | Điểm danh liên tiếp 2 em | Cả hai ghi ngay; không nhảy cuộn; phản hồi đúng dòng. | Chưa xác minh | NOT RUN |
| REQ-ATT-007 | ATT / SRC-17, SRC-12, SRC-14, CHAT-02 | TC-ATT-007 | 9A không trùng; nhóm khác trùng | Bật lọc, đổi tab | 0 kết quả 9A; nút active rõ; không hiện ngoài nhóm. | Chưa xác minh | NOT RUN |
| REQ-ATT-008 | ATT / SRC-17, SRC-12, SRC-14, CHAT-02 | TC-ATT-008 | HS hợp lệ chưa đến | Quét hai lần | Một lượt duy nhất; không bật thu phí tự động. | Chưa xác minh | NOT RUN |
| REQ-ATT-009 | ATT / SRC-17, SRC-12, SRC-14, CHAT-02 | TC-ATT-009 | HS chưa đóng đến lớp | Điểm danh | Có mặt dù chưa đóng, nhật ký đúng; thu bằng thao tác riêng. | Chưa xác minh | NOT RUN |
| REQ-CARD-001 | CARD / SRC-17, SRC-31, SRC-14 | TC-CARD-001 | HS quên thẻ | Tìm bằng mã/tên | Nhận diện và điểm danh được; không đổi ID. | Chưa xác minh | NOT RUN |
| REQ-CARD-002 | CARD / SRC-17, SRC-31, SRC-14 | TC-CARD-002 | Hai người trùng tên, một không trùng | Hiển thị danh sách | Hai mã/marker khác nhau, người không trùng không marker. | Chưa xác minh | NOT RUN |
| REQ-MU-001 | MU / SRC-08, SRC-41, SRC-14, CHAT-02 | TC-MU-001 | HS 9A có quyền bù phù hợp ca 9B | Quét rồi xác nhận bù | Một lượt, giữ 9A, phí phát sinh 0; khách bù tăng. | Chưa xác minh | NOT RUN |
| REQ-MU-002 | MU / SRC-08, SRC-41, SRC-14, CHAT-02 | TC-MU-002 | Hai quyền, một đã hoàn/đã dùng | Dùng quyền còn hợp lệ rồi quét lại | Chỉ quyền hợp lệ đổi trạng thái; không dùng lại. | Chưa xác minh | NOT RUN |
| REQ-MU-003 | MU / SRC-08, SRC-41, SRC-14, CHAT-02 | TC-MU-003 | HS khối 8 quét ca 9A; 9A/9B lệch bài | Thử học bù | Khác khối bị chặn; lệch bài nhưng đủ điều kiện chỉ cảnh báo, được ghi nhận và giữ nội dung còn thiếu. | Chưa xác minh | NOT RUN |
| REQ-MU-004 | MU / SRC-08, SRC-41, SRC-14, CHAT-02 | TC-MU-004 | 55 chính thức + 3 khách | Xem ca và hồ sơ gốc | 58 thực tế; 3 khách riêng; mỗi buổi gốc chỉ tính một lần. | Chưa xác minh | NOT RUN |
| REQ-TR-001 | TR / SRC-08, SRC-45, SRC-14, CHAT-02 | TC-TR-001 | HS 8 thử chuyển 9A ở cả ba thời điểm | Xác nhận | Tất cả bị từ chối; không có ghi một phần. | Chưa xác minh | NOT RUN |
| REQ-TR-002 | TR / SRC-08, SRC-45, SRC-14, CHAT-02 | TC-TR-002 | Hai HS đủ điều kiện, một chưa đến | Chuyển sang nhóm đích | Chỉ HS có mặt được điểm danh; không tạo HS mới. | Chưa xác minh | NOT RUN |
| REQ-TR-003 | TR / SRC-08, SRC-45, SRC-14, CHAT-02 | TC-TR-003 | Yêu cầu chuyển từ kỳ sau | Mở kỳ cũ rồi kỳ mới | Chỉ đổi từ hiệu lực; phiếu cũ không đổi. | Chưa xác minh | NOT RUN |
| REQ-TR-004 | TR / SRC-08, SRC-45, SRC-14, CHAT-02 | TC-TR-004 | Giả lập lỗi ở bước điểm danh | Xác nhận chuyển có mặt | Không thay nhóm hay phát sinh lượt/tiền nếu thất bại. | Chưa xác minh | NOT RUN |
| REQ-FEE-001 | FEE / SRC-01, SRC-04, SRC-21, SRC-14 | TC-FEE-001 | Kỳ cũ chưa đóng, kỳ mới bắt đầu | Xem công nợ và báo cáo | Hai nghĩa vụ đúng, không gọi khoản còn hạn là quá hạn. | Chưa xác minh | NOT RUN |
| REQ-FEE-002 | FEE / SRC-01, SRC-04, SRC-21, SRC-14 | TC-FEE-002 | HS mới dự kiến vào buổi 4 | Đăng ký rồi có mặt lần đầu | Ngày nhập học xác lập từ lượt hợp lệ; phí kỳ đầu tính theo lịch đủ điều kiện, không tính ngoại lệ thiếu căn cứ. | Chưa xác minh | NOT RUN |
| REQ-FEE-003 | FEE / SRC-01, SRC-04, SRC-21, SRC-14 | TC-FEE-003 | Hai kỳ 500.000đ, nhận 900.000đ | Gợi ý rồi xác nhận | 500.000 + 400.000; nợ 100.000; một giao dịch. Giữ giới hạn phân bổ trực tiếp, không áp nhầm sang tiền nhận trước riêng. | Chưa xác minh | NOT RUN |
| REQ-FEE-004 | FEE / SRC-01, SRC-04, SRC-21, SRC-14 | TC-FEE-004 | Nợ 1 triệu, nhận 1,1 triệu | Thu rồi dùng dư kỳ kế hợp lệ | Dư 100.000; lần dùng dư không tăng tổng thực nhận; sai kỳ/nhóm bị chặn. | Chưa xác minh | NOT RUN |
| REQ-FEE-005 | FEE / SRC-01, SRC-04, SRC-21, SRC-14 | TC-FEE-005 | CK chưa về, có ảnh | Thử ghi nhận đã nhận | Không giảm nợ/phát hành phiếu; chỉ ghi khi thực nhận được xác nhận. | Chưa xác minh | NOT RUN |
| REQ-FEE-006 | FEE / SRC-01, SRC-04, SRC-21, SRC-14 | TC-FEE-006 | HS nợ hai kỳ | Nhập tiền chưa xác nhận | Nợ thực không đổi; hiển thị số dự kiến rõ, xác nhận một lần. | Chưa xác minh | NOT RUN |
| REQ-FEE-007 | FEE / SRC-01, SRC-04, SRC-21, SRC-14 | TC-FEE-007 | Gửi hai yêu cầu cùng khoản thu | Xác nhận lại | Lệnh lặp không nhân đôi giao dịch/phiếu. Khoản thanh toán riêng hợp lệ vẫn được ghi nhận. | Chưa xác minh | NOT RUN |
| REQ-REC-001 | REC / SRC-20, SRC-21, SRC-04, SRC-47, CHAT-03 | TC-REC-001 | HS học bù 9B, đăng ký 9A, đóng hai kỳ | Xem phiếu | Nhóm 9A, chi tiết đúng từng kỳ, một phiếu, không nhân đôi. | Chưa xác minh | NOT RUN |
| REQ-REC-002 | REC / SRC-20, SRC-21, SRC-04, SRC-47, CHAT-03 | TC-REC-002 | HS đã đóng từ dữ liệu khởi tạo, thiếu ngày thu | Mở lịch sử và in | Phân biệt nguồn khởi tạo; không bịa ngày/phiếu; tổng thu không đổi. | Chưa xác minh | NOT RUN |
| REQ-LC-001 | LC / SRC-45, SRC-24, SRC-08, SRC-41, SRC-14, SRC-47 | TC-LC-001 | 500.000/8, một buổi đủ điều kiện | Tổng kết | 63.000đ; nếu đã học bù thì 0 cho buổi đó; không chi tự động. | Chưa xác minh | NOT RUN |
| REQ-LC-002 | LC / SRC-45, SRC-24, SRC-08, SRC-41, SRC-14, SRC-47 | TC-LC-002 | HS ngừng giữa kỳ còn 1 buổi hợp lệ | GV duyệt giảm | Giảm đúng nghĩa vụ 63.000 nếu 500.000/8; không tự chi tiền. | Chưa xác minh | NOT RUN |
| REQ-LC-003 | LC / SRC-45, SRC-24, SRC-08, SRC-41, SRC-14, SRC-47 | TC-LC-003 | HS chưa nhập học đóng trước | Có mặt lần đầu và đối chiếu | Khoản đã nhận giữ lịch sử; phân bổ không tăng tổng thu. | Chưa xác minh | NOT RUN |
| REQ-LC-004 | LC / SRC-45, SRC-24, SRC-08, SRC-41, SRC-14, SRC-47 | TC-LC-004 | Kỳ khóa hoặc hồ sơ chờ duyệt | Thử ghi điều chỉnh | Chặn ghi trái khóa kỳ, giữ lịch sử. Cho phép hoàn hoặc cấn theo quyền và không áp dụng hai lần. | Chưa xác minh | NOT RUN |
| REQ-STU-001 | STU / SRC-15, SRC-23, SRC-24, SRC-45, SRC-14 | TC-STU-001 | Ca 9A | Mở đăng ký, lưu thiếu SĐT/trường | Cho lưu hợp lệ với 3 trường bắt buộc; không nhập ngày tay. | Chưa xác minh | NOT RUN |
| REQ-STU-002 | STU / SRC-15, SRC-23, SRC-24, SRC-45, SRC-14 | TC-STU-002 | HS chờ nhập học | Lưu rồi đến trễ lần đầu | Có timestamp, ngày nhập học đúng buổi, ghi trễ; không vắng trước đó. | Chưa xác minh | NOT RUN |
| REQ-STU-003 | STU / SRC-15, SRC-23, SRC-24, SRC-45, SRC-14 | TC-STU-003 | HS đã ngừng học có người trùng tên | Đăng ký lại sau đối chiếu | Đúng ID cũ, không nhập nhầm người, đợt riêng. | Chưa xác minh | NOT RUN |
| REQ-STU-004 | STU / SRC-15, SRC-23, SRC-24, SRC-45, SRC-14 | TC-STU-004 | HS đang học | Sửa trường | Dữ liệu liên quan đồng bộ, không đổi nhóm/phí/điểm. | Chưa xác minh | NOT RUN |
| REQ-STU-005 | STU / SRC-15, SRC-23, SRC-24, SRC-45, SRC-14 | TC-STU-005 | HS ngừng từ ngày D | Mở buổi sau D | Không ghi vắng; lịch sử và tiền giữ nguyên. | Chưa xác minh | NOT RUN |
| REQ-STU-006 | STU / SRC-15, SRC-23, SRC-24, SRC-45, SRC-14 | TC-STU-006 | HS đã có phiếu thu | Sửa lượt đầu | Cảnh báo và đối chiếu; không âm thầm sửa lịch sử tiền. | Chưa xác minh | NOT RUN |
| REQ-STU-007 | STU / SRC-15, SRC-23, SRC-24, SRC-45, SRC-14 | TC-STU-007 | HS không có trường hoặc đổi trường | Lọc ôn tập theo trường | Đúng đối tượng; lịch sử và nghĩa vụ không đổi. | Chưa xác minh | NOT RUN |
| REQ-LEARN-001 | LEARN / SRC-38, SRC-40, SRC-43, SRC-18, SRC-14 | TC-LEARN-001 | Buổi 9B có khách bù | Nhập nội dung và đánh giá | Nội dung nhóm một lần; khách gắn buổi thực tế. | Chưa xác minh | NOT RUN |
| REQ-LEARN-002 | LEARN / SRC-38, SRC-40, SRC-43, SRC-18, SRC-14 | TC-LEARN-002 | Chưa đánh giá, điểm 0 | Lưu và xem báo cáo | Không tự đánh giá tốt; 0 giữ nguyên, trống không thành 0. | Chưa xác minh | NOT RUN |
| REQ-LEARN-003 | LEARN / SRC-38, SRC-40, SRC-43, SRC-18, SRC-14 | TC-LEARN-003 | HS chuyển nhóm và học bù | Xem biểu đồ/chuyên cần | Giữ điểm lịch sử, đúng số buổi, không suy diễn năng lực. | Chưa xác minh | NOT RUN |
| REQ-LEARN-004 | LEARN / SRC-38, SRC-40, SRC-43, SRC-18, SRC-14 | TC-LEARN-004 | HS có công nợ | Xuất phiếu học tập | Không có dữ liệu nợ, nội dung/điểm đúng. | Chưa xác minh | NOT RUN |
| REQ-LEARN-005 | LEARN / SRC-38, SRC-40, SRC-43, SRC-18, SRC-14 | TC-LEARN-005 | Nhiều HS và bài | Nhập qua 3 phương thức | Cùng dữ liệu đích, mã buổi/bài đúng, không mặc định đánh giá. | Chưa xác minh | NOT RUN |
| REQ-DX-001 | DX / SRC-18, SRC-33, SRC-15 | TC-DX-001 | File báo cáo và file cập nhật | Thử nhập cả hai | Chỉ file đúng loại có thể nhập, không ghi báo cáo ngược. | Chưa xác minh | NOT RUN |
| REQ-DX-002 | DX / SRC-18, SRC-33, SRC-15 | TC-DX-002 | File cũ, mã sai, điểm 0 và trống | Xem trước và xác nhận | Báo lỗi dòng/cột; dữ liệu đúng không bị xóa; không ghi sai phạm vi. | Chưa xác minh | NOT RUN |
| REQ-DX-003 | DX / SRC-18, SRC-33, SRC-15 | TC-DX-003 | File học tập chứa cột tiền và điểm danh | Thử nhập | Chặn trường ngoài phạm vi, không tạo giao dịch/lượt. | Chưa xác minh | NOT RUN |
| REQ-DX-004 | DX / SRC-18, SRC-33, SRC-15 | TC-DX-004 | Mẫu cập nhật đổi nhóm hoặc mã | Import | Chặn sửa định danh/nhóm; không tự điểm danh. | Chưa xác minh | NOT RUN |
| REQ-DX-005 | DX / SRC-18, SRC-33, SRC-15 | TC-DX-005 | Excel nguồn có ký hiệu chưa hiểu | Xem trước migration | Giữ dữ liệu thô, gắn cờ đối chiếu, không tự xác nhận. | Chưa xác minh | NOT RUN |
| REQ-NT-001 | NT / SRC-42, SRC-31 | TC-NT-001 | Có danh sách nợ | Tạo thông báo | Nội bộ theo quyền; Zalo chưa tự gửi. | Chưa xác minh | NOT RUN |
| REQ-NT-002 | NT / SRC-42, SRC-31 | TC-NT-002 | HS vừa thanh toán sau khi soạn | Kiểm tra trước gửi | Tin nhắc được cập nhật/không gửi sai; không công khai danh sách. | Chưa xác minh | NOT RUN |
| REQ-RBAC-001 | RBAC / SRC-36 | TC-RBAC-001 | Ba tài khoản | Thử từng quyền trong bảng | Đúng quyền theo cấu hình thực tế, gồm hai quản trị viên ngang nhau; gọi trực tiếp không quyền bị chặn. | Chưa xác minh | NOT RUN |
| REQ-RBAC-002 | RBAC / SRC-36 | TC-RBAC-002 | Tài khoản hỗ trợ | Thử chuyển nhóm hợp lệ qua UI và lời gọi trực tiếp | Người chỉ có quyền hỗ trợ mẫu không chuyển nhóm chính thức; học bù được cấp quyền vẫn thực hiện được. | Chưa xác minh | NOT RUN |
| REQ-RBAC-003 | RBAC / SRC-36 | TC-RBAC-003 | Người chưa được cấp quyền duyệt; người có quyền nhưng kỳ đã khóa | Thử duyệt và ghi giao dịch | Quyền được kiểm tra tại máy chủ; không vượt khóa kỳ; phân biệt duyệt và thực chi. | Chưa xác minh | NOT RUN |
| REQ-UI-001 | UI / SRC-17, SRC-14, CHAT-03 | TC-UI-001 | Viewport 1440×900, 390×844 và iPad | Mở ca và hộp thoại thu/in | Không mất nút/nhận diện; không tràn; không hiển thị công cụ TEST thường xuyên. | Chưa xác minh | NOT RUN |
| REQ-UI-002 | UI / SRC-17, SRC-14, CHAT-03 | TC-UI-002 | HS đã đủ phí và HS đóng dư | Mở thu phí | Không gợi thu nhầm; chỉ hiện dư khi có; trạng thái phù hợp. | Chưa xác minh | NOT RUN |
| REQ-GOV-001 | GOV / SRC-37, SRC-34, SRC-33, SRC-35, SRC-14, CHAT-01 | TC-GOV-001 | Có lỗi nghiệp vụ P1 | Chuẩn bị phát hành | Chặn bàn giao; giữ bằng chứng; không yêu cầu chủ dự án test lỗi logic. | Chưa xác minh | NOT RUN |
| REQ-GOV-002 | GOV / SRC-37, SRC-34, SRC-33, SRC-35, SRC-14, CHAT-01 | TC-GOV-002 | Một quyết định mới | Chốt và chuẩn bị phát triển | Có nguồn/REQ/UI/DATA/TC, phiên bản, không coi duyệt là PASS. | Chưa xác minh | NOT RUN |
| REQ-GOV-003 | GOV / SRC-37, SRC-34, SRC-33, SRC-35, SRC-14, CHAT-01 | TC-GOV-003 | Gói quyết định mới | Mở phiếu | Chưa chọn mặc định; không tạo phê duyệt nếu chưa xác nhận. | Chưa xác minh | NOT RUN |
| REQ-GOV-004 | GOV / SRC-37, SRC-34, SRC-33, SRC-35, SRC-14, CHAT-01 | TC-GOV-004 | Chuẩn bị gói bên thứ ba | Kiểm tra manifest | Không chứa danh sách thật, token hay thông tin liên hệ; chia sẻ cần phép. | Chưa xác minh | NOT RUN |

## Bắt buộc mở rộng trước G1
Mỗi REQ cần liên kết UI/state, schema, quyền và module thực thi; thêm test hợp lệ/từ chối/biên/trùng/lịch sử/hồi quy theo mức rủi ro. RBAC phải kiểm cả 18 dòng × 3 vai trò, cả UI và nghiệp vụ; test nhóm/ca và khóa kỳ với dữ liệu thực tế đã ẩn danh. Safari/iPhone/iPad/máy đọc mã/máy in là môi trường riêng, không dùng Chromium viewport để thay thế.

## Mẫu ghi kết quả khi chạy
TC / release hash / môi trường / dữ liệu / bước / expected / actual / PASS–FAIL–NOT RUN–BLOCKED / evidence / ngày / người chạy / BUG.

# Phần IV · Điểm mở và bước tiếp theo

- Khép nút mốc đóng điểm danh của GAP-02 bằng phê duyệt 03/12. Yêu cầu sức chứa cấu hình đã xác nhận; số sức chứa an toàn cụ thể chưa xác minh. Quy tắc cấn đúng kỳ và danh sách hoàn khi không mở đã rõ; tiền không rõ kỳ, chỉnh sau khóa, ngoại lệ kế toán và các mục chưa duyệt còn theo dõi riêng. Không dùng tài liệu này để tự quyết các mục đó.
- Các vấn đề lịch thật, dữ liệu chuyển đổi, phương án hạ tầng, bảo mật/sao lưu, gói đợt 4 và khôi phục nguồn lịch sử còn áp theo Open Items B0.1 trong phần chưa có quyết định mới.
- 65 ca kế thừa + 26 ca B0.2 = 91 ca ở trạng thái NOT RUN. Đây là đặc tả kiểm thử, không phải kết quả chạy. Dùng dữ liệu giả lập.
- Khi có checkout đã xác minh: trước tiên đối chiếu nguồn và định danh phiên bản, sau đó dựng bản thử nhỏ để kiểm tra quyền, mất mạng khi điểm danh/thu tiền, hai thiết bị thao tác, và nhắc mở kỳ + cấn/hoàn. Báo chủ lớp ngay khi có kết quả thật: phần đã thực hiện, ca chạy/đạt/trượt, bằng chứng và bước tiếp theo. Không ghi PASS nếu chưa chạy.


# Phần IV · Bổ sung B0.3 — Học phí học sinh mới giữa kỳ và hoàn tiền

## IV.1. Nguồn và nguyên tắc cập nhật

- Nguồn quyết định: xác nhận trực tiếp của chủ dự án trong cuộc trao đổi ngày 08/12/2026: `DEC-TUITION-01: exact`; `DEC-TUITION-02: adjusted`.
- Phạm vi: chỉ bổ sung cách xác định học phí kỳ đầu của học sinh mới tham gia giữa kỳ và cơ sở tính quyền lợi hoàn tiền tương ứng.
- Không thay đổi các quyết định B0.2 về thu theo kỳ, nghỉ có phép đủ điều kiện, học bù, tổng kết cuối kỳ, phương thức hoàn/cấn đã được chọn hoặc các quy tắc khác.
- B0.2 vẫn là lịch sử nền. Phần IV này là phần bổ sung mới nhất trong B0.3 nếu có khác biệt đúng phạm vi nêu trên.
- Phê duyệt nghiệp vụ không phải bằng chứng phần mềm đã triển khai hoặc kiểm thử PASS.

## IV.2. Decision Register bổ sung

| Mã quyết định | Lựa chọn | Nội dung hiệu lực | Trạng thái | Phạm vi |
|---|---|---|---|---|
| DEC-TUITION-01 | EXACT | Giữ nguyên chính xác số tiền học phí kỳ đầu tính theo công thức tham gia giữa kỳ; không làm tròn lên/xuống theo nghìn. Ví dụ 312.500đ vẫn là 312.500đ. | Đã phê duyệt | Nghĩa vụ học phí kỳ đầu của học sinh mới |
| DEC-TUITION-02 | ADJUSTED | Khi tính quyền lợi hoàn tiền cho học sinh mới giữa kỳ, dùng học phí đã điều chỉnh và số buổi thuộc phạm vi học phí của học sinh đó; không dùng học phí trọn kỳ và toàn bộ số buổi kỳ để tính lại. Tổng quyền lợi vẫn làm tròn một lần đến 1.000đ gần nhất, từ 500đ làm tròn lên. | Đã phê duyệt | Quyền lợi hoàn nghỉ phép cuối kỳ của học sinh mới giữa kỳ |

Hai quyết định này không thay đổi quy tắc `REQ-LC-002` về học sinh ngừng học giữa kỳ. Ngừng học giữa kỳ là nghiệp vụ khác, tiếp tục theo quyết định và điều kiện riêng đã có trong B0.2.

## IV.3. Đặc tả học phí kỳ đầu của học sinh mới giữa kỳ

### IV.3.1. Thuật ngữ và công thức

- `F_full`: học phí trọn kỳ.
- `S_full`: tổng số buổi có phí của kỳ.
- `E_before`: số buổi lớp đã thực sự diễn ra trước khi học sinh bắt đầu tham gia.
- `S_student`: số buổi còn thuộc phạm vi học phí của học sinh mới.
- `F_student`: học phí kỳ đầu phải nộp của học sinh mới.

`S_full` là tổng số buổi có phí thực tế của kỳ sau khi đã xử lý buổi giáo viên hủy bằng buổi thay thế hoặc kéo dài kỳ theo quy tắc B0.2; không lấy số buổi lịch dự kiến nếu khác số buổi có phí thực tế. `E_before` chỉ đếm buổi có phí đã thực sự diễn ra trước khi học sinh tham gia. Buổi giáo viên hủy không được tính vào `S_full` như một buổi có phí và cũng không được tính vào `E_before`.

Công thức:

`S_student = S_full - E_before`

`F_student = F_full × S_student / S_full`

Giữ nguyên chính xác kết quả; không làm tròn học phí kỳ đầu. Kỳ tiếp theo thu trọn gói theo mức phí áp dụng của kỳ đó.

### IV.3.2. Ví dụ số đã đối chiếu

| Khối | Học phí trọn kỳ | Số buổi kỳ | Buổi đã diễn ra trước khi vào | Buổi thuộc phạm vi học sinh | Học phí kỳ đầu |
|---|---:|---:|---:|---:|---:|
| 9 | 600.000đ | 12 | 0 | 12 | 600.000đ |
| 9 | 600.000đ | 12 | 3 | 9 | 450.000đ |
| 8 | 500.000đ | 8 | 3 | 5 | 312.500đ |
| 10 | 500.000đ | 8 | 5 | 3 | 187.500đ |

Ví dụ có buổi giáo viên hủy: kỳ khối 9 vẫn phải bảo đảm đủ 12 buổi có phí theo quy tắc B0.2 (buổi hủy được thay thế hoặc kỳ kéo dài). Tại thời điểm học sinh mới vào, đã có 2 buổi có phí thực sự diễn ra; một buổi bị hủy không được tính vào số đã học. Khi đó `S_full = 12`, `E_before = 2`, `S_student = 10`, học phí kỳ đầu là `600.000 × 10/12 = 500.000đ`. Nếu buổi hủy chưa được thay thế và kỳ chưa được xác định đủ số buổi có phí, phải dùng lịch/kỳ đã điều chỉnh; không tự lấy số lịch dự kiến làm mẫu số.

## IV.4. Đặc tả hoàn tiền cho học sinh mới giữa kỳ

### IV.4.1. Công thức

Với học sinh mới giữa kỳ:

- `F = F_student`: học phí kỳ đầu đã điều chỉnh và phải nộp.
- `S = S_student`: số buổi thuộc phạm vi học phí của học sinh đó.
- `E_refund`: số buổi nghỉ có phép được duyệt đủ điều kiện hoàn, chưa học bù, nằm trong phạm vi `S_student`.

`H_gốc = F_student / S_student × E_refund`

`H = 1.000 × floor((H_gốc + 500) / 1.000)`

Tính tổng trước, làm tròn một lần. Không làm tròn đơn giá từng buổi; không đưa buổi đã học bù hoặc buổi ngoài phạm vi học phí vào `E_refund`.

Với học sinh học trọn kỳ, tiếp tục dùng công thức `F_full / S_full × E_refund` như B0.2. Phần bổ sung này chỉ điều chỉnh cơ sở `F` và `S` đối với học sinh mới giữa kỳ.

### IV.4.2. Ví dụ số

**Ví dụ A — Khối 9:** Học phí trọn kỳ 600.000đ/12 buổi; học sinh vào sau 3 buổi đã diễn ra; học phí kỳ đầu 450.000đ cho 9 buổi thuộc phạm vi. Có 2 buổi nghỉ phép đủ điều kiện, chưa học bù:

`450.000 / 9 × 2 = 100.000đ` quyền lợi hoàn.

**Ví dụ B — Khối 8/10:** Học phí trọn kỳ 500.000đ/8 buổi; học sinh vào sau 3 buổi đã diễn ra; học phí kỳ đầu 312.500đ cho 5 buổi thuộc phạm vi. Có 3 buổi nghỉ phép đủ điều kiện, chưa học bù:

`312.500 / 5 × 3 = 187.500đ`, làm tròn tổng một lần thành `188.000đ`.

### IV.4.3. Chặn hoàn trùng

1. Mỗi buổi nghỉ gốc chỉ được đưa vào tổng quyền lợi tối đa một lần.
2. Buổi đã học bù bị loại khỏi `E_refund`.
3. Một lần tổng kết cuối kỳ tạo một bản kết quả quyền lợi có định danh; chạy lại không tạo quyền lợi mới nếu không có điều chỉnh được duyệt.
4. Phần quyền lợi đã được cấn trừ và phần đã thực chi là hai phần xử lý loại trừ nhau; không được dùng cùng một phần quyền lợi cho cả hai.
5. Tách biệt: `H` là tổng quyền lợi được xác định; `K` là phần quyền lợi đã cấn trừ hợp lệ; `R` là tiền thực tế đã chi; `U` là phần quyền lợi còn chưa xử lý. Khi phân bổ đầy đủ và không có điều chỉnh, đối chiếu `H = K + R + U`. Mỗi phần phải có tham chiếu và không được ghi nhận đồng thời ở hai trạng thái.
6. Việc tính `H` không tự động làm giảm nghĩa vụ, không tự ghi nhận `K`, không tạo dòng tiền `R` và không được hiển thị là đã hoàn tiền.
7. Quy trình xử lý khi phát hiện học bù hoặc sai sót sau khóa kỳ/ sau thực chi vẫn là OPEN theo B0.2; không tự mở kỳ hoặc ghi đè lịch sử.

## IV.5. Truy vết yêu cầu và ca kiểm thử bổ sung

| Quyết định | Yêu cầu mới | Liên kết yêu cầu nền | Ca kiểm thử | Kết quả mong đợi |
|---|---|---|---|---|
| DEC-TUITION-01 | REQ-LC-005 | REQ-FEE-002, REQ-ORG-002 | TC-LC-005 | Khối 9 vào sau 3/12 buổi: nghĩa vụ 450.000đ chính xác; không làm tròn. |
| DEC-TUITION-01 | REQ-LC-005 | REQ-FEE-002 | TC-LC-006 | Khối 8 vào sau 3/8 buổi: nghĩa vụ 312.500đ; giữ nguyên số lẻ 500đ. |
| DEC-TUITION-01 | REQ-LC-005 | REQ-ORG-004 | TC-LC-007 | Buổi giáo viên hủy trước ngày vào không tính là đã học; khối 9 có 2 buổi đã học và 1 buổi hủy: học phí 500.000đ. |
| DEC-TUITION-02 | REQ-LC-006 | REQ-LC-001, REQ-LC-005 | TC-LC-008 | Học sinh khối 9 nộp 450.000đ/9 buổi, nghỉ đủ điều kiện 2 buổi: quyền lợi 100.000đ. |
| DEC-TUITION-02 | REQ-LC-006 | REQ-LC-001, REQ-LC-005 | TC-LC-009 | Học sinh khối 8 nộp 312.500đ/5 buổi, nghỉ đủ điều kiện 3 buổi: 187.500đ trước làm tròn, 188.000đ sau làm tròn. |
| DEC-TUITION-02 | REQ-LC-006 | REQ-MU-001/002, REQ-LC-001 | TC-LC-010 | Buổi nghỉ đã học bù không nằm trong `E_refund`; không được hoàn cho buổi đó. |
| DEC-TUITION-02 | REQ-LC-006 | REQ-LC-004, REQ-B02-008 | TC-LC-011 | Cùng một quyền lợi không thể vừa cấn trừ vừa thực chi; tổng `K + R + U` không vượt `H`. |
| DEC-TUITION-02 | REQ-LC-006 | REQ-FEE-007, REQ-LC-004 | TC-LC-012 | Chạy lại tổng kết cùng dữ liệu không tạo quyền lợi hoặc giao dịch chi trùng. |
| DEC-TUITION-02 | REQ-LC-006 | REQ-LC-004 | TC-LC-013 | Chỉ mới tính quyền lợi `H`, hệ thống không báo đã thực chi `R`. |

**Trạng thái kiểm thử:** Tất cả ca trên là ca kiểm thử được đặc tả, chưa chạy; trạng thái `NOT RUN`. Không biến ví dụ số thành bằng chứng nghiệm thu.

## IV.6. Các điểm OPEN được giữ nguyên

| Mã | Nội dung | Trạng thái |
|---|---|---|
| OPEN-FEE-01 | Người có quyền duyệt nghỉ phép | OPEN |
| OPEN-FEE-02 | Người có quyền duyệt hoàn và người thực chi | OPEN |
| OPEN-FEE-03 | Căn cứ, hạch toán và quy trình cấn trừ A | OPEN |
| OPEN-FEE-04 | Xử lý phần quyền lợi còn dư sau cấn trừ | OPEN |
| OPEN-FEE-05 | Học sinh nghỉ hẳn trước cuối kỳ | OPEN |
| OPEN-FEE-06 | Phát hiện học bù sau khi khóa kỳ | OPEN |
| OPEN-FEE-07 | Phát hiện sai sau khi đã thực chi | OPEN |
| OPEN-FEE-08 | Ảnh hưởng của buổi giáo viên hủy đến hoàn tiền | OPEN |
| OPEN-FEE-09 | Mở lại kỳ đã khóa và điều chỉnh | OPEN |
| OPEN-FEE-10 | Quy trình thực chi và đối soát TM/CK | OPEN |

Không tự lấp các điểm OPEN bằng giả định. `REQ-LC-005/006` bổ sung đặc tả cho hai quyết định đã xác nhận, không phê duyệt toàn bộ phân hệ tài chính hoặc MVP.

## IV.7. Ghi chú tương thích với B0.2

- `REQ-LC-001` tiếp tục là quy tắc hoàn cuối kỳ nền; `REQ-LC-002` tiếp tục điều chỉnh trường hợp ngừng học giữa kỳ. Không đồng nhất hai nghiệp vụ.
- `REQ-LC-004` và `REQ-B02-008` tiếp tục yêu cầu lựa chọn hoàn thực trả hoặc cấn kỳ sau theo quyền, theo dõi riêng và không áp dụng hai lần.
- Bảng quyền lịch sử B0.1/B0.2 không tự cấp thêm quyền mới. Không thay đổi quyền duyệt hoặc thực chi.
- Không thay đổi quyết định MVP, công nghệ, database schema, giao diện, API hoặc triển khai.
- B0.3 là cập nhật tài liệu nghiệp vụ; chưa có thay đổi mã nguồn và chưa có kiểm thử phần mềm.
