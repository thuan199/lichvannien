# Lịch Vạn Niên v1.0

Website tĩnh HTML/CSS/JS, lịch âm Việt Nam UTC+7, ngày lễ, ghi chú cá nhân, sao lưu JSON.

## Triển khai GitHub Pages

1. Tạo repository công khai tên `lichvannien` trong tài khoản `thuan199`.
2. Upload toàn bộ file trong thư mục này vào **thư mục gốc** của repository.
3. Vào **Settings → Pages → Build and deployment → Deploy from a branch**, chọn `main` và `/ (root)` rồi Save.
4. Sau khi GitHub hoàn tất triển khai, mở `https://thuan199.github.io/lichvannien/`.

Có thể chạy thử bằng cách mở `index.html` trực tiếp trong trình duyệt; để kiểm thử như website thật, chạy `python -m http.server 8000` trong thư mục và truy cập http://localhost:8000.

## Lưu ý

- Ghi chú lưu bằng localStorage, **không đồng bộ** giữa điện thoại và máy tính. Nên xuất JSON định kỳ.
- Import JSON gộp theo ID, ID trùng sẽ được ghi đè.
- Ghi chú lặp theo lịch âm tháng nhuận chỉ xuất hiện đúng tháng nhuận tương ứng.
- Danh sách ngày lễ là danh mục hiển thị phổ biến, không phải lịch nghỉ chính thức hay lịch nghỉ bù từng năm.
- Không có máy chủ, tài khoản, thông báo đẩy hay PWA ở bản này.
