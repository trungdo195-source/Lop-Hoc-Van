# Tài chính — bản đối chiếu nguyên văn và điểm soi lỗi

**Trạng thái: PROPOSED — tài liệu để thẩm định; không phải phê duyệt, không thay B0.3, không tự mở GATE.**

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

## Bổ sung câu hỏi thẩm định (không sửa quy tắc gốc)
- EXACT cho mức phí/số buổi bất kỳ có thể phát sinh phần lẻ dưới 1 VND; xác định miền cấu hình hoặc quy tắc mới qua Owner, không tự làm tròn.
- Mẫu số S_student=0 hoặc S_full chưa xác lập, vào học đúng ngày cuối, sửa lần có mặt đầu tiên sau khi đã thu: chặn/sổ đối chiếu nào? Kiểm lại REQ-STU-006.
- FEE-004 yêu cầu xác nhận dư; B02-006 tự cấn khoản nhận trước có kỳ đích khi đủ điều kiện. Phân biệt nộp dư với nhận trước; không mở rộng tự cấn cho mọi khoản.
- Xác nhận mẹ vợ sửa khoản thu không đồng nghĩa được mở khóa kỳ, duyệt hoàn hoặc thực chi; quyền và audit riêng.
- B02-009 điều chỉnh -100.000đ: đối chiếu phân bổ, doanh thu, phiếu gốc, nghĩa vụ, kỳ khóa và báo cáo sau sửa.
- Chạy lại tổng kết, thu nhiều thiết bị, retry mất phản hồi, cấn và chi cùng lúc, hủy/đổi buổi sau khóa, nghỉ hẳn/tạm nghỉ, không mở kỳ: cần test đối soát từng đồng. Không tự quyết 10 OPEN-FEE.
