# Lịch Vạn Niên v1.4

- Giữ nguyên khóa ghi chú và cài đặt của v1.3.
- Cài đặt: nút đóng luôn ở trên cùng khi cuộn, chạm ngoài để đóng.
- iPhone: hướng dẫn cài ngay trong phần Cài đặt, không mở hộp thoại khác. Safari không hỗ trợ cài tự động.
- Chuyển ngày âm/dương hai chiều, kiểm tra tháng nhuận. Phạm vi 1900–2100.
- 5 hình nền được thay bằng ảnh dọc độ phân giải cao mới; 7 ảnh còn lại giữ từ v1.3.
- Xuất ghi chú trước khi cập nhật. Chép toàn bộ nội dung vào D:\lichvannien, chạy Live Server và kiểm tra.
- Nếu PWA đang dùng bản cũ, đóng mở lại ứng dụng khi có mạng để service worker cập nhật.


## v1.5 - Anh nen
- 12 anh nen WebP kich thuoc 1024x1536 (5 anh goc do phan giai cao, 7 anh nang kich thuoc tu collage va tang do net).
- Cap nhat service worker cache v1.5 de iPhone lay anh moi.
- Luu y: nang kich thuoc anh khong tao them chi tiet goc; 7 anh nang cap van co gioi han chi tiet so voi anh duoc tao rieng.


## v1.5.1
- Fix iOS note modal overflow and horizontal stretch.
- Reduce wallpaper overlay, enlarge scenery preview.
- JSON backup includes theme, accent, built-in wallpaper and opacity. Old backups still import.
- Safari and installed iOS PWA may have separate storage: export in Safari, import in PWA.
- User uploaded wallpaper images are not included in backup.


## v1.5.2
- Chuyển công cụ đổi ngày âm/dương khỏi Cài đặt, đưa thành nút ngay trên lịch tháng.
- Công cụ mở trong hộp thoại riêng; chọn Xem ngày này trên lịch sẽ đóng hộp thoại và chuyển đến ngày kết quả.
- Giữ nguyên các khóa lưu ghi chú và thiết lập của bản trước.
