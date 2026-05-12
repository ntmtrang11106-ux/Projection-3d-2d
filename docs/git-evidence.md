# Minh chứng Git cần chuẩn bị khi nộp

Hiện tại repo đã có lịch sử commit nền. Để chứng minh làm nhóm thật, nhóm cần bổ sung commit từ từng thành viên.

## Lệnh kiểm tra lịch sử

```bash
git log --oneline --decorate --graph --all
git shortlog -sne
git branch -a
git status
```

## Kết quả mong muốn

- `git shortlog -sne` hiển thị nhiều tác giả khác nhau.
- Mỗi tác giả có commit gắn với phần việc cụ thể.
- Có các nhánh như `feature/ui`, `feature/homography`, `docs/report`.
- README ghi rõ công nghệ sử dụng và cách chạy.

## Trạng thái công nghệ của dự án

Dự án hiện tại không dùng thư viện ngoài. Toàn bộ phép biến đổi tọa độ được cài đặt trong `js/projection.js` bằng JavaScript thuần.

Các công nghệ sử dụng:

- HTML: cấu trúc giao diện.
- CSS: bố cục và trình bày.
- JavaScript: xử lý tương tác và thuật toán.
- Canvas API: vẽ ảnh, lưới phối cảnh và điểm chuẩn.
- Git: quản lý phiên bản và minh chứng cộng tác nhóm.

Điểm mạnh của hướng này là nhóm có thể giải thích thuật toán thay vì chỉ gọi thư viện có sẵn.
