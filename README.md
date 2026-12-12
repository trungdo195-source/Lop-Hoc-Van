# Lớp Học Văn — điểm vào Codex S0/S1

Bộ khởi tạo áp dụng lựa chọn của Owner ngày 12/12/2026: **Superpowers có chọn lọc + một Codex thực thi + Judge theo hồ sơ hiện hành**.

## Đọc trước khi làm việc

1. [AGENTS.md](AGENTS.md): cách áp dụng lựa chọn mới và giới hạn của checkout.
2. [README baseline R1.1](baseline/R1.1/README.md), [AGENTS baseline](baseline/R1.1/AGENTS.md) và [Decision Register](baseline/R1.1/docs/DECISION_REGISTER.md).
3. [CODEX_TASK_S0_S1.md](baseline/R1.1/CODEX_TASK_S0_S1.md), rồi các đặc tả và dòng REQ/TC liên quan.
4. [Hướng dẫn Desktop, CLI, Cloud và bàn giao Judge](docs/CODEX_START.md).

Baseline là nguồn nghiệp vụ. Các tài liệu ở root chỉ tổ chức việc thực thi phương án đã chọn, không sửa quyết định hoặc tạo quyền mới.

## Phạm vi hiệu lực

- `GATE-G1 = OPEN_OWNER_SCOPE_S0_S1` theo hồ sơ Owner 11/12/2026 16:35, với điều kiện preflight thực tế.
- S0/S1, dữ liệu giả, nhánh phát triển; React/Vite/TypeScript + Node/TypeScript + PostgreSQL modular monolith; online-only.
- Quyền patch/commit/push/merge/deploy tách riêng. Quyền ghi mã không tự cấp quyền commit hoặc ghi GitHub.
- S2–S7, dữ liệu thật, tài chính ngoài fixture, cổng phụ huynh, mua dịch vụ và deploy chưa được cấp trong hồ sơ này.

## Cấu trúc

| Đường dẫn | Vai trò |
|---|---|
| `baseline/R1.1/` | Snapshot nguyên byte, đủ 56 tệp, có Manifest và validator gốc |
| `.agents/skills/` | Năm Skill Superpowers được chọn và một Skill `karpathy-guidelines` bổ sung; giữ nội dung upstream nguyên bản |
| `third_party/superpowers/LICENSE` | Giấy phép MIT của phần được nhập |
| `docs/SETUP_PROVENANCE.json` | Nguồn, phiên bản, hash gói baseline và hash từng tệp nhập |
| `docs/CODEX_START.md` | Cách dùng ba môi trường và lời giao việc |
| `evidence/setup/` | Bằng chứng kiểm bộ khởi tạo; không phải test ứng dụng |

Superpowers được cố định tại v7.1.0, commit `522986dabe61efd8bee711a6ffe30df679cf6195`. Bộ này không chứa bootstrap `using-superpowers`, SDD hoặc hệ thống orchestration. Năm Skill Superpowers được đọc từ repo. Skill bổ sung `karpathy-guidelines` được nhập từ [multica-ai/andrej-karpathy-skills](https://github.com/multica-ai/andrej-karpathy-skills), giữ nguyên nội dung upstream; cách áp dụng được giới hạn tại `AGENTS.md`. Nguồn, commit và hash được ghi trong `docs/SETUP_PROVENANCE.json`. Mỗi môi trường vẫn phải xác nhận khả năng nhận Skill và chạy công cụ.

## Kiểm snapshot tài liệu

Chạy trong thư mục `baseline/R1.1`:

```text
python scripts/validate_baseline.py
```

Validator kiểm hồ sơ; kết quả của nó không chứng minh app, SEC, thiết bị hoặc quyền môi trường đạt. Ghi log ngoài snapshot. Giữ nguyên byte snapshot; `.gitattributes` bảo vệ việc tự đổi xuống dòng khi checkout.

## Trạng thái lúc chuẩn bị

Ngày 12/12/2026, GitHub API trả về repo riêng tư `trungdo195-source/Lop-Hoc-Van` chưa có tệp và commit. Bộ khởi tạo được chuẩn bị ở local để xem xét lần ghi đầu. Chưa xác nhận plugin đã cài trên Desktop/CLI/Cloud; chưa chạy code app, PostgreSQL hoặc nghiệm thu thiết bị. Khi bắt đầu task, đọc trạng thái thực tế thay vì dùng đoạn lịch sử này làm trạng thái hiện tại.

## Nguồn

- [Repo dự án](https://github.com/trungdo195-source/Lop-Hoc-Van).
- [Gói R1.1 và nguồn đối chiếu](https://chatgpt.com/library?file_id=libfile_455daf1a8a5c8191acbcd44a717fc4ce&account_id=c6ed509c-7a3d-48ed-82be-a7344df8583b).
- [Log Judge kiểm hồ sơ đã lưu](https://chatgpt.com/library?file_id=libfile_1e21c737521c8191a42dd33047958bf5&account_id=c6ed509c-7a3d-48ed-82be-a7344df8583b).
- [Superpowers đúng commit đã nhập](https://github.com/obra/superpowers/tree/522986dabe61efd8bee711a6ffe30df679cf6195).

