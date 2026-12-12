# Trích nguyên văn B0.3 — không phải export chat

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

TC-B02-026 (nguyên dòng):

| Chốt 03/12 hoàn khoản đóng trước | REQ-B02-026 | LC-003/004, FEE-004 | Chưa quyết mở kỳ thì chỉ theo dõi tiền nhận trước. Sau xác nhận không mở, tự tạo danh sách Chờ hoàn từ số dư chưa cấn đã xác định thuộc kỳ/nhóm bị hủy, có tham chiếu khoản thu gốc và liên hệ phụ huynh theo quyền. Tiền chưa xác định đích chuyển đối chiếu, không tự gán. Chỉ người được phép xác nhận số, ngày và phương thức thực trả; hoàn một phần tiếp tục hiện số còn phải trả. Không tự chuyển tiền. | TC-B02-026 | Đã nhận trước 600.000đ, đã cấn hợp lệ 200.000đ: danh sách hoàn 400.000đ, chạy lặp không tạo trùng. Hoàn 150.000đ thì còn 250.000đ; không đánh dấu hoàn tất khi chưa trả đủ. | NOT RUN |
