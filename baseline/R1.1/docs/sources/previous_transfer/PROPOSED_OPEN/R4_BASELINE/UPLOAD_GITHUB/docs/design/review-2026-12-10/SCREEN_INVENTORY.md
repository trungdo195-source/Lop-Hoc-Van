# Danh mục 20 màn hình và luồng

**Trạng thái: PROPOSED — tài liệu để thẩm định; không phải phê duyệt, không thay B0.3, không tự mở GATE.**

| Mã review | Màn hình/luồng | Nguồn/kiểm tra | Trạng thái |
|---|---|---|---|
| UIR-01 | Đăng nhập, tài khoản, tạo nhân viên, cấu hình quyền | RBAC; B02-004 | REVIEW — không xác nhận bố cục đã duyệt |
| UIR-02 | Tổng quan hôm nay, lịch, việc cần làm, sĩ số, công nợ | ORG/ATT/FEE/NT; bố cục tổng quan mới | REVIEW — không xác nhận bố cục đã duyệt |
| UIR-03 | Điểm danh nhanh: danh sách, tìm/quét, 5/10 lượt gần nhất, thu tại dòng | ATT-001–009, UI-001/002 | REVIEW — không xác nhận bố cục đã duyệt |
| UIR-04 | Đăng ký nhanh, lưu & điểm danh, nhận diện trùng tên | STU-001–003, CARD | REVIEW — không xác nhận bố cục đã duyệt |
| UIR-05 | Hồ sơ HS, lịch sử, ngừng/tạm nghỉ/quay lại | STU, B02-017/019/020 | REVIEW — không xác nhận bố cục đã duyệt |
| UIR-06 | Thẻ HS, in theo nhóm, QR/barcode | CARD-001/002; kỹ thuật in còn mở | REVIEW — không xác nhận bố cục đã duyệt |
| UIR-07 | Năm học, khối, nhóm, lịch lặp, ca, buổi hủy/tăng cường | ORG, B02-021/022 | REVIEW — không xác nhận bố cục đã duyệt |
| UIR-08 | Kỳ học phí, mở/khóa kỳ, đổi mức phí, nhắc mở kỳ | FEE, B02-010/014/025 | REVIEW — không xác nhận bố cục đã duyệt |
| UIR-09 | Học bù, chọn quyền buổi gốc, cảnh báo lệch bài | MU, B02-016 | REVIEW — không xác nhận bố cục đã duyệt |
| UIR-10 | Chuyển nhóm, hiệu lực và kiểm tra ảnh hưởng | TR, B02-018/020 | REVIEW — không xác nhận bố cục đã duyệt |
| UIR-11 | Thu học phí A+ V6.3, phân bổ, TM/CK/kết hợp | FEE, B02-005/006/009/011–014 | REVIEW — không xác nhận bố cục đã duyệt |
| UIR-12 | Công nợ, tiền nhận trước/dư, đối chiếu, sửa sai | FEE, LC, B02-006/009 | REVIEW — không xác nhận bố cục đã duyệt |
| UIR-13 | Phiếu thu P1, xem/in lại, chi tiết kỳ | REC; A5 chưa chốt | REVIEW — không xác nhận bố cục đã duyệt |
| UIR-14 | Nghỉ phép, quyền hoàn, cấn, thực chi, kết kỳ | LC, DEC-TUITION, B02-007/008/026, OPEN-FEE | REVIEW — không xác nhận bố cục đã duyệt |
| UIR-15 | Hàng đợi offline, đồng bộ, xung đột và sửa sót | B02-002/011/015; G1 cần nguồn | REVIEW — không xác nhận bố cục đã duyệt |
| UIR-16 | Smart Entry, nội dung buổi, đánh giá, điểm, báo cáo học tập | LEARN, B02-023 | REVIEW — không xác nhận bố cục đã duyệt |
| UIR-17 | Excel mẫu, ánh xạ, preview, lỗi, xác nhận, xuất/in | DX | REVIEW — không xác nhận bố cục đã duyệt |
| UIR-18 | Thông báo nội bộ, báo cáo Telegram, nháp Zalo thủ công | NT, B02-024/025 | REVIEW — không xác nhận bố cục đã duyệt |
| UIR-19 | Báo cáo chuyên cần/tài chính, lọc quyền | ATT/FEE/LEARN/DX; báo cáo tổng thể còn mở | REVIEW — không xác nhận bố cục đã duyệt |
| UIR-20 | Cấu hình, nhật ký, sao lưu, khôi phục, trợ giúp | RBAC/GOV/DEC-AUD-12/13; kỹ thuật đề xuất | REVIEW — không xác nhận bố cục đã duyệt |


## Hợp đồng mỗi màn hình
Trước khi code: ghi UIR, REQ/DEC/TC gốc, vai trò/quyền, route đề xuất, dữ liệu vào/ra, trạng thái, thao tác, lỗi, offline/online, audit, điều kiện nghiệm thu. Không thêm cổng phụ huynh công khai. UIR là mã review, không phải REQ mới. UIR-19 báo cáo tổng thể còn mở; UIR-14 các quyền hoàn/chi còn OPEN. Màn hình không có quyền phải từ chối cả API. Kiểm từng route deep-link, quay lại, refresh và mất mạng.
