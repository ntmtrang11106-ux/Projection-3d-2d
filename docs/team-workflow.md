# Quy trình làm việc nhóm bằng Git

Tài liệu này dùng để chứng minh nhóm có quy trình cộng tác rõ ràng khi làm bài môn Đồ họa máy tính.

## 1. Chuẩn bị repository

1. Một thành viên tạo repository GitHub.
2. Thêm các thành viên còn lại vào repository.
3. Mỗi thành viên clone repository về máy:

```bash
git clone <repo-url>
cd projection-3d-2d-demo
```

## 2. Chia nhánh theo phần việc

Mỗi thành viên tạo nhánh riêng:

```bash
git switch -c feature/ui
git switch -c feature/homography
git switch -c docs/report
git switch -c test/demo-checklist
```

## 3. Commit theo nội dung công việc

Ví dụ commit message:

```bash
git commit -m "feat: add projection canvas layout"
git commit -m "feat: implement homography transform"
git commit -m "docs: describe calibration workflow"
git commit -m "test: add manual demo checklist"
```

## 4. Tạo Pull Request

Khi hoàn thành phần việc:

1. Push nhánh lên GitHub.
2. Tạo Pull Request vào `master`.
3. Thành viên khác review nhanh.
4. Merge sau khi demo chạy ổn.

## 5. Minh chứng nên đưa vào báo cáo

- Ảnh chụp `git log --oneline --graph --all`.
- Ảnh chụp tab Contributors trên GitHub.
- Ảnh chụp Pull Request hoặc danh sách branch.
- Bảng phân công thành viên trong báo cáo hoặc phần mô tả repository.
