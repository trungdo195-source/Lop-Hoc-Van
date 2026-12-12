# DEPLOYMENT — hợp đồng vận hành ứng viên
Codex Cloud là môi trường phát triển/test, không phải máy chủ vận hành 24/7. GitHub private chỉ code, tài liệu, migrations, fixture giả, lockfile, test, config mẫu; không chứa .env thật, khóa, danh sách học sinh, dump/ảnh giao dịch/production. Repo trống ở lần kiểm tra trước; chưa xác minh live lượt này, không có commit hiện hành để báo PASS. Quyền đọc/ghi/commit/push/merge/staging/production cấp riêng theo task; không tự tạo nhánh/merge nếu Owner chưa cấp.

## Môi trường và ngân sách
Dev cô lập -> GitHub phiên bản -> staging dữ liệu giả -> production sau B/C và Owner. Một web/API và PostgreSQL tách credential/database theo môi trường; HTTPS, secret manager/env riêng, least privilege, không dùng credential prod ở dev/staging. CI sau quyền: lockfile, install reproducible, lint/typecheck/unit/integration/e2e theo lát, migration dry-run, dependency scan, test report; không yêu cầu pipeline production trước viết code. Scheduler ở server kể cả khi web đóng, 09:00 Asia/Ho_Chi_Minh, retry/revalidate/dedupe theo NT; không tự gửi PH/Zalo. Health/readiness kiểm DB, job last success, disk, error rates, backup age; giám sát tách khỏi dịch vụ khi vận hành. Dự toán từng mục hosting/API+DB, storage, backup, logs; mục tiêu 100–300k/tháng B02-003, không gồm ChatGPT/Codex, thiết bị/domain, dịch vụ thông báo ngoài. Không phải báo giá; chưa chọn nhà cung cấp hoặc mua.

## Mốc trước build (A/G1) và trước dữ liệu thật/phát hành (B/C)
A: thiết kế giới hạn dữ liệu giả, quyền sandbox task, nguồn stack/phạm vi, quyền server, kế hoạch migration/restore/kiểm thử và dự toán. Không cần test restore app trước code. G1 mở bởi Owner, quyền ghi riêng. B: test RBAC/API/file/export, quyền PH, kiểm secrets/log/cache, danh mục dữ liệu trẻ em, căn cứ pháp lý/đồng ý và thời hạn lưu, staging thật có kiểm thử ứng dụng + đối soát + backup/restore đo. C: kiểm runbook, CI/release/rollback, giám sát, lịch job, dự toán và phê duyệt chi/production; không P0/P1. SEC-C01 sandbox có nguồn; C02 Windows quyền tối thiểu, C03 GitHub, C04 CI, C05 cô lập, C06 RBAC, C07 dữ liệu, C08 backup là ánh xạ ứng viên, chưa có checklist nguyên văn. Không tự đánh SEC PASS.

## Backup / Restore / Rollback
DEC-AUD-12/13: backup mã hóa hằng ngày, bản sao tách biệt, thử restore tháng, runbook một trang và dự phòng thủ công; RPO tối đa 24h/RTO mục tiêu 24h đã ghi nhận qua Register reviewer đối chiếu, cần evidence khi vận hành. Owner giữ khóa/quyết định restore, vợ dự phòng; O-10 chốt nơi giữ bản sao/khóa và retention, không tự thuê. Kiểm age bản sao cuối/alert khi lỗi; ngưỡng cảnh báo sớm kỹ thuật đề xuất (ví dụ 20h), không thay RPO. Backup không phải cache offline. Kiểm khả năng giải mã/restore ở môi trường cô lập trước B; đo thời gian, đối chiếu count/hashes dữ liệu phù hợp, số dư từng sổ, quyền, receipt, attendance; chứng minh khôi phục và đối soát giao dịch phát sinh sau mốc backup. Không restore đè production khi chưa có lệnh Owner. Rollback code độc lập rollback DB; migration backward-compatible khi phù hợp, backup trước thay lớn, thử forward-fix/restore với rollback plan, không chạy migration phá hủy nếu chưa duyệt. Giữ dữ liệu sau restore theo đối soát, không tự nhập lại giao dịch không rõ kết quả.

## Runbook tối thiểu
| Sự cố | Xử lý |
|---|---|
| Mất Internet | Trang cảnh báo, khóa nghiệp vụ ghi. Người trực nếu cần ghi sổ giấy, kiểm sức chứa thật. Không có chức năng offline; nhập bù online chỉ theo quyền, đối soát dữ liệu hiện có; phiếu giấy/tiền đã nhận theo O-06. |
| Mất ACK | Không coi thất bại/chưa thu; tra ID/nhật ký server, kiểm tiền/phiếu trước ghi lại; không tự replay. |
| Server/DB lỗi | Khóa luồng ảnh hưởng, thông báo đúng, giữ log đã lọc, báo Owner; không mở quyền hoặc bật offline. |
| Lộ dữ liệu/mất thiết bị | Thu hồi phiên/quyền server, điều tra audit đã lọc, xử lý theo chính sách/pháp lý, không phát tán log/PII. |
| Migration/release lỗi | Dừng ghi luồng ảnh hưởng, giữ evidence, rollback code nếu tương thích; DB forward-fix/restore chỉ sau duyệt, đối soát trước mở lại. |
| Backup lỗi | Báo Owner, kiểm bản sao hợp lệ gần nhất, chạy lại theo quyền, không tuyên bố phục hồi được khi chưa diễn tập. |

Mỗi phiên bản lưu commit, config mẫu, schema/migration, test actual, known issues, chi phí, người duyệt và phương án rollback. Chưa có máy chủ, báo giá, restore, pháp lý hoặc kiểm thử thật được xác nhận trong lượt này.

## Kiểm hồi quy tài chính trước dữ liệu thật (Owner 11/12)
Kiểm cấu hình và phép tính O-04 A ở UI/API/import/DB; restore, migration, báo cáo và phiếu giữ đúng VND nguyên đồng, không tự chuyển đổi số tiền lịch sử; nếu phát hiện giá trị không nguyên, đưa vào đối soát theo quyền và không tự làm tròn. Kiểm thực tế NOT RUN. Không mở B/C hoặc tự xử lý chính sách lịch sử.

Owner đã cấp quyền code/test nhánh phát triển S0/S1; chưa cấp push/merge/deploy, dữ liệu thật hoặc mua dịch vụ.
