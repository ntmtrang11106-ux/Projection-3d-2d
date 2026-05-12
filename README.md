# projection-3d-2d Demo

Demo JavaScript thuần cho đề tài tái tạo phép chiếu phối cảnh ngược từ ảnh 2D sang mặt phẳng 3D. Dự án dùng ảnh trong `assets/DUT.jpg`, vẽ lưới phối cảnh lên mặt đường/nền sân trong ảnh và hiển thị tọa độ thật `X, Y` khi rê chuột hoặc click.

## Cách chạy

1. Mở thư mục dự án bằng VS Code.
2. Mở trực tiếp `index.html` bằng trình duyệt, hoặc dùng tiện ích Live Server của VS Code.
3. Nếu muốn đổi ảnh, bấm `Chọn ảnh` trên giao diện.

## Cấu trúc

- `index.html`: giao diện chính.
- `styles.css`: bố cục và kiểu hiển thị.
- `js/projection.js`: tính homography và chuyển đổi tọa độ.
- `js/app.js`: vẽ canvas, lưới phối cảnh, điểm chuẩn và xử lý tương tác.
- `assets/DUT.jpg`: ảnh mặc định dùng cho demo.

## Thuật toán

Demo xem mặt đường/nền sân là một mặt phẳng 3D có `Z = 0`. Bốn điểm chuẩn tạo thành các cặp tương ứng giữa tọa độ ảnh `(x, y)` và tọa độ thật `(X, Y)`. Từ các cặp điểm này, chương trình giải hệ tuyến tính để tìm ma trận homography `H`.

- `worldToScreen(X, Y)`: chiếu tọa độ thật lên ảnh.
- `screenToWorld(x, y)`: suy ngược tọa độ ảnh về mặt phẳng thật.

Ma trận nghịch đảo của `H` được dùng cho thao tác rê chuột/click để hiện tọa độ thật.
