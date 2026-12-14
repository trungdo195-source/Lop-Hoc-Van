# Hồ sơ Builder S0/S1 ngày 13/12/2026

Repo trungdo195-source/Lop-Hoc-Van, dev/s0-s1 tại 8e80477f21a43411301ba845bd3bf5d06503f9d8. Chỉ patch local. Chưa có kết luận Judge, SEC hoặc nghiệm thu Owner.

## Tái hiện

1. Dùng checkout sạch riêng đúng HEAD. Không áp patch lên thư mục Builder đã có file untracked. Giải nén hồ sơ riêng. Kiểm CHECKSUMS.sha256 theo đường dẫn từ gốc gói.
2. Từ checkout sạch chạy `git -c core.autocrlf=false apply --check <đường-dẫn-patch>` rồi `git -c core.autocrlf=false apply <đường-dẫn-patch>`. SHA-256 của s0-s1.patch là a8a8dddf54ec830dd79648141256e52f9bc159cc36d211a1bb2a2cc029be7729. Builder thử áp ngoài repo và so từng byte khớp 36/36. Patch chứa app, test, tài liệu. Evidence có riêng trong gói.
3. Theo docs/RUN_LOCAL.md mục Runner local cho Judge. Dùng PostgreSQL tạm riêng 55433, dữ liệu giả, không dùng DB demo 55432. Đặt SHOTS vào thư mục mới. Ghi log, exit, ảnh và hash riêng. Không dừng DB demo vì tmpfs.
4. Kiểm độc lập việc thu hồi quyền khi phiên đang mở, ghi đồng thời một ID, sửa khi phiên bản cũ, chốt trùng lúc ghi, mất phản hồi sau commit và nạp lại. Đối chiếu cả DB, audit và UI. Chỉ một lượt ghi hợp lệ, không tự phát lại, không ghi đè sửa tay. Kiểm 9A bằng giờ server Asia/Ho_Chi_Minh tại hai phía và đúng 17:00, 17:45, 18:45.

## Đọc kết quả

- matrix.csv có 28 dòng. Sáu bộ nhánh riêng sao từ register. Các dòng khác ghi giới hạn task, cần đọc cùng bộ effective trong register. PASS ở observed_status chỉ áp dụng cho quan sát ghi cùng dòng. Toàn ca hỗn hợp chưa chạy đủ. 11 mục phụ ở §5 chỉ là giới hạn fixture.
- checks.log chứa preflight, snapshot, Docker và smoke. red-green.log chứa các lần FAIL và lần chạy lại, tìm npm run verify cuối cùng. Log trích từ đầu ra lệnh, chuẩn hóa xuống dòng và ẩn mật khẩu. Không suy ngược thời điểm preflight trước lần code ngày 12 từ kết quả ngày 13.
- Windows, Node 26.13.1, npm 11.20, Edge 159.0.4402.55 headless, PostgreSQL 17.12. Verify exit 0 gồm lint, 5 unit, 15 ca con API và một suite bao ngoài, build, Edge. Các lỗi về ngày, quyền, replay, phiên bản sửa, chặn ghi khi API lỗi, sự kiện đầu và giữ cuộn đã được chạy lại. Ảnh edge/ là trung gian. Dùng edge-final/ cho ca dịch giờ trên schema test và docker-edge.png cho demo thật.
- TC-ONLINE-01/02 và G1-ATT-01–08 đối chiếu test/domain.test.mjs, test/api.integration.test.mjs, test/browser.mjs. Mất mạng qua trình duyệt, API 503 và mất ACK qua chặn phản hồi. Ba phiên Edge độc lập trên cùng máy. Chưa xác minh mọi tổ hợp thời gian thực.
- REV-T01–05 kiểm hồ sơ, REV-T07/43 kiểm fixture. REV-T09/21/22/23/25/27/31/33/34/35/36/39 và UI-REV-T01/02/03/04/05/09/10/12 chỉ có bằng chứng từng phần qua matrix và test. NOT VERIFIED cho kết luận trọn từng REV.
- NOT RUN cho nghiệm thu tương tác Windows, iPad Safari và điện thoại thật, camera hoặc đầu đọc vật lý, xoay máy, bàn phím ảo, zoom 200%, ngắt mạng vật lý. Trên LAN riêng theo RUN_LOCAL, kiểm ba máy cùng 9A, cuộn danh sách, quét trùng, xoay máy, nhập liệu, ngắt và nối lại. Ghi máy, hệ điều hành, trình duyệt, giờ, ảnh và kết quả server. Không dùng dữ liệu thật.
- BLOCKED theo quyền với nhánh ngoài S0/S1. Không sửa expected, không đóng OPEN, không phát hành.

## Bảo toàn

Trước sửa có 35 file untracked. 33/33 hash cũ khớp, giao 32 file. third_party/superpowers/LICENSE đã tracked. Ba file riêng của danh sách untracked là 2026-12-12-branch-status.md, 2026-12-12-files.sha256 và 2026-12-12-preflight.md trong evidence/s0-s1. Checkpoint ngoài repo S0S1-8e80477-20261213.zip đọc lại 35/35 khớp, SHA-256 A8D7A0D0E494DAA55F51C46CA24B725193EE04512159B4779EA615C0147F344D. Hash ngày 12 mô tả trạng thái cũ, không dùng để đánh giá bản đã sửa.
