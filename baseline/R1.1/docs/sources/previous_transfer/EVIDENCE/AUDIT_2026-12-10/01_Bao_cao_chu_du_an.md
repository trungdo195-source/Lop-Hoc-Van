# Thẩm định độc lập Build Lớp Học
**10/12/2026 · Hồ sơ ứng viên trước Codex Cloud · Dành cho chủ dự án**

| Mốc | Kết luận | Điều kiện hoặc phạm vi |
|---|---|---|
| Bắt đầu build | **CONDITIONAL GO** | Chuẩn bị ngay thiết kế và ca giả lập 9A. Bắt đầu viết phần mềm cho lát nền và 9A sau khi khôi phục AGENTS, quyết định stack và GATE có hiệu lực, xác minh repo/nhánh, cấp quyền theo task và duyệt cách chốt vắng offline. |
| Build toàn bộ theo EDU-PRODUCTION-01 | **NO GO hiện tại** | Hồ sơ chưa đủ để chạy liền đến học phí, hoàn/cấn, Excel và vận hành. Mỗi lát cần nguồn, điều kiện nghiệm thu và quyền riêng. |
| Nhập dữ liệu thật | **NO GO** | Chờ cổng quyền, dữ liệu trẻ em, offline, tiền, sức chứa, nhập liệu, backup/restore, pháp lý và kiểm toán. Dữ liệu thật chỉ vào hệ thống được duyệt riêng. |
| Phát hành | **NO GO** | Chờ giải quyết mọi P0/P1 thuộc phạm vi phát hành, có bằng chứng thiết bị thật, đồng thời, đối soát, restore, staging và kiểm tra độc lập. Owner duyệt riêng. |

## Phần có thể bắt đầu

1. **Ngay bây giờ** có thể kiểm nguồn và quyền, chuẩn bị ca 9A giả với mốc 17:00–18:45, thiết kế kiểm thử tiền và wireframe. Có thể đặc tả đăng ký tối thiểu, tìm theo tên/mã và nhận diện trùng tên. Giữ V2.2 A, A+ V6.3 A, P1 A và REQ-CARD-002.
2. **Sau khi chốt quyền và cổng lát đầu**, build nền xác thực, phân quyền, lịch sử và lát 9A giả trên nhánh được cấp quyền. Điểm danh offline là yêu cầu MVP. Thử trên Windows, iPad và điện thoại.
3. **Sau khi chốt nghiệp vụ tiền**, mới mở nhận trước, thu, sửa sai, khóa kỳ và hoàn/cấn theo lát. Chặn chính xác các nhánh OPEN. Excel dùng mẫu trắng/giả cho đến khi duyệt quy tắc nhập và chuyển đổi.

## Việc phải giải quyết trước

| Vấn đề | Ảnh hưởng | Hành động |
|---|---|---|
| Thiếu quyền và kiến trúc | Codex có thể chọn sai stack hoặc ghi ngoài quyền | Khôi phục V1.2, AGENTS, Decision Register, A-01/A-02, GATE, SEC. REVIEW-001–003 |
| Chốt vắng khi máy offline | Lượt đến 18:44:59 có thể bị báo vắng 18:45 | Quyết định trạng thái tạm, thời hạn đối chiếu, quyền sửa và trách nhiệm. REVIEW-009, 021–022 |
| Một khoản tiền có thể ghi hai lần | Hai máy cùng ghi một khoản 300.000đ | Định danh lần nhận, chứng từ tạm, quy trình đối soát giấy/CK và gửi lại. REVIEW-015–018, 037 |
| Lịch hủy, nợ và hoàn còn hở | Hai cách chọn mẫu số cùng hồ sơ ra 500.000đ và 490.909 1/11đ. Quyền lợi có thể 188.000đ dù chỉ nhận 100.000đ | Chốt snapshot buổi, đơn vị EXACT, xử lý thiếu tiền, cấn/chi và sửa sau khóa. REVIEW-012–016, 019–020, 040 |
| Dữ liệu, quyền và khôi phục | Máy mất mạng vẫn đọc cache, bảng xuất thoát khỏi nhóm, rollback có thể mất tiền/lượt | Chốt vòng đời dữ liệu, giới hạn quyền, kiểm restore trên dữ liệu giả. REVIEW-021–027 |
| Prototype lệch thao tác | Đổi em có thể giữ tiền và dấu xác nhận CK của em trước | Đặc tả trạng thái, đối chiếu mockup đã duyệt, kiểm thiết bị thật. REVIEW-006, 031–035 |

## Phần có thể để bản cập nhật sau

Có thể hoãn dark mode, tinh chỉnh màu thương hiệu, khổ A5, báo cáo tổng hợp nâng cao và tối ưu thiết bị ngoài phạm vi đã duyệt. Có thể xếp Smart Entry và Excel nâng cao ở lát sau. Telegram có thể làm sau nếu Owner duyệt phạm vi phát hành và giữ thông báo nội bộ bắt buộc. Giữ nguyên REQ/TC cho tính năng hoãn. Mọi P0/P1 trong phạm vi phát hành vẫn chặn mốc.

Các rủi ro phải chặn trước vận hành gồm thu/hoàn/cấn trùng, báo thực nhận khi CK chưa xác nhận, tự ghi qua khóa kỳ, mất dữ liệu khi phục hồi hoặc gửi lại, lộ hồ sơ/ảnh/nợ, không kiểm soát quyền đã thu hồi, vượt sức chứa an toàn và dùng dữ liệu thật trước cổng bảo mật/pháp lý.

## Owner cần duyệt

Ưu tiên nguồn và quyền từng lát, sau đó là hòa giải offline, lịch và sức chứa, ngoại lệ tiền và quyền duyệt chi, vòng đời dữ liệu và khôi phục, nguồn thiết kế thay thế nếu thiếu bản gốc, ngân sách và hai mốc dữ liệu thật/phát hành. Xem phiếu quyết định ở 06_Nguon_yeu_cau_va_quyet_dinh.md.

## Phạm vi bằng chứng

Đã đọc 29 tệp và kiểm 28 checksum nội bộ, đối chiếu 93 REQ, 100 TC gốc, 12 ca UI dự thảo và 20 UIR. Mỗi REQ có liên kết TC gốc ở cấp mã. Nhiều TC thiếu dữ kiện để phân biệt đúng/sai và thiếu bằng chứng thực thi. Tất cả ca phần mềm đều **NOT RUN**. HTML được rà soát tĩnh, chưa chạy trên thiết bị hay đo tốc độ thao tác. Repo thật, nguồn duyệt ngoài ZIP, staging, dữ liệu thật và secrets chưa được kiểm. Mức P0/P1 là xếp hạng rủi ro từ hồ sơ. Tình huống minh họa dùng dữ liệu giả. Hồ sơ gốc được giữ nguyên.

## Bộ bàn giao

- **02** Sổ phát hiện đầy đủ, có dòng nguồn, tình huống, xử lý, test và người phụ trách.
- **03** Ma trận xung đột và đối chiếu tất cả XR.
- **04–05** Tài chính, kiến trúc, dữ liệu, bảo mật, offline và vận hành.
- **06–07** Nguồn thiếu, yêu cầu cần rõ, phiếu Owner và 20 luồng UI.
- **08–10** Ca kiểm thử bổ sung, đề xuất từng tệp, bằng chứng đọc nguồn.
- **Ba CSV** Truy vết tất cả REQ, TC và ca UI.
