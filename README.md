# Lịch Vạn Niên v1.2

12 hình nền phong cảnh AI, chọn trong Cài đặt → Hình nền. Chế độ sáng/tối, 20 màu, ảnh cá nhân và ghi chú giữ nguyên từ v1.1.

## Cài đặt
Giải nén toàn bộ file vào `D:\lichvannien` (thư mục gốc chứa `index.html` và thư mục `wallpapers`). Mở bằng Live Server. Nhấn Ctrl+Shift+R nếu trang còn giao diện cũ.

## GitHub Pages
`git add .` → `git commit -m "Release v1.2"` → `git push origin main`.

## Lưu trữ
Ghi chú chỉ nằm trên thiết bị của người dùng. Xuất/nhập ghi chú để sao lưu; hình nền cá nhân và cài đặt giao diện không nằm trong bản sao lưu. 12 hình nền có sẵn được đóng gói cùng website, không gọi ảnh từ bên ngoài.


## Version 1.3
- Cài lịch lên màn hình chính: Android dùng hộp thoại cài đặt khi trình duyệt hỗ trợ; iOS hiển thị hướng dẫn Safari (iOS không cho phép cài tự động từ JavaScript).
- Tìm ghi chú theo tên và nội dung, chọn nhanh tháng/năm (giữ từ phiên bản trước).
- Sự kiện lặp âm/dương (giữ dữ liệu cũ); bổ sung lựa chọn nhắc trước 0/1/3/7 ngày trong danh sách sự kiện, không có push notification.
- Chia sẻ thông tin ngày (không chia sẻ ghi chú riêng), ghi lại thời gian xuất sao lưu gần nhất.
- Giữ nguyên khóa dữ liệu `lichvannien-notes-v1`, tệp sao lưu JSON phiên bản 1 và các khóa giao diện.
- Cần thử nghiệm trên iOS Safari, Android Chrome và GitHub Pages trước khi triển khai rộng rãi.
