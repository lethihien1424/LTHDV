## Steps to Test
GET /profile ban đầu
Gửi request GET /profile mà chưa đăng nhập.

Kết quả: server trả “Access denied” (401 Unauthorized).

Register user

Gửi request POST /register với thông tin user (username, password…).

Kiểm tra database (MongoDB) để xác nhận user đã được lưu thành công.

Login

Gửi request POST /login với thông tin vừa đăng ký.

Server trả về JWT token.

GET /profile với token

Gửi request GET /profile kèm Authorization: Bearer <token>.

Kết quả: server trả dữ liệu profile thành công.

Sửa code token để hết hạn 30 giây

Trong code login hoặc tạo token, sửa:

const token = jwt.sign({ id: user._id }, 'secretKey', { expiresIn: '30s' });


Mục đích: token chỉ có hiệu lực 30 giây.

Test token expired

Sau khi token 30 giây hết hạn, gửi lại GET /profile với token cũ.

Kết quả: server trả lỗi 401 Unauthorized – Token expired.
## Screenshots 
![](public/1.png) 
![](public/2.png) 
![](public/3.png) 
![](public/4.png) 
![](public/5.png) 
![](public/6.png) 
![](public/7.png) 
![](public/8.png) 
![](public/9.png)