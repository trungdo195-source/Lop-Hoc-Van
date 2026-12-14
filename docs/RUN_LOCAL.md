# Chạy Lớp Học Văn trên Docker Desktop

## Yêu cầu

- Docker Desktop đang chạy; Docker Engine và Compose truy cập được.
- npm registry chỉ cần khi Docker chưa có image app hoặc khi cài dependency lần đầu.
- Dữ liệu và mật khẩu trong `.env.example` là giả. Không nhập hồ sơ thật.

## Khởi động

Từ thư mục repo:

```powershell
docker compose --env-file .env.example up --build -d
docker compose --env-file .env.example ps
Invoke-RestMethod http://127.0.0.1:3000/api/health
```

Nếu PATH chưa có Docker, thay lệnh docker bằng `& "$env:LOCALAPPDATA\Programs\DockerDesktop\resources\bin\docker.exe"` trong PowerShell. Không cần cài PostgreSQL trên Windows.

Mở [Lớp Học Văn](http://127.0.0.1:3000). Ca 9A giả và năm nhóm có sẵn; ca mới nhất seed vào ngày phù hợp theo đồng hồ `Asia/Ho_Chi_Minh`.

Tài khoản demo:

| Tài khoản | Mật khẩu giả |
|---|---|
| `owner.demo` | `owner-demo-password-only` |
| `spouse.demo` | `spouse-demo-password-only` |
| `mother.demo` | `mother-demo-password-only` |
| `support.demo` | `support-demo-password-only` |

Hai tài khoản admin ngang quyền trong lát S0/S1. Tài khoản hỗ trợ chỉ có quyền fixture nhóm 9A. Tài khoản mẹ không có endpoint tài chính trong lát này.

## Dùng thử

- Chọn Điểm danh, nhóm 9A và buổi. Giờ Việt Nam mở 17:00, bắt đầu 17:30, đúng 17:45 vẫn đúng giờ, sau đó trễ, khóa 18:45, kết thúc 19:00. Đóng tab không chốt. Nếu app chạy qua ngày hết ca mẫu, khởi động lại riêng app để tạo ca kế tiếp.
- Thẻ dùng UUID. Nhập tên đầy đủ duy nhất hoặc quét UUID bằng máy quét kiểu bàn phím rồi Enter để ghi khi ca mở. Với tên trùng, đối chiếu ID. Dùng Trùng tên trong từng tab. Thử Nguyễn An để xem lịch sử 5 rồi 10 lượt.
- Chọn Thêm học sinh, khối, nhóm, họ tên giả. Chọn Lưu hồ sơ hoặc Lưu & điểm danh. Số điện thoại và trường có thể để trống. Xác nhận tên trùng chỉ khi đó là người khác.
- Quản trị viên xác nhận nghỉ có phép bằng lý do, hoặc vào Tất cả để sửa từng lượt có lý do. Trong Tài khoản có thể cấp hoặc thu hồi riêng quyền điểm danh 9A của hỗ trợ.
- Nếu mất phản hồi, nối lại và chọn Đối chiếu. Khi chưa có kết quả chắc chắn, kiểm tra danh sách và lịch sử trên máy chủ trước khi nhập lại. Không có hàng đợi ngoại tuyến.
- Thử trên mỗi thiết bị với tài khoản riêng. Kiểm tra bàn phím, xoay, zoom 200%, hai dòng liên tiếp, cùng quét một ID, ngắt mạng rồi nối lại, thu hồi quyền. Ghi thiết bị, phiên bản trình duyệt, thời điểm, kết quả và ảnh giả riêng.

## Dừng và reset

```powershell
docker compose --env-file .env.example stop app
docker compose --env-file .env.example start app
```

Dừng riêng app giữ DB chạy. Dừng container db hoặc Docker Desktop sẽ làm mất dữ liệu giả trong tmpfs. Chỉ khi muốn reset toàn bộ fixture của dự án, dùng `docker compose --env-file .env.example down` rồi khởi động lại theo mục trên. Không xóa volume.

## Kiểm tra từ iPad hoặc điện thoại

Mặc định cổng app chỉ nghe trên loopback. Để dùng trong LAN, đặt `APP_HOST_BIND` trong tệp env riêng thành địa chỉ IPv4 LAN của chính máy Owner, rồi chạy Compose với `--env-file` trỏ đến tệp đó. Mở `http://<IPv4-LAN>:3000` trên thiết bị cùng mạng. Không cấu hình router port forwarding hoặc mở truy cập Internet. Trả `APP_HOST_BIND=127.0.0.1` sau khi kiểm tra.

Máy thật, Safari thật và thao tác camera chưa được Builder kiểm chứng; ghi NOT RUN cho đến khi Owner chạy trên thiết bị.

## Runner local cho Judge

Dùng Node 26, npm, Edge đã cài và Docker Desktop. Từ checkout riêng đã áp dụng patch, chạy:

```powershell
npm ci
docker run --rm -d --name lop-hoc-judge-8e80477 -p 127.0.0.1:55433:5432 --tmpfs /var/lib/postgresql/data:rw,size=512m -e POSTGRES_DB=lop_hoc_test -e POSTGRES_USER=fixture -e POSTGRES_PASSWORD=synthetic_only postgres:17-alpine@sha256:69bacad2d537e24ac7f3e54cf875c3f0c2e8a985a40db3f63d27ab777748cd67
docker exec lop-hoc-judge-8e80477 pg_isready -U fixture -d lop_hoc_test
npm run verify
docker stop lop-hoc-judge-8e80477
```

Chờ pg_isready báo accepting connections. Nếu cổng đã bận, kiểm tra chủ sở hữu trước, không dừng container khác. Runner lần lượt lint, unit, API, build và Edge headless. Mỗi suite dùng schema tạm riêng trên 55433, không dùng DB demo 55432. Đặt SHOTS trỏ đến thư mục bằng chứng mới nếu cần ảnh. Ca UI dịch mốc giờ trong schema test để kiểm được ngay, không chỉnh đồng hồ máy.

