# Quy trình làm việc nhóm

Tài liệu này mô tả cách nhóm nên cộng tác trên dự án để lịch sử Git rõ ràng và có thể dùng làm minh chứng khi nộp bài.

## Nhánh chính

- `master`: phiên bản ổn định để demo hoặc nộp.
- `feature/ui`: giao diện HTML/CSS.
- `feature/homography`: thuật toán chuyển đổi tọa độ.
- `feature/interactions`: xử lý tương tác chuột/canvas.
- `docs/report`: báo cáo, hình minh họa, tài liệu.
- `fix/<ten-loi>`: sửa lỗi nhỏ.

## Quy trình đề xuất

1. Kiểm tra trạng thái repo:

```bash
git status
```

2. Tạo nhánh mới cho phần việc:

```bash
git switch -c feature/<ten-chuc-nang>
```

3. Sửa file thuộc phạm vi được phân công.
4. Kiểm tra lại demo bằng cách mở `index.html`.
5. Commit với message rõ nghĩa.
6. Push nhánh và tạo Pull Request nếu dùng GitHub.

## Quy ước commit

Sử dụng tiền tố ngắn:

- `feat`: thêm chức năng.
- `fix`: sửa lỗi.
- `docs`: chỉnh tài liệu hoặc báo cáo.
- `style`: chỉnh giao diện không đổi logic.
- `test`: thêm kiểm thử hoặc checklist.
- `chore`: cấu hình repo, metadata, dọn dẹp.

Ví dụ:

```bash
git commit -m "feat: add projection canvas demo"
git commit -m "fix: correct ground plane calibration points"
git commit -m "docs: add team workflow guide"
```

## Quy tắc phối hợp

- Không sửa cùng lúc một file nếu chưa thống nhất với nhóm.
- Mỗi thành viên nên có ít nhất một commit thật.
- Không commit `node_modules`, file tạm Office hoặc bản render báo cáo.
- Báo cáo nên để trong nhánh `docs/report` cho đến khi nội dung được thống nhất.
- Trước khi nộp, chạy `git status` để chắc chắn repo sạch.

## Kiểm tra trước khi nộp

- Mở `index.html` và kiểm tra ảnh, lưới phối cảnh, tọa độ chuột.
- Kiểm tra `README.md` còn đúng với cách chạy hiện tại.
- Kiểm tra `CONTRIBUTORS.md` đã có tên thành viên và vai trò.
- Chụp minh chứng Git bằng các lệnh trong `docs/git-evidence.md`.
