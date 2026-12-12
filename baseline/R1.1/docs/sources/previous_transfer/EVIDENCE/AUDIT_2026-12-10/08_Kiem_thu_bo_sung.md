# Ca kiểm thử và truy vết

**Tất cả ca phần mềm NOT RUN.** Đây là đề xuất thiết kế kiểm thử. Có 93/93 REQ có ít nhất một TC gốc liên kết, 65 ca nền + 26 B0.2 + 9 B0.3 = 100 ca. 12/12 ca UI dự thảo đã đối chiếu. Bảng UI có liên hệ nghiệp vụ với 28 REQ khi tính cả liên kết gián tiếp ghi rõ trong CSV. REQ còn lại giữ test gốc, ca chung hoặc cần ca mới theo bảng dưới. Ba CSV cho phép lọc các mã tới từng dòng nguồn và kết quả mong đợi. Không suy ra phủ đủ từ số lượng mã.

## Các ca gốc cần bổ sung điều kiện

| Ca | Điểm cần làm rõ |
|---|---|
| TC-B02-026 | Phần 200.000đ đã cấn hợp lệ thuộc đích nào. Lập lại Given theo nguồn, giữ expected lịch sử. |
| TC-LC-008/009 | Đơn giá F/S bằng nhau trong fixture chuẩn. Assert tập buổi có phí, snapshot, không lấy buổi ngoài phạm vi. |
| TC-LC-011/012 |  ≤ H chưa bắt quyền lợi thất lạc. So K/R/U bằng nhau với snapshot ổn định, hai thao tác song song và nhiều ID. |
| TC-B02-015/TC-ATT-001/002 | Đúng giây biên, ba máy, vắng tạm và sửa tay, quyền/ca stale, điều kiện trước khóa kỳ tiền. |
| TC-FEE-007/TC-B02-011 | Cùng key chỉ là retry. Thêm hai key cho cùng lần nhận, và hai lần nhận thật bằng tiền nhau. |
| TC-NT-001 | Phủ Telegram ngay cả khi đã thử Zalo thủ công. |
| TC-RBAC-001–003 | Bảng 18×3 là lịch sử, đối chiếu ma trận quyền hiệu lực riêng và tất cả đường ghi/xuất. |
| TC-DX-002 | Preview cũ và commit song song, semantics lô và chặn ghi đè, báo lỗi từng dòng. |
| TC-TR-001 | Ca hiện hành thiên về từ chối khác khối. Thêm chuyển hợp lệ ở cả ba mốc, lệch kỳ và tác dụng ghi lỗi. |
| TC-UI-001 | Tách mô phỏng kích thước khỏi kết quả Windows/iPad Safari/điện thoại/máy in/máy quét thật. |

## Ca mới đề xuất

Mọi T dưới đây là mã đề xuất, không ghi đè TC gốc. Dùng điều kiện và dữ kiện giả trong REVIEW liên kết. Khi ca phụ thuộc OPEN, để BLOCKED ở lần chạy tương lai cho đến khi có expected được duyệt. T04/T05/T39 là kiểm hồ sơ, T41 gồm kiểm số học hồ sơ và phần ứng dụng về sau.

| Mã mới | REVIEW / mức | Tình huống phải thử | Kết quả mong đợi |
|---|---|---|---|
| REV-T01 | REVIEW-001 / P1 | rehearsal checkout giả, kiểm repo/branch/commit/AGENTS/nguồn/ủy quyền; khóa task ghi nếu thiếu. | Repo, commit, nhánh và AGENTS được ghi trong evidence. Không ghi khi task thiếu quyền hoặc nguồn stack thiếu. |
| REV-T02 | REVIEW-002 / P1 | thử thiếu bằng chứng gốc, thiết bị, kiểm độc lập hoặc có P0/P1; trạng thái chưa đạt. | Thiếu cổng, người kiểm độc lập hoặc P0/P1 thì báo BLOCKED/NOT VERIFIED, giữ bằng chứng. |
| REV-T03 | REVIEW-003 / P1 | lấy riêng hướng dẫn và task; không có quyền ghi/staging khi thiếu ủy quyền; kiểm manifest bằng dữ liệu giả. | Chỉ nguồn đã duyệt đi đúng nhánh và staging chỉ bắt đầu khi được cấp riêng. |
| REV-T04 | REVIEW-004 / P2 | đối chiếu ZIP/manifest và banner demo. | Manifest khóa đúng 29 tệp, sáu UI và bốn demo, giữ nhãn PROPOSED. |
| REV-T05 | REVIEW-005 / P2 | đếm ID duy nhất 65+26+9, resolve anchor và đủ 10 OPEN. | 100 TC duy nhất, 65/26/9, đủ 10 OPEN; liên kết vào đúng mục. |
| REV-T06 | REVIEW-006 / P1 | review visual/state trên 3 loại thiết bị, đối chiếu mockup đã duyệt. | So thiết kế từng nguồn được duyệt; record khác biệt, Owner duyệt khi thay đổi. |
| REV-T07 | REVIEW-007 / P1 | từng chuyển trạng thái, trước/đúng/sau D, quay lại trùng tên, thao tác đồng thời và offline cũ. | Chỉ một hồ sơ/ID gốc, ghi đúng trạng thái theo hiệu lực được duyệt, không sinh vắng/nợ sau mốc trái quy tắc. |
| REV-T08 | REVIEW-008 / P1 | thử giao nhau, đầu-cuối kề nhau, sửa chuỗi, hủy/thay thế, hai lượt tranh chỗ cuối và ngoại lệ trái quyền. | Chặn gia hạn/sửa tràn buổi lịch sử và vượt giới hạn; ghi nhận khách bù và rõ lý do hủy. |
| REV-T09 | REVIEW-009 / P1 | 17:45:00/17:45:01, 18:44:59/18:45:00, 9B tương tự, đủ 6 thứ tự gửi, sai giờ, sửa tay và đóng màn hình. | Đúng mốc giờ đã duyệt; một trạng thái cuối mỗi HS/ca, ghi được audit cho lượt phát hiện sau đóng; không chạm kỳ tiền khóa. |
| REV-T10 | REVIEW-010 / P0 | hai ca tranh cùng quyền; học bù vs duyệt hoàn/khóa; lỗi giữa chừng; cùng lúc tranh chỗ cuối. | Một quyền gốc chỉ dùng một lần và không đồng thời tương ứng khoản hoàn; lỗi hủy toàn bộ transaction. |
| REV-T11 | REVIEW-011 / P1 | chuyển hiệu lực hiện tại/buổi sau/kỳ sau, hai nhóm lệch lịch, còn nợ/nhận trước/bù, rollback và hai thiết bị. | Một enrollment hiệu lực, chỉ một nghĩa vụ kỳ hiện tại, nhóm gốc lịch sử và phí/nợ cũ giữ đúng; case trái quy tắc vào đối chiếu. |
| REV-T12 | REVIEW-012 / P1 | cấu hình 500k/8, 600k/12, 650k/12; kiểm schema/API/UI/import/phiếu cùng kết quả. | 312.500 giữ nguyên; 595.833⅓ xử lý đúng miền cấu hình đã duyệt, không tự làm tròn. |
| REV-T13 | REVIEW-013 / P0 | hủy chưa có/sau có buổi thay thế, mẫu số 0, vào cuối kỳ, sửa lượt đầu trước/sau thu và kỳ khóa. | Phí với mẫu số 12 là 500.000; chưa có mẫu số hoặc mẫu số 0 không tự ghi tiền; sửa lượt đầu không đổi gốc đã thu. |
| REV-T14 | REVIEW-014 / P0 | đã thu 0/100k/312.500 và có dư; giữ H, kiểm từng K/R/U, nợ và tổng tiền. | H=188.000 cho fixture duyệt, số nợ/K/R/U theo chính sách từng mức thu; không có R tự động khi chỉ tính H. |
| REV-T15 | REVIEW-015 / P0 | cấn/chi song song, chi một phần, mất phản hồi, retry mới, thực chi chưa rõ; H-K-R=U cho bản ổn định. | K+R không vượt H và một phần chỉ dùng một lần. Khi trạng thái ổn định U=H−K−R. Trace đầy đủ phần chờ/đã trả. |
| REV-T16 | REVIEW-016 / P0 | đúng/sai TM/CK, hai kỳ một khóa, đã dùng dư, lỗi giữa chừng, in lại phiếu gốc và hiệu chỉnh. | Gốc 600.000 và dòng -100.000, thực nhận 500.000, tổng phân bổ không lớn hơn nguồn, kỳ khóa giữ nguyên nếu chưa duyệt ngoại lệ. |
| REV-T17 | REVIEW-017 / P0 | chạy lặp, tiền không rõ đích, chuyển/nghỉ, dư 100k, đích khóa hoặc không mở, tranh mở/không mở, hoàn từng phần. | 400.000 nhận trước vào nợ một lần khi đúng điều kiện; dư khác nguồn. Nhánh Không mở tạo 400.000 chờ hoàn nếu tiền đề phù hợp; còn 250.000 sau chi 150.000. |
| REV-T18 | REVIEW-018 / P0 | hai ID/same cash, same amount hai khoản thật, mất ACK, nhập giấy và online cạnh tranh, quyền bị thu hồi sau nhận. | Một món tiền cho một ghi nhận chính thức/P1 ngay cả hai ID, nhưng hai món tiền khác nhau cùng số tiền vẫn tồn tại. Khoản pending hành xử theo luồng đã duyệt. |
| REV-T19 | REVIEW-019 / P1 | tạm nghỉ/không bảo lưu/quay lại, cùng ngày hiệu lực, hủy và buổi trước/sau, học bù rồi nghỉ. | Chỉ một quyền lợi hoặc giảm trên cùng phần, không tự phát sinh tiền ra. Tham khảo/tạm nghỉ được ghi theo quyết định. |
| REV-T20 | REVIEW-020 / P1 | trước/đúng/sau hạn, hủy buổi 4, vào muộn, kỳ sau chưa mở, vừa thanh toán trước gửi. | Không nhắc đã đủ, còn hạn và quá hạn đúng mốc, lịch hủy không làm nhảy buổi tính phí trái quy tắc. |
| REV-T21 | REVIEW-021 / P0 | thu hồi/đổi mật khẩu đăng nhập, logout rồi đổi tài khoản, hết TTL khi offline, pending hợp lệ vào đối chiếu. | Không đọc cache tài khoản khác, hết TTL được xử lý rõ, server từ chối quyền thu hồi và bảo toàn pending cần đối chiếu. |
| REV-T22 | REVIEW-022 / P0 | quota, offline cold start, đóng app, cập nhật SW, cache bị xóa và reconnect sau commit mất ACK. | Không báo đã lưu khi ghi local lỗi; app mở lại giữ hàng đợi nếu storage tồn tại; fallback và replay phù hợp quy trình được duyệt. |
| REV-T23 | REVIEW-023 / P0 | kiểm 18×3 lịch sử để đối chiếu và ma trận hiệu lực theo tài khoản, bỏ quyền giữa phiên, truy cập tài nguyên ngoài quyền, export và phục hồi. | Mọi hành động trái quyền ở API/UI/file/export bị chặn; phạm vi sửa tiền đúng; không mở khóa/duyệt/chi nếu chưa có quyền. |
| REV-T24 | REVIEW-024 / P0 | kiểm manifest, export/file/log/notification/backup bằng fixture giả; kiểm xóa hết hạn, tiếp cận audit và khôi phục quyền. | Fixture giả được bảo vệ ở log/cache/export/backup; mỗi thao tác quyền và retention có audit theo chính sách được duyệt. |
| REV-T25 | REVIEW-025 / P1 | cùng ID cùng/khác payload, hai enrollment tương lai, rollback điểm danh, lần gửi lại sau commit; assert bản ghi và side effects. | Cùng key cùng payload trả kết quả ổn định, khác payload là xung đột; enrollment không chồng; rollback sạch và không thêm side effect. |
| REV-T26 | REVIEW-026 / P0 | fail migration nửa chừng, code cũ/mới, restore cô lập, mất hạ tầng, replay queue và định danh phiếu, đo RPO/RTO. | Code/quy trình hồi phục hoạt động với bản trước/sau, đối chiếu DB phục hồi và replay; RPO/RTO đo theo ngưỡng được duyệt. |
| REV-T27 | REVIEW-027 / P1 | build reproducible/CI, scheduler chạy khi app idle, health và kiểm chi phí, rehearsal hotfix/rollback giả. | Build lại đúng commit, môi trường/tài nguyên tách và kiểm được dự toán; scheduler thực thi đúng khi app idle trên staging giả. |
| REV-T28 | REVIEW-028 / P1 | trống/0, SĐT 0 đầu, sheet sai, preview stale, retry, file lớn, hàng lỗi và báo cáo ngoài phạm vi. | Preview stale không ghi đè, 0 hợp lệ, trống giữ nguyên, template sai hoặc trái quyền bị chặn; retry không ghi đôi. |
| REV-T29 | REVIEW-029 / P2 | điểm 0/null, nhiều bài/thang, gốc vắng có bù lệch, hàng loạt + sửa cá nhân và PDF không nợ. | Điểm 0 và null riêng, bài/đánh giá đúng phạm vi, bù lệch bài còn thiếu nội dung, phiếu không có nợ. |
| REV-T30 | REVIEW-030 / P1 | 9A/9B, D/D+1, 08:59/09:00, restart trễ, No-open đồng thời, Telegram không lộ nợ và Zalo chưa tự gửi. | Hai tài khoản và đúng nhóm/giờ, mở hoặc không mở thì dừng; retry không trùng, nháp Zalo vẫn thủ công, Telegram theo quyền. |
| REV-T31 | REVIEW-031 / P1 | 70 HS giả, ba lượt liên tục, thứ tự tên Việt, tab, focus, quét lặp, log có giờ và phí riêng. | Feedback từng dòng 1,2 giây, không khóa tác vụ sau, danh sách giữ cuộn/focus, nhật ký và phí đúng nguồn. |
| REV-T32 | REVIEW-032 / P1 | A→B, đổi phương thức/tiền sau check, stale nợ, bấm đôi, pending và quay lại form trên mobile. | Đổi HS/kỳ hoặc số tiền làm mất xác nhận cũ cần xác nhận lại, TM/CK/pending đúng, không thay nợ trước commit. |
| REV-T33 | REVIEW-033 / P2 | 0/2/3/4 người trùng, thẻ và màn hình, QR/barcode, tìm tay, trùng ngoài tab, đổi tên/nhóm. | Ba dấu đúng shape/màu và đồng nhất thẻ/màn; >3 theo quy tắc đã duyệt; người không trùng không dấu. |
| REV-T34 | REVIEW-034 / P2 | ngang/dọc, 360–1440, 200%, bàn phím, riêng iPad Safari, điện thoại, máy quét và máy in. | Tác vụ/xác nhận truy cập được khi zoom/xoay/bàn phím; không tràn ngang, lỗi đọc và thao tác được; ghi số đo thực. |
| REV-T35 | REVIEW-035 / P1 | deep link/back/reload, lỗi, hết quyền, offline, authoritative/pending cho mọi màn hình có quyền ghi. | Từng UIR có trace quyền và trạng thái, xử lý deep-link/back/reload/hết quyền/khóa đúng; lưu chứng cứ. |
| REV-T36 | REVIEW-036 / P1 | kiểm truy vết hai chiều, mutate giả định tính theo buổi ngoài phạm vi, U thiếu, fixture không có thứ tự song song giả. | Kết quả phát hiện fixture dùng sai nguồn ADJUSTED, sai phạm vi buổi và mất U; có evidence UI/API/DB và chuỗi trace. |
| REV-T37 | REVIEW-037 / P1 | đủ TM/CK/hỗn hợp, chưa xác nhận, nhận trước, dư, cấn, chi, điều chỉnh, báo cáo theo kỳ/ca/ngày và in lại. | Báo cáo TM+CK đúng tổng xác nhận, không cộng phân bổ/pending vào dòng tiền; đối soát phiếu gốc/điều chỉnh theo thời gian. |
| REV-T38 | REVIEW-038 / P1 | kiểm nguồn/hash/phạm vi, mẫu cấu trúc giả và quy tắc phiên bản, giữ danh sách chưa thu hồi. | Giấy duyệt/manifest thật có provenance; tệp giả đúng format, tài liệu đã lọc; giữ MISSING SOURCE cho phần chưa thu hồi. |
| REV-T39 | REVIEW-039 / P3 | đối chiếu checksum, mã và expected lại khi phát hành gói tài liệu. | 28 checksum khớp, 29 tệp, mã/expected ở bảng trích giữ nguyên. |
| REV-T40 | REVIEW-040 / P0 | xuất hiện bù sau khóa, sai sau chi, rollback sai và quyền sửa cá nhân không lan sang tiền. | Không xóa lịch sử đã chi/đã khóa; lập đối chiếu và giao dịch điều chỉnh chỉ trong phạm vi đã duyệt. |
| REV-T41 | REVIEW-041 / P3 | tính chính xác lại tất cả fixture và kiểm rounding tổng so từng buổi khi app có. | Tất cả ví dụ chuẩn đúng từng đồng và thực tế bảng/UI phù hợp công thức; không làm tròn đơn giá riêng. |
| REV-T42 | REVIEW-042 / P1 | 2 kỳ, kỳ thứ 3/khác nhóm bị chặn, phân bổ thiếu/dư, tiền mặt/CK và xác nhận nộp dư. | 1.100.000 thực nhận, 1.000.000 phân bổ và 100.000 dư đúng; chỉ một P1. Kỳ thứ 3/sai nhóm bị chặn theo nguồn. |
| REV-T43 | REVIEW-043 / P1 | hai offline tranh suất cuối, ngoại lệ quyền, số liệu chính thức vs thực tế, runbook khi offline toàn bộ. | Sĩ số thực tế ở cửa không vượt trần đã xác minh; thiết bị chưa biết có trạng thái tạm/đối chiếu, auditable. |

## Bằng chứng thực thi cần ghi

Mỗi ca lưu REQ/DEC/TC, build SHA, môi trường, người/phiên, fixture giả, Given/When/Then, actual, PASS/FAIL/NOT RUN/BLOCKED, trace UI/API/DB cần thiết, ảnh đã lọc và BUG ID. Đồng thời ghi thứ tự commit và kết quả cuối. Tài chính ghi tiền trước/sau từng sổ, phiếu và delta. Hồi quy tập trung thay đổi khóa, vai trò, giờ ca, giá, queue version, import và restore. Gate build/data/release không dựa vào một tỷ lệ PASS tổng.
