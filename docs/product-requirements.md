LIGHTHOUSE — TÀI LIỆU YÊU CẦU SẢN PHẨM
- Phiên bản tài liệu: 0.1.0 (bổ sung concept Heart Tree)
- Ngày khởi tạo: 05/12/2026
- Cập nhật: 13/12/2026
- Trạng thái: Đề xuất thống nhất để bắt đầu thiết kế MVP
- Nền tảng: Website responsive, ưu tiên điện thoại
1. Giới thiệu
Lighthouse kết nối những người xa lạ thông qua thư ẩn danh. Người dùng viết câu chuyện, đặt vào chai và thả xuống đại dương ảo. Chiếc chai ghé qua những hòn đảo khác rồi trở về, mang theo những tương tác và hồi âm nếu có. Người dùng tự tay nuôi dưỡng Heart Tree — cây cảm xúc lưu giữ những câu chuyện và kết nối của mình.
2. Tầm nhìn
Một không gian trực tuyến bình yên để kể chuyện, lắng nghe người khác và nhìn lại hành trình cảm xúc của bản thân, không chịu áp lực về danh tính, lượt thích hay duy trì mối quan hệ.
3. Vấn đề cần giải quyết
Các giả thuyết: người dùng có điều muốn kể nhưng chưa biết kể cùng ai; muốn được lắng nghe mà không nhất thiết nhận lời khuyên; có thể thích kết nối thoáng qua; cần lý do quay lại sau khi gửi thư; mong lưu giữ dấu ấn cảm xúc. Rủi ro là mất cân bằng người gửi/người đọc, nội dung gây tổn thương và cộng đồng ban đầu ít người. Tham khảo user-research.md và competitor-research.md.
4. Đối tượng người dùng
Dự kiến là sinh viên, người trẻ trưởng thành, người thích viết và đọc những câu chuyện đời thường, yêu thích trải nghiệm cozy. Thử nghiệm giới hạn với người trưởng thành trước khi mở rộng.
5. Giá trị cốt lõi
Kết nối con người là trọng tâm. Ba giá trị bổ trợ: bộc lộ cảm xúc, nuôi dưỡng kỷ niệm và cảm giác sở hữu một không gian bình yên. Hành trình chai tạo sự mong chờ ngắn hạn; cây cảm xúc hướng tới gắn bó dài hạn. Đây là giả thuyết thiết kế, chưa được chứng minh bằng dữ liệu sử dụng.
6. Vòng lặp trải nghiệm
- Người gửi: viết thư, tùy chọn ghi nhận cảm xúc, thả chai sau kiểm duyệt, nhận giọt cảm xúc, tưới cây, theo dõi hành trình, đón chai về, ghi nhận cảm xúc nếu muốn, nhận giọt và nuôi cây, đọc lại ký ức.
- Người đọc: nhặt chai, đọc thư đã duyệt, tùy chọn thả tim hoặc hồi âm, cho chai tiếp tục hành trình; nhận giọt đồng cảm theo quy tắc nghiệp vụ và tự tay nuôi nhánh kết nối.
- Không bắt buộc hồi âm hoặc gửi thư để được đọc thư. Không đảm bảo có hồi âm; thư vẫn trở về theo quy tắc.
7. Các nhóm tính năng
7.1. Tài khoản
Đăng ký, đăng nhập, đăng xuất, quản lý dữ liệu cá nhân, phân quyền người dùng và quản trị; danh tính không công khai giữa người dùng.
7.2. Ocean Mail — Thư đại dương
Viết thư tự do, câu hỏi gợi mở tùy chọn; nhặt chai trên bờ biển; thả tim, hồi âm tự nguyện, theo dõi hành trình và đón chai trở về. Cho phép bỏ qua, ẩn, báo cáo, thu hồi thư. Không có chat trực tiếp.
7.3. Heart Tree — Cây cảm xúc
- Mỗi người sở hữu một cây tại một thời điểm; nhận hạt giống bí ẩn từ linh vật.
- Tán chính lưu thư của bản thân; tối đa 4 nhánh phụ mọc từ thân, lưu kết nối với người khác, không chia đôi tán.
- Giọt cảm xúc từ gửi thư và chai trở về; giọt đồng cảm từ lắng nghe, sẻ chia. Người dùng tự tay tưới.
- Cây phản hồi khi tưới và phát triển theo thời gian, kể cả offline. Không héo, chết hoặc mất tiến độ vì vắng mặt.
- Có thể ghi nhận một cảm xúc chính và một cảm xúc phụ khi gửi và khi chai về; đều tự nguyện. Cảm xúc chính ảnh hưởng màu cánh hoa, cảm xúc phụ ảnh hưởng màu nhụy; không xếp hạng cảm xúc.
- Mỗi lá thư gắn với một bông hoa: nụ, nở, chuyển thành ánh sáng và ký ức là định hướng đầy đủ. Cây trưởng thành vẫn lưu ký ức; các thông số và vòng đời dài hạn chưa chốt.
- Nhấn tán chính để đọc thư mình viết, thời gian, cảm xúc, hồi âm còn được phép lưu và hành trình. Nhấn nhánh phụ để xem thời điểm kết nối và hồi âm mình viết; không tự động lưu vĩnh viễn tâm sự người khác.
- Xem heart-tree-concept.md cho concept đầy đủ, mvp-scope.md cho phạm vi thực hiện đầu tiên.
7.4. Personal Island — Hòn đảo cá nhân
Hòn đảo chibi có hải đăng, bờ biển, cây cảm xúc và linh vật hải cẩu trắng ôm sao vàng. Bố cục cố định trong MVP; đề xuất hoãn hệ thống vật phẩm trang trí độc lập. Ngày/đêm và chuyển động nhẹ là định hướng hình ảnh.
7.5. An toàn, quản trị và phản hồi
Duyệt thư và hồi âm trước phân phối; báo cáo, ẩn, thu hồi, chống spam; quy định cộng đồng, quyền riêng tư, xóa dữ liệu, phân quyền và hỗ trợ phản hồi sản phẩm. Không công khai danh tính hay vị trí thật. Có quy trình xử lý nội dung nguy hiểm và hướng người dùng tìm hỗ trợ phù hợp; không cung cấp tư vấn hoặc điều trị tâm lý chuyên nghiệp.
8. Nguyên tắc trải nghiệm
- Không bảng xếp hạng, theo dõi, hình phạt bỏ ngày hoặc nghĩa vụ chăm sóc hàng ngày.
- Không đánh giá giá trị cảm xúc qua lượt tim/hồi âm; cây vẫn có thể lớn dù không có hồi âm.
- Nội dung buồn không mặc nhiên là nội dung vi phạm; ngăn chặn xúc phạm, quấy rối và lời khuyên nguy hiểm.
- Không giả mạo thư hay tương tác thật; ký ức riêng tư mặc định, cho phép xóa.
- Không bắt người dùng ở lại ứng dụng khi không có việc muốn làm.
9. Định hướng hình ảnh và màn hình
Chibi Cozy Storybook, góc nhìn isometric nhẹ, đồ họa 2D, màu dịu, ngày và đêm, chuyển động thư giãn, hỗ trợ giảm chuyển động. Ba khu vực: Đảo của tôi, Bờ biển, Thư của tôi. Hình ảnh chính thức và hiệu năng cần được kiểm chứng khi triển khai.
10. Mục tiêu ban đầu
30 đăng ký thử nghiệm, 20 thư thật, 10 feedback, 2 lần cải tiến. Theo dõi lượt đọc, tỷ lệ quay lại, tưới cây và xem ký ức. Không coi số lượt thích là thước đo giá trị con người. Các mục tiêu này chưa đạt và có thể điều chỉnh sau thử nghiệm.
11. Ngoài phạm vi MVP
Chat trực tiếp, kết bạn, theo dõi, bảng xếp hạng, tiền ảo, cửa hàng, chăm sóc pet, trang trí đảo tự do, bản đồ đại dương phức tạp, 3D, mobile native, dịch vụ tư vấn tâm lý và hệ thống học tập đồng hành.
12. Vấn đề cần xác thực và quyết định
Động lực gửi/đọc, giữ chân, trải nghiệm khi không có hồi âm, hiệu quả Heart Tree, lựa chọn không nhận lời khuyên, số giống cây, thời gian sinh trưởng, điều kiện nhận giọt, vòng đời hoa/cây. Quy tắc chi tiết thực hiện ở LH-003; không tự coi đề xuất là quyết định cuối cùng.
13. Lịch sử thay đổi
- 05/12/2026: PRD ban đầu, thư ẩn danh và đảo kỷ niệm.
- 13/12/2026: Bổ sung Heart Tree, phản hồi khảo sát và đề xuất thay thế hệ thống đặt dấu ấn riêng bằng cơ chế nuôi cây trong MVP. Vẫn là phiên bản sản phẩm đầu tiên, không chuyển sang Version 2.