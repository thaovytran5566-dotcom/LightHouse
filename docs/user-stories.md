# LIGHTHOUSE — USER STORIES

## 1. Mục đích

Mô tả các yêu cầu chức năng của Lighthouse dưới góc nhìn người dùng, làm cơ sở cho quá trình thiết kế, lập trình và kiểm thử phần mềm.

## 2. Nhóm tài khoản (AUTH)

### US-AUTH-001 — Đăng ký tài khoản

**Mức độ ưu tiên:** Must Have

**Vai trò:** Khách chưa có tài khoản.

**Mong muốn:** Đăng ký tài khoản mới.

**Mục đích:** Sở hữu hòn đảo cá nhân và bắt đầu hành trình trên Lighthouse.

#### Tiêu chí nghiệm thu

- Người dùng có thể nhập email, mật khẩu và xác nhận mật khẩu.
- Email phải đúng định dạng và chưa được đăng ký.
- Mật khẩu phải đáp ứng yêu cầu bảo mật.
- Mật khẩu xác nhận phải trùng khớp.
- Mật khẩu được băm trước khi lưu vào cơ sở dữ liệu.
- Hệ thống thông báo khi đăng ký thành công hoặc thất bại.
- Mỗi tài khoản sở hữu một hòn đảo cá nhân.
- Email không được công khai cho người dùng khác.

### US-AUTH-002 — Đăng nhập

**Mức độ ưu tiên:** Must Have

**Vai trò:** Người dùng đã có tài khoản.

**Mong muốn:** Đăng nhập vào Lighthouse.

**Mục đích:** Truy cập hòn đảo cá nhân, quản lý thư và tiếp tục nuôi dưỡng cây cảm xúc.

#### Tiêu chí nghiệm thu

- Người dùng có thể đăng nhập bằng email và mật khẩu.
- Hệ thống kiểm tra thông tin đăng nhập.
- Nếu thông tin chính xác, người dùng được chuyển đến hòn đảo cá nhân.
- Nếu thông tin không chính xác, hệ thống hiển thị thông báo lỗi chung.
- Hệ thống duy trì trạng thái đăng nhập an toàn.
- Người dùng không được truy cập dữ liệu riêng tư của tài khoản khác.
- Hệ thống giới hạn các lần đăng nhập thất bại liên tiếp để hạn chế tấn công dò mật khẩu.

### US-AUTH-003 — Đăng xuất

**Mức độ ưu tiên:** Must Have

**Vai trò:** Người dùng đang đăng nhập.

**Mong muốn:** Đăng xuất khỏi tài khoản.

**Mục đích:** Bảo vệ thông tin cá nhân, thư và những ký ức đã lưu giữ.

#### Tiêu chí nghiệm thu

- Người dùng có thể thực hiện đăng xuất.
- Phiên đăng nhập hoặc token liên quan được vô hiệu hóa phù hợp với cơ chế xác thực.
- Người dùng được chuyển về màn hình đăng nhập.
- Sau khi đăng xuất, người dùng không thể truy cập các chức năng yêu cầu xác thực.
- Dữ liệu hòn đảo, thư và cây cảm xúc vẫn được lưu giữ.

## 3. Nhóm gửi và nhận thư (MAIL)

Chưa thực hiện.

## 4. Nhóm hành trình chiếc chai (JOURNEY)

Chưa thực hiện.

## 5. Nhóm cây cảm xúc (TREE)

Chưa thực hiện.

## 6. Nhóm hòn đảo cá nhân (ISLAND)

Chưa thực hiện.

## 7. Nhóm kiểm duyệt (MODERATION)

Chưa thực hiện.

## 8. Nhóm phản hồi sản phẩm (FEEDBACK)

Chưa thực hiện.