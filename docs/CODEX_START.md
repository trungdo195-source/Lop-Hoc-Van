# Khởi động Codex trên Desktop, CLI và Cloud

Áp dụng lựa chọn Owner 12/12/2026 cho `https://github.com/trungdo195-source/Lop-Hoc-Van`.

## 1. Cùng một nguồn, một phiên ghi code

Repo chứa sáu Skill dưới `.agents/skills/`: năm Skill Superpowers được chọn và `karpathy-guidelines` bổ sung; nguồn và hash được ghim trong `SETUP_PROVENANCE.json`. Chỉ một Codex ghi code cho task tại một thời điểm. Judge chạy phiên riêng sau khi nhận gói bằng chứng. Chuyển môi trường phải bàn giao trạng thái và kiểm lại checkout; không tự đồng bộ bằng push khi chưa có quyền.

Không cần cài trọn plugin Superpowers để dùng năm Skill Superpowers đã đóng gói trong repo. `karpathy-guidelines` cũng được nhập repo-local; không chạy các lệnh cài Claude Code plugin trong README upstream khi làm việc ở Codex. Nếu đã cài plugin, kiểm nguồn Skill trùng tên; không mặc định host hợp nhất hai bản hoặc tự chọn đúng phiên bản. Không tự chỉnh cấu hình tài khoản/máy để tắt plugin.

## 2. Desktop

1. Mở checkout thật của repo hoặc bản chuẩn bị local có các tệp trong bộ khởi tạo. Repo từ xa chưa có commit không tự chặn công việc local/patch nếu môi trường và quyền cho phép; chỉ ghi lên GitHub sau khi có quyền tương ứng. Cloud lấy nguồn từ GitHub cần bước khởi tạo từ xa hoàn tất trước.
2. Chọn nhánh phát triển/task hiện hành và kiểm base commit. Dùng worktree native khi môi trường có hỗ trợ và phù hợp quyền.
3. Yêu cầu Codex đọc root AGENTS, chỉ rõ sáu đường dẫn Skill đã nhận/đọc và kiểm runtime/DB giả trước code.
4. Có thể dùng danh mục Plugins để quản lý plugin riêng trên host; việc đó không tự xác nhận cấu hình CLI hoặc Cloud.

## 3. CLI

Mở Terminal trong checkout của repo, kiểm môi trường bằng các lệnh chỉ đọc:

```bash
git status --short --branch
git log -1 --oneline
codex --version
codex plugin list --json
```

Repo chưa có commit sẽ làm `git log` báo chưa có lịch sử; ghi đúng trạng thái đó. Lệnh plugin phụ thuộc phiên bản CLI; nếu chưa hỗ trợ thì kiểm bằng giao diện host, không tự suy plugin đã cài.

Chạy `codex` tại repo. Trong phiên có thể mở `/skills` để kiểm Skill. Nếu chọn cài plugin đầy đủ, `/plugins` là lệnh trong phiên Codex, không phải lệnh shell; nhưng task này dùng bộ Skill chọn lọc đã nằm trong repo.

Khi bắt đầu, xác nhận các Skill được đọc từ `.agents/skills/` trong checkout hiện tại. Không mặc định cấu hình từ một máy khác đã chuyển sang.

## 4. Cloud

1. Kết nối đúng repo riêng tư và chọn nhánh/commit được giao sau khi repo đã được khởi tạo.
2. Xác minh Cloud lấy được tệp baseline và sáu Skill. Nếu không tự nhận Skill, chỉ đọc trực tiếp đường dẫn khi công cụ cho phép, rồi báo cách đã dùng.
3. Kiểm Git, shell, Node/runtime, test runner, PostgreSQL giả cô lập và quyền ghi/commit/push thực tế. Việc đăng nhập Business hoặc chọn repo không tự chứng minh các điều kiện này.
4. Thiếu điều kiện thiết yếu thì chặn phần phụ thuộc và ghi cách tiếp tục. Không giả có URL chạy, DB hoạt động hoặc nghiệm thu thiết bị.

## 5. Lời giao việc cho Builder

Sao chép đoạn sau vào phiên Codex mở tại repo:

```text
Thực hiện Build Lớp Học theo AGENTS.md tại checkout này và
baseline/R1.1/CODEX_TASK_S0_S1.md.

Phương án đã chọn: Superpowers có chọn lọc, một Codex thực thi,
Judge theo hồ sơ hiện hành. Đọc sáu Skill từ .agents/skills theo nhu cầu; áp dụng `karpathy-guidelines` theo các giới hạn tích hợp trong root AGENTS.
Giữ nguyên baseline, quyền Owner và expected. Không tự cài workflow khác,
không SDD hoặc nhiều implementer; không tự sinh reviewer thay Judge.

Trước ghi, làm preflight thật: repo/nhánh/commit, AGENTS scoped,
quyền patch/commit/push/merge/deploy riêng, runtime và PostgreSQL giả,
validator và hash nguồn. Ghi rõ trạng thái chưa xác minh.

Kiểm code hiện có trước khi chọn task tiếp theo. Nếu chưa có app,
bắt đầu nền S0 và một nhánh kiểm quyền server với fixture theo TC-RBAC-002;
đây là lát thử kỹ thuật, không đổi expected hoặc đánh PASS toàn TC.
Sau khi nền đủ, tiếp tục các phần S0/S1 đã được cấp, gồm xử lý mất ACK
và chống trùng theo REQ-B02-002/TC-B02-002 và các ca online liên quan.

Lập kế hoạch vừa đủ, gắn REQ/TC/nhánh và đầu ra kiểm được; chính bạn
thực hiện tuần tự. Không mở lại quyết định đã duyệt hoặc dừng hỏi tiếp
từng task. Chỉ chặn thao tác thiếu nguồn/quyền/môi trường thiết yếu.

Thực hiện test có ý nghĩa, đọc expected/actual, lưu lệnh/exit code/log,
diff hoặc commit hash ngoài snapshot. Finding chưa sửa giữ đúng trạng thái.
NOT RUN/NOT VERIFIED không phải PASS; không mở S2–S7 để chạy trọn test.

Kết thúc bằng code/patch thực tế trong quyền, hướng chạy và reset fixture,
bằng chứng, lỗi còn lại và gói bàn giao Judge phiên riêng.
Không tự push/merge/deploy, không dữ liệu thật hoặc chi phí mới.
```

## 6. Bàn giao Judge

Judge nhận repo/branch/commit hoặc patch và hash, định danh baseline, task/REQ/TC/nhánh, môi trường và fixture, lệnh tái chạy, log Builder, danh sách finding còn mở. Judge đọc nguồn và tái hiện độc lập ca rủi ro theo task §6; ghi expected/actual, exit code và evidence của lượt kiểm riêng. Review diff hoặc đọc log Builder chỉ là đầu vào. Không tuyên bố toàn dự án đạt từ một lát.

## 7. Giới hạn của bộ khởi tạo

- Đây là cấu hình và tài liệu thực thi; chưa có code app mới hoặc kiểm thử ứng dụng.
- Các file Skill được giữ nguyên từ upstream. Root AGENTS giới hạn các hướng dẫn tự điều phối, mở rộng phạm vi hoặc dọn bằng chứng.
- Không cấu hình model, tài khoản, chi phí, sandbox, quyền mạng hoặc thông tin đăng nhập trong bộ này.
- Nếu chuẩn bị lần ghi đầu vào repo rỗng, phải có quyền Owner cụ thể cho lần ghi đó. Quyền ấy không tự áp dụng cho push/merge/deploy ứng dụng về sau.

## Nguồn hướng dẫn host

- [Skills và đường dẫn repo](https://learn.chatgpt.com/docs/build-skills).
- [AGENTS theo phạm vi thư mục](https://learn.chatgpt.com/docs/agent-configuration/agents-md).
- [Quản lý plugin](https://learn.chatgpt.com/docs/plugins).
- [Lệnh Codex](https://learn.chatgpt.com/docs/developer-commands).

