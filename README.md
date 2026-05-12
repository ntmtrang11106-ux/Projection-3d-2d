# projection-3d-2d Demo

Demo môn Đồ họa máy tính cho bài toán tái tạo phép chiếu phối cảnh ngược từ ảnh 2D sang mặt phẳng 3D. Ứng dụng dùng ảnh khuôn viên trong `assets/DUT.jpg`, vẽ lưới phối cảnh lên mặt đường/nền sân và hiển thị tọa độ thật `X, Y` khi người dùng rê chuột hoặc click.

## Mục tiêu

- Minh họa quan hệ giữa tọa độ ảnh 2D và tọa độ thật trên một mặt phẳng 3D.
- Tái tạo mặt phẳng `Z = 0` bằng bốn điểm chuẩn nằm trên mặt đường/nền sân.
- Tính ma trận homography để chuyển đổi hai chiều giữa ảnh và mặt phẳng thật.
- Tạo demo gọn, dễ chạy, phù hợp báo cáo môn học và thuyết trình nhóm.

## Công nghệ sử dụng

| Thành phần | Vai trò |
| --- | --- |
| HTML | Xây dựng cấu trúc giao diện |
| CSS | Trình bày bố cục, panel và canvas |
| JavaScript thuần | Xử lý tương tác và thuật toán |
| Canvas API | Vẽ ảnh, lưới phối cảnh, điểm chuẩn |
| Git | Quản lý phiên bản và minh chứng làm nhóm |

## Thư viện ngoài

Dự án hiện tại **không sử dụng thư viện ngoài**. Thuật toán homography được tự cài đặt trong `js/projection.js`.

Lý do chọn hướng này:

- Không cần cài đặt nhiều công cụ.
- Có thể mở trực tiếp `index.html` bằng trình duyệt.
- Dễ giải thích thuật toán trong báo cáo.
- Phù hợp yêu cầu học tập vì nhóm tự triển khai phần tính toán chính.

`package.json` chỉ dùng để khai báo metadata dự án và cung cấp script kiểm tra cú pháp tùy chọn.

## Cách chạy

Cách đơn giản nhất:

1. Mở thư mục dự án bằng VS Code.
2. Mở trực tiếp `index.html` bằng trình duyệt.
3. Rê chuột trên ảnh để xem tọa độ `X, Y`.

Cách chạy bằng Live Server:

1. Cài extension Live Server trong VS Code nếu máy đã có sẵn hoặc được phép cài.
2. Bấm chuột phải vào `index.html`.
3. Chọn `Open with Live Server`.

Kiểm tra cú pháp JavaScript tùy chọn:

```bash
npm run check
```

Lệnh trên cần Node.js và npm, nhưng không bắt buộc để chạy demo. Nếu máy có Node.js nhưng không có npm, có thể kiểm tra trực tiếp:

```bash
node --check js/projection.js
node --check js/app.js
```

## Cấu trúc thư mục

```text
.
├── assets/
│   └── DUT.jpg
├── docs/
│   ├── git-evidence.md
│   └── team-workflow.md
├── js/
│   ├── app.js
│   └── projection.js
├── .gitignore
├── CONTRIBUTING.md
├── CONTRIBUTORS.md
├── index.html
├── package.json
├── README.md
└── styles.css
```

## Thuật toán

Demo xem mặt đường/nền sân là một mặt phẳng 3D có `Z = 0`. Bốn điểm chuẩn tạo thành các cặp tương ứng giữa tọa độ ảnh `(x, y)` và tọa độ thật `(X, Y)`. Từ các cặp điểm này, chương trình giải hệ tuyến tính để tìm ma trận homography `H`.

```text
s * [x, y, 1]^T = H * [X, Y, 1]^T
```

Trong đó:

- `(X, Y)`: tọa độ thật trên mặt phẳng `Z = 0`.
- `(x, y)`: tọa độ pixel trên ảnh.
- `H`: ma trận homography 3 x 3.
- `s`: hệ số tỉ lệ trong tọa độ thuần nhất.

Các hàm chính:

- `worldToScreen(X, Y)`: chiếu tọa độ thật lên ảnh.
- `screenToWorld(x, y)`: suy ngược tọa độ ảnh về mặt phẳng thật.

## Chức năng chính

- Hiển thị ảnh khuôn viên trường.
- Vẽ lưới phối cảnh trên mặt đường/nền sân.
- Hiển thị tọa độ thật `X, Y` theo vị trí chuột.
- Cho phép chọn ảnh khác từ máy.
- Bật/tắt lưới phối cảnh.
- Hiệu chỉnh bốn điểm chuẩn bằng thao tác click.
- Hiển thị bảng điểm chuẩn và ma trận homography.

## Làm việc nhóm

Repo đã chuẩn bị các file phục vụ làm nhóm:

- `CONTRIBUTORS.md`: điền danh sách thành viên, MSSV, vai trò và minh chứng commit.
- `CONTRIBUTING.md`: quy trình branch, commit, kiểm tra trước khi nộp.
- `docs/team-workflow.md`: hướng dẫn quy trình làm việc nhóm bằng Git.
- `docs/git-evidence.md`: các lệnh và minh chứng Git nên đưa vào báo cáo.
- `docs/demo-checklist.md`: checklist kiểm thử demo trước khi nộp.
- `.github/pull_request_template.md`: mẫu Pull Request khi làm việc trên GitHub.

Để có minh chứng làm nhóm thật, mỗi thành viên nên tự tạo branch, commit phần việc của mình và push lên GitHub.
