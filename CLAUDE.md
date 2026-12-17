# Quy ước cho thư viện câu lạc bộ

## Lệnh

- `npm test` chạy 18 ca kiểm tra hợp đồng từ gốc repo.
- `node scripts/thu.js sach` liệt kê sách trên bản sao với ngày mặc định 18/12/2026.
- `node scripts/thu.js tim do hoang` tìm trong tên sách và tác giả, bỏ qua hoa thường và dấu tiếng Việt.
- `node scripts/thu.js muon S03 BD05 + sach` thử mượn rồi xem số bản còn trên cùng bản sao.

## Cấu trúc thư mục

- `src/app.js` chứa hàm `chay`, khối cách dùng và phần in kết quả ra dòng lệnh.
- `src/kho.js` quản lý ba tệp JSON trong `data/` về sách, bạn đọc và phiếu mượn.
- `src/ngay.js` cung cấp hàm lấy ngày, tính hạn và định dạng ngày.
- `docs/hop_dong.md` quy định hành vi của bốn lệnh. `test/hop_dong.test.js` kiểm tra hợp đồng.

## Quy ước code

- Dùng Node thuần và CommonJS. Giữ giao diện `chay(thamSo)` trả về mã thoát và các dòng kết quả hoặc lỗi.
- Chỉ đọc qua `docDuLieu` và ghi qua `ghiDuLieu` để dùng đúng thư mục do `APP_DATA` chỉ định.
- Lấy ngày qua `homNay()` để tôn trọng `HOM_NAY`. Lưu `YYYY-MM-DD`, in bằng `inNgay`.
- In đúng từng chữ và đúng thứ tự theo hợp đồng. Thành công dùng `console.log`, mã thoát 0.
- Kiểm tra lỗi theo thứ tự trước khi ghi. Khi lỗi, chỉ dùng `console.error`, mã thoát 1 và giữ nguyên dữ liệu.

## Không được làm

- Không sửa tay `data/`. Luôn thử mượn và trả qua `scripts/thu.js`.
- Không sửa `test/hop_dong.test.js` hoặc `docs/hop_dong.md`.
- Không chạy `npm install` hay thêm thư viện ngoài.
- Không tự chạy `git commit`.
