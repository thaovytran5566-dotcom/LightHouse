LIGHTHOUSE — PHẠM VI MVP
- Phiên bản tài liệu: 0.1.0
- Trạng thái: Đề xuất chốt phạm vi thử nghiệm (cập nhật Heart Tree ngày 13/12/2026)
- Nền tảng: Website responsive, ưu tiên điện thoại
- Tài liệu liên quan: product-requirements.md, heart-tree-concept.md
1. Mục tiêu
Kiểm chứng liệu người dùng có muốn chia sẻ câu chuyện với người xa lạ, quay lại theo dõi hành trình chiếc chai và nuôi dưỡng Heart Tree và lưu giữ hành trình cảm xúc hay không.
2. Vòng lặp cốt lõi
Người gửi: Viết thư → Ghi nhận cảm xúc tùy chọn → Thả chai sau kiểm duyệt → Nhận giọt cảm xúc → Tưới cây → Theo dõi hành trình → Chai trở về → Ghi nhận cảm xúc tùy chọn, nhận giọt → Tưới cây → Xem lại ký ức.

Người đọc: Nhặt chai → Đọc → Tùy chọn thả tim hoặc hồi âm → Cho chai tiếp tục hành trình → Nhận giọt đồng cảm theo quy tắc → Tưới nhánh phụ → Xem lại kết nối.
3. Phân loại tính năng MoSCoW
M — Must Have (Bắt buộc)
Mã	Tính năng	Phạm vi tối thiểu
M01	Tài khoản	Đăng ký, đăng nhập, đăng xuất an toàn; không công khai danh tính.
M02	Gửi thư	Viết văn bản và thả chai; giới hạn gửi mỗi ngày.
M03	Nhặt chai	Chọn chai ngẫu nhiên trên bờ biển; đọc thư đã duyệt; không nhận thư của chính mình hoặc đọc lặp cùng một chai.
M04	Thả tim	Tối đa một lượt tim cho mỗi người đọc trên một lá thư.
M05	Hồi âm	Một lời hồi âm tự nguyện cho mỗi lượt đọc; không mở chat trực tiếp; hồi âm được duyệt.
M06	Hành trình	Hiển thị trạng thái và số đảo đã ghé thực tế; cho chai tiếp tục hành trình.
M07	Chai trở về	Kết thúc theo quy tắc thời gian hoặc số lượt ghé; đọc lại hồi âm đã duyệt, kể cả khi không có hồi âm.
M08	An toàn và riêng tư	Duyệt thư và hồi âm trước khi phân phối; báo cáo, ẩn, thu hồi thư, hạn chế spam; phân quyền truy cập; cho phép xóa dữ liệu cá nhân.
M09	Đảo chibi	Một hòn đảo 2D với hải đăng và bờ biển, bố cục cố định.
M10	Heart Tree và hạt giống	Một cây tại một thời điểm, gieo hạt bí ẩn, các giai đoạn sinh trưởng hữu hạn; tán chính và nhánh phụ mọc từ thân (tối đa 4). MVP có thể dùng một giống nền để giới hạn asset.
M11	Giọt nước và tưới cây	Hai loại giọt; nhận giọt cảm xúc khi gửi và khi chai về, giọt đồng cảm từ lắng nghe/sẻ chia; tự tay tưới, phản hồi trực quan đơn giản, tăng trưởng theo thời gian kể cả offline.
M12	Cảm xúc và ký ức	Ghi nhận tùy chọn một cảm xúc chính và một phụ trước/sau hành trình; mỗi thư một nụ/hoa mang màu cảm xúc. Nhấn tán chính để xem thư, thời gian, cảm xúc và hồi âm được phép lưu; nhấn nhánh phụ để xem kết nối và hồi âm mình viết.
M13	Linh vật	Hải cẩu trắng ôm sao vàng, ảnh tĩnh.
M14	Feedback	Gửi phản hồi về sản phẩm; ghi nhận số liệu sử dụng tối thiểu, không đưa nội dung thư vào analytics.


S — Should Have (Nên có)
- Câu hỏi gợi mở mỗi ngày, có thể bỏ qua.
- Nhiều giống cây bí ẩn ngẫu nhiên; chi tiết nụ/hoa/lá đa dạng hơn.
- Hoa chuyển hóa thành ánh sáng, thay đổi theo mùa, animation tưới cây mượt hơn (phản hồi cơ bản vẫn thuộc M11).
- Giao diện ban ngày và ban đêm theo giờ địa phương.
- Chuyển động môi trường nhẹ bằng CSS (sóng, ánh sáng hải đăng); tôn trọng tùy chọn giảm chuyển động của thiết bị.
C — Could Have (Có thì tốt)
- Thông báo trong website khi chai trở về hoặc có hồi âm.
- Chuyển động đơn giản của linh vật.
- Hiệu ứng ánh sáng nâng cao và chuyển động cây phức tạp.
W — Won't Have (Chưa làm trong MVP)
- Chat trực tiếp, kết bạn, theo dõi, bảng xếp hạng.
- Tiền ảo, cửa hàng, nhiệm vụ và hệ thống chăm sóc thú cưng.
- Kéo thả tự do, bản đồ đại dương tương tác phức tạp, đồ họa 3D.
- Ứng dụng mobile native.
- Hệ thống thu thập và tự đặt vật phẩm trang trí đảo riêng biệt (đề xuất hoãn).
- Dịch vụ tư vấn tâm lý, host hỗ trợ tâm lý, tìm bạn học tập.
4. Quy tắc thử nghiệm đề xuất
- Tối đa 1 thư gửi và 3 chai mới được nhặt mỗi ngày, theo múi giờ Việt Nam trong nhóm thử nghiệm ban đầu.
- Một chai được đọc lần lượt bởi tối đa 5 người khác nhau; trở về sau 7 ngày kể từ khi được thả sau kiểm duyệt hoặc khi hoàn tất lượt ghé thứ 5, tùy điều kiện nào đến trước.
- Không bắt buộc gửi thư để được đọc thư; không bắt buộc thả tim hay hồi âm.
- Mỗi lượt đọc có thể kết thúc mà không tương tác; chai được trả về hàng chờ sau khi kết thúc hoặc hết thời hạn giữ. Không để chai mắc kẹt khi người đọc rời trang.
- Không có chai phù hợp thì hiển thị trạng thái bờ biển trống, không giả mạo thư hay tương tác người thật.
- Người gửi có thể thu hồi thư sớm; dừng phân phối và xử lý nội dung liên quan theo chính sách riêng tư. Không coi việc thu hồi là một chuyến hoàn thành để nhận thưởng.
- Cây không héo, chết hay mất tiến độ khi nghỉ sử dụng; mọi cảm xúc đều có giá trị như nhau. Không cần hồi âm để nhận giọt khi chai hoàn tất.
- Giọt nước không phải tiền tệ. Không cấp trùng giọt cho cùng sự kiện; không tưới vượt số giọt sở hữu.
- Thời gian sinh trưởng, ngưỡng giọt, điều kiện chính xác nhận giọt đồng cảm, số giống cây và vòng đời dài hạn xác định tại LH-003; chưa tự đặt số liệu.
- Ký ức riêng tư; không tự động lưu vĩnh viễn tâm sự người khác. Xóa/thu hồi nội dung phải được phản ánh trong ký ức liên quan; không giữ bản sao trái quyền.
- Cho phép bỏ qua, ẩn và báo cáo thư/hồi âm. Không phân loại mọi tâm sự buồn là vi phạm.
- Các giới hạn trên là giả thuyết thiết kế, sẽ điều chỉnh sau thử nghiệm.
5. Màn hình chính
- Đảo của tôi: hải đăng, linh vật, Heart Tree, nút tưới và viết thư; mở ký ức từ cây.
- Bờ biển: các chai có thể nhặt, đọc và tương tác.
- Thư của tôi: thư đã gửi, trạng thái hành trình, thư trở về và hồi âm.
- Đăng nhập/đăng ký và khu vực quản trị kiểm duyệt tối giản là các màn hình hỗ trợ.
6. Điều kiện hoàn thành MVP
- Hai tài khoản thật có thể gửi, đọc, thả tim, hồi âm và chuyển tiếp thư đã duyệt.
- Chai kết thúc hành trình đúng quy tắc, kể cả khi không có phản hồi.
- Giới hạn lượt gửi/đọc và quyền truy cập được kiểm tra ở backend; không tạo trùng lượt đọc hoặc giọt nước khi gửi lại yêu cầu.
- Có thể gieo cây, nhận đúng hai loại giọt theo sự kiện, tự tay tưới và xem tăng trưởng sau khi tải lại trang; kiểm tra tăng trưởng offline, không cấp giọt trùng.
- Mỗi thư có tối đa một nụ/hoa liên kết với ký ức; ghi nhận cảm xúc tự nguyện, xem lại ngày giờ và nội dung được phép; nhánh phụ tách riêng kết nối.
- Không có hồi âm vẫn hoàn tất hành trình và nuôi cây được; bờ biển trống có trạng thái rõ ràng.
- Báo cáo, kiểm duyệt, thu hồi và xóa dữ liệu hoạt động; không lộ danh tính hay thư cho tài khoản không có quyền.
- Website dùng được trên điện thoại, có hướng dẫn cộng đồng và thông báo riêng tư; thử nghiệm có kiểm soát với người trưởng thành trước khi mở rộng.
- Có link triển khai và chức năng gửi feedback.
7. Mục tiêu thử nghiệm
- 30 người đăng ký thử nghiệm, 20 lá thư thật, 10 phản hồi sản phẩm và ít nhất 2 lần cải tiến dựa trên phản hồi (theo PRD).
- Theo dõi tỷ lệ người dùng quay lại ngày hôm sau và trong tuần đầu; tỷ lệ thư được đọc, tỷ lệ thư nhận hồi âm, tỷ lệ người dùng tưới cây và mở ký ức.
- Chưa đặt ngưỡng thành công cho các tỷ lệ khi chưa có dữ liệu nền. Không xem số lượng tim là thước đo giá trị của một người.
8. Thứ tự triển khai
1. Luồng gửi và nhận thư an toàn: M01–M08.
2. Đảo, Heart Tree và ký ức: M09–M13.
3. Feedback, kiểm thử và triển khai thử nghiệm: M14 và các điều kiện hoàn thành.
4. Bổ sung nhóm S nếu không ảnh hưởng đến an toàn và thời điểm thử nghiệm; nhóm C làm khi còn thời gian.
9. Lưu ý
Lighthouse là sản phẩm kết nối xã hội, không phải dịch vụ tư vấn hay điều trị tâm lý. Phạm vi trên là đề xuất chốt để bắt đầu phát triển. Khảo sát Threads cho tín hiệu quan tâm ban đầu nhưng chưa chứng minh hành vi sử dụng. Đề xuất thay thế trang trí đảo độc lập bằng Heart Tree và đơn giản hóa giống cây/animation cần được người phát triển xác nhận; không chuyển sang phiên bản sản phẩm thứ hai. Chất lượng hình ảnh còn phụ thuộc vào asset thực tế; không cam kết giống hệt ảnh tham khảo.