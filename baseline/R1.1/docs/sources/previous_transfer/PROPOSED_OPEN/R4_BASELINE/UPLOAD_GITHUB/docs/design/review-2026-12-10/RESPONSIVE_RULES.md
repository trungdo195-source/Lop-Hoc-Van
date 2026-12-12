# Quy tắc responsive — dự thảo

**Trạng thái: PROPOSED — tài liệu để thẩm định; không phải phê duyệt, không thay B0.3, không tự mở GATE.**

| Môi trường thử | Bố cục đề xuất | Kiểm tra |
|---|---|---|
| 360/390 px mobile | một cột, điều hướng gọn, nhật ký xếp dọc/thu gọn | không tràn ngang, bàn phím không che nút |
| 768/820 px tablet dọc | danh sách chính ưu tiên; nhật ký có thể thu gọn nếu thiếu chỗ | thao tác cảm ứng, xoay màn hình |
| 1024 px tablet ngang | danh sách chính + nhật ký riêng | giữ vị trí cuộn, 5/10 lượt |
| 1280/1440 px desktop | sidebar + bảng + panel | bàn phím, tìm nhanh, zoom |
Breakpoint trên là đề xuất, không thay REQ-UI-001/002. Bảo toàn nhận diện khi cuộn; không giấu lỗi/offline/chờ đồng bộ dưới fold. Không phụ thuộc hover. Không giả định đồng bộ nền Safari/IndexedDB luôn bền. Kiểm Windows + iPad Safari + điện thoại Android/iPhone thật theo nguồn G1 cần khôi phục; giả lập trình duyệt không thay thiết bị thật. Luồng in dùng CSS print riêng, không chốt A5 khi thiếu quyết định. Không trộn trạng thái học phí với điểm danh.
