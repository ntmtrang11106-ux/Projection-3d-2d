# Quy trình làm việc nhóm

## Nhánh Git

- `master`: chứa phiên bản ổn định để nộp hoặc demo.
- `feature/<ten-chuc-nang>`: dùng khi mỗi thành viên làm một chức năng riêng.
- `docs/<ten-noi-dung>`: dùng khi chỉnh báo cáo hoặc tài liệu.
- `fix/<ten-loi>`: dùng khi sửa lỗi nhỏ.

## Cách commit

Viết commit ngắn, rõ nội dung:

- `feat: add projection canvas demo`
- `fix: correct ground plane calibration points`
- `docs: update report introduction`
- `style: refine demo layout`

## Quy tắc phối hợp

- Trước khi sửa, kiểm tra `git status`.
- Không sửa cùng lúc một file nếu chưa thống nhất với nhóm.
- Code chương trình để trong `index.html`, `styles.css`, `js/`, `assets/`.
- Báo cáo để làm sau, tránh commit bản nháp khi chưa thống nhất nội dung.

## Kiểm tra trước khi nộp

- Mở `index.html` và kiểm tra ảnh, lưới phối cảnh, tọa độ chuột.
- Kiểm tra `README.md` còn đúng với cách chạy hiện tại.
- Chạy `git status` để chắc chắn không còn file tạm không mong muốn.

