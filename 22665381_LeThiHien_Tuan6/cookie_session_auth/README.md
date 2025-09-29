# 2. Cookie Session Authentication (`cookie_session_auth`)

## Steps to Test

1. **Run server**
   ```bash
   node app.js
Server sẽ chạy tại http://localhost:3000.

Register (Đăng ký user mới)

Endpoint: POST http://localhost:3000/auth/register

Body (JSON):

{
  "username": "admin",
  "password": "12345"
}

Kết quả: User registered successfully!

Check MongoDB (users)

Vào MongoDB Compass hoặc shell.

Xem database sessionAuth → collection users có user vừa đăng ký.

Login (Đăng nhập)

Endpoint: POST http://localhost:3000/auth/login

Body (JSON):

{
  "username": "admin",
  "password": "12345"
}


Kết quả: Login successful!

Đồng thời Postman nhận được cookie connect.sid.

Check MongoDB (sessions)

Vào MongoDB Compass.

Xem collection sessions để thấy session mới được tạo.

Profile (Route bảo vệ)

Endpoint: GET http://localhost:3000/auth/profile

Nếu chưa login → { "error": "Unauthorized" }

Nếu đã login → trả về thông tin user (không có password).

Logout (Đăng xuất)

Endpoint: GET http://localhost:3000/auth/logout

Kết quả: Logout successful!

Cookie connect.sid bị xoá.

Check MongoDB (sessions)

Sau khi logout, vào collection sessions.

Session đã bị xoá.

Thử lại Profile sau khi logout

Endpoint: GET http://localhost:3000/auth/profile

Kết quả: { "error": "Unauthorized" }
## Screenshots
![](public/1.jpg)  
![](public/2.jpg)  
![](public/3.jpg)  
![](public/4.jpg)  
![](public/5.jpg)  
![](public/6.jpg)  
![](public/7.jpg)  
![](public/8.jpg)  
![](public/9.jpg)  
