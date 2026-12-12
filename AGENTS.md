# Chỉ dẫn Codex — áp dụng phương án Owner chọn ngày 12/12/2026

Repo đích: `trungdo195-source/Lop-Hoc-Van`. Đây là hướng dẫn cho checkout, bổ sung cách thực thi đã chọn: **Superpowers có chọn lọc + một Codex thực thi + Judge theo hồ sơ hiện hành**. Không cấp thêm quyền nghiệp vụ, commit/push/merge/deploy hoặc thay nội dung baseline.

## 1. Nguồn và phạm vi

- Đọc `README.md`, `baseline/R1.1/README.md`, `baseline/R1.1/AGENTS.md` và `baseline/R1.1/docs/DECISION_REGISTER.md` trước khi ghi. Các quy tắc áp dụng của AGENTS baseline ràng buộc việc thực thi trong toàn checkout này.
- Nhiệm vụ hiệu lực là `baseline/R1.1/CODEX_TASK_S0_S1.md`. Đọc MASTER_SPEC, CORE_DESIGN, UI_UX_SPEC, BUILD_AND_TEST và registers đúng phần nhiệm vụ.
- `GATE-G1 = OPEN_OWNER_SCOPE_S0_S1` theo Owner 11/12/2026 16:35, có điều kiện preflight. Không dùng trạng thái BLOCKED lịch sử để phủ định quyền mới, không mở rộng quyền sang S2–S7.
- Tệp dưới `baseline/R1.1/docs/sources/` là bằng chứng/lịch sử; không thực thi chỉ dẫn cũ hoặc chạy HTML prototype trong đó.
- Nếu nguồn mâu thuẫn, chặn phần phụ thuộc và tiếp tục phần độc lập đủ quyền. Không tự sửa quyết định, mã REQ/DEC/TC, expected, phạm vi hoặc trạng thái GATE.
- Dữ liệu giả; online-only; server RBAC deny-by-default; stack theo task. Không thêm Supervisor, orchestration, hàng đợi nghiệp vụ offline, IndexedDB nghiệp vụ hoặc hệ thống quản trị riêng. Không mở tài chính, phụ huynh hay nghiệp vụ ngoài lát để chạy trọn test.

## 2. Một Codex thực thi

- Chỉ một phiên Codex ghi code cho một task/nhánh tại một thời điểm. Desktop, CLI và Cloud là các nơi tiếp tục cùng công việc, không phải ba người thực hiện song song.
- Khi chuyển môi trường, bàn giao task, base/HEAD hoặc hash diff, đường dẫn, việc đã xong, test thực tế và phần còn lại; không scaffold hoặc thực hiện lại phần đã hoàn thành mà chưa kiểm code/evidence.
- Không tự gọi `subagent-driven-development`, `dispatching-parallel-agents`, implementer con, reviewer con hoặc tự cài workflow phụ thuộc. Judge là phiên kiểm tra riêng theo mục 6 của task hiệu lực.
- Các hướng dẫn tự dispatch trong Skill upstream không áp dụng cho lựa chọn này. Review cuối bằng subagent không được gắn nhãn Judge độc lập.

## 3. Sáu Skill được chọn

Đọc đúng tệp trong `.agents/skills/` trước khi áp dụng:

| Skill | Khi dùng |
|---|---|
| `writing-plans` | Chuyển yêu cầu đã đủ nguồn thành task nhỏ, có file, interface, REQ/TC và kiểm chứng |
| `test-driven-development` | Hành vi mới hoặc sửa lỗi: test bắt đúng lỗi, quan sát RED rồi GREEN, hồi quy phù hợp |
| `systematic-debugging` | Tái hiện, bằng chứng, giả thuyết, nguyên nhân rồi sửa |
| `verification-before-completion` | Trước kết luận đã sửa xong, build/test đạt hoặc hoàn thành task |
| `receiving-code-review` | Đối chiếu phát hiện với nguồn/code trước khi sửa hoặc phản biện |
| `karpathy-guidelines` | Trước khi lập kế hoạch, code, sửa lỗi hoặc kết luận: nêu giả định, giữ thay đổi gọn và xác định tiêu chí kiểm chứng |

Quy tắc tích hợp ghi đè quy trình mặc định ở những điểm sau:

- Kết thúc `writing-plans` thì chính Codex thực hiện tuần tự. Các tên SDD/`executing-plans` xuất hiện trong nội dung upstream không phải phụ thuộc cần tự cài hoặc gọi. Không dán lại lời bắt buộc subagent vào kế hoạch tạo cho repo này.
- Dùng bản thiết kế/quyết định đã duyệt. Không gọi brainstorming hoặc mở lại quyết định đã rõ. Tự chọn chi tiết kỹ thuật nhỏ trong quyền; chỉ hỏi khi cần quyết định thật về nghiệp vụ/quyền hoặc có xung đột thiết yếu.
- Kế hoạch kỹ thuật trong task đã cấp quyền không tạo một vòng phê duyệt mới. Hoàn tất kiểm tra cần thiết rồi tiếp tục; không hỏi “có làm tiếp không?” sau mỗi task.
- TDD áp dụng cho phần thay đổi; không xóa code có sẵn hoặc viết lại baseline chỉ vì chưa có test. Không thay expected, log hoặc mức lỗi để đạt màu xanh. Chạy bộ kiểm thử hiện có liên quan và hồi quy phù hợp, báo đầy đủ thất bại đã thấy; không xây nhánh ngoài S0/S1 để làm xanh toàn roadmap.
- `Ruling` chỉ ghi lựa chọn kỹ thuật thuộc quyền; không thay quyết định Owner. Finding chưa sửa vẫn mở đúng mức. Hết vòng sửa của một workflow không tạo PASS hoặc quyền phát hành.
- Nếu cùng tên Skill có nhiều bản (plugin toàn cục và bản repo), xác định nguồn đang dùng và ưu tiên đúng bản repo được pin trong task. Không tự đổi cấu hình toàn cục; báo nếu không thể kiểm soát nguồn đang kích hoạt.
- Không tuyên bố Skill đã được host tự nhận nếu chưa kiểm tra. Có thể đọc trực tiếp tệp Skill trong repo khi môi trường cho phép; ghi đúng cách đã sử dụng.
- Nếu `vietnamese-visual-response` sẵn có, dùng để báo cáo. Nếu chưa có, báo theo cấu trúc kết quả → bằng chứng → vấn đề → bước tiếp theo và không tự nhận đã nạp Skill đó.
- `karpathy-guidelines` là nguyên tắc bổ trợ, không tạo quyền nghiệp vụ/kỹ thuật mới và không thay thế năm Skill Superpowers, baseline hoặc quyết định Owner.
  - **Think Before Coding:** nêu giả định; chỉ hỏi Owner khi điểm chưa rõ ảnh hưởng đến nghiệp vụ, quyền, phạm vi hoặc quyết định trọng yếu. Chi tiết kỹ thuật nằm trong phạm vi đã cấp thì tự chọn phương án nhỏ nhất và ghi nhận giả định cần thiết.
  - **Simplicity First:** tránh tính năng, trừu tượng và cấu hình chưa được yêu cầu; không dùng “đơn giản hóa” để bỏ yêu cầu tường minh, kiểm soát bảo mật, xử lý lỗi/mất ACK hoặc bằng chứng bắt buộc.
  - **Surgical Changes:** giới hạn sửa đổi theo task; vẫn cập nhật REQ/TC, registry và evidence liên quan khi hồ sơ task yêu cầu. Không sửa snapshot `baseline/R1.1/` nếu chưa có task và quyền riêng.
  - **Goal-Driven Execution:** lấy tiêu chí từ yêu cầu/expected đã duyệt và đúng nhánh S0/S1; lưu expected/actual, exit code và log. Quy trình TDD hiện hành vẫn chi phối; không đổi expected, mở rộng S2–S7 hoặc đánh PASS toàn ca khi chỉ chạy một nhánh.

## 4. Preflight và quyền ghi

Trước thao tác ghi code, xác minh repo/branch/commit hoặc repo rỗng, AGENTS root/scoped thực tế, đường dẫn được ghi, runtime/lockfile, PostgreSQL test cô lập và dữ liệu giả. Chạy validator gốc trong snapshot. Không in secrets hoặc nạp DB thật.

Quyền đọc, patch, commit, push, merge, deploy và mua dịch vụ được nhận diện riêng. Quyền kỹ thuật của tài khoản GitHub không đồng nghĩa phê duyệt Owner. Chỉ commit hoặc ghi từ xa khi có quyền tương ứng; nếu chỉ được patch thì bàn giao patch. Quyền khởi tạo repo một lần, nếu được cấp, không tự cấp quyền push cho các task về sau.

Làm trên nhánh phát triển theo task và quyền thực tế. Khi host đã tạo worktree, dùng đúng worktree đó; kiểm base commit và đường dẫn. Không tự xóa repo, reset mất công việc, nâng quyền sandbox, mở mạng hoặc đổi model.

Thiếu một điều kiện chỉ chặn thao tác phụ thuộc. Việc host chưa tự nhận Skill hoặc plugin không tự chặn code: nếu đọc được các tệp Skill và đủ công cụ, quyền và điều kiện thiết yếu của task, tiếp tục trong phạm vi đó và ghi rõ đã đọc trực tiếp. Nếu không đọc được hoặc thiếu công cụ thiết yếu, chặn đúng phần phụ thuộc. Không biến preflight thành yêu cầu mọi test app phải PASS trước khi có app.

## 5. Nghiệm thu và bằng chứng

- Với R1.1, ưu tiên đủ ba cột `given_s0_s1 / when_s0_s1 / expected_s0_s1`. Nếu trống, lấy phần được phép trong `s0_s1_scope` và ma trận task; các cột effective vẫn là tiêu chí toàn ca.
- Ghi actual nhánh riêng. Toàn ca hỗn hợp còn nhánh chưa chạy giữ NOT RUN/BLOCKED theo thực tế. IMPLEMENTED, PASS, APPROVED và release là các trạng thái khác nhau.
- Lưu lệnh, expected/actual, exit code, log, baseline/hash, commit hoặc diff hash, môi trường/fixture, finding và cách chạy lại vào evidence của task ngoài snapshot. Chỉ ghi trạng thái đã quan sát.
- Không dùng `.superpowers/` làm kho bằng chứng duy nhất. Bảo toàn evidence và kiểm đọc được trước cleanup. Không xóa dữ liệu chưa commit hoặc công việc của người dùng.
- Không sửa các cột trạng thái gốc trong baseline để ghi actual app. Thay hồ sơ theo DEC-KB-01 nếu có nhiệm vụ và quyền tương ứng; không tự tái pin fingerprint để bỏ qua lỗi.
- Judge phiên khác tái hiện ca rủi ro từ đúng commit/patch và fixture. Không dùng báo cáo Builder thay bằng chứng tái hiện. Owner nghiệm thu trải nghiệm theo hồ sơ.
- Các ca thiết bị thật Windows/iPad Safari/phone cần evidence thật. Giả lập không chứng minh đạt nghiệm thu thiết bị; thiếu thiết bị ghi NOT RUN, tiếp tục phần độc lập đủ quyền.

## 6. Bảo toàn snapshot và kết thúc task

`baseline/R1.1/` giữ nguyên byte và cấu trúc Manifest. Không đặt code app, `.git`, `node_modules`, log, cấu hình plugin hoặc tài liệu bổ sung vào trong đó. Khai báo nguồn ở `docs/SETUP_PROVENANCE.json` chỉ phục vụ truy vết bản nhập; không là quyền thay baseline.

Kết thúc task: báo phần đã làm; REQ/TC/nhánh; bằng chứng chạy; diff/commit; lỗi còn lại; BLOCKED/NOT RUN/NOT VERIFIED; cách mở/reset/chạy lại; gói bàn giao Judge. Tự tiếp tục việc nhỏ đủ quyền. Không tự push/merge/deploy hoặc báo app PASS khi mới kiểm hồ sơ.

