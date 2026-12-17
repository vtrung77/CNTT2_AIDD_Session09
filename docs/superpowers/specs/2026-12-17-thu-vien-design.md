Người duyệt: Nguyễn Việt Trung · Trạng thái: đã duyệt

# Quản lý thư viện câu lạc bộ Đọc sách

## User story

Là người phụ trách thư viện, mình muốn ghi nhận mượn trả, xem ai giữ sách quá hạn và tra nhanh theo tên sách hoặc tác giả, để nhắc bạn đọc đúng lúc và trả lời ngay còn bao nhiêu bản.

## Tiêu chí chấp nhận

Mỗi lần chạy dùng một bản sao mới với ngày 18/12/2026. Dấu `+` nối các lệnh trên cùng bản sao. Mỗi đoạn kết quả trong dấu nháy ngược là một dòng của ứng dụng theo thứ tự in. Trình thử tự thêm tên lệnh trong chuỗi và dòng mã thoát.

- Thành công in ra stdout. Lỗi chỉ in ra stderr, giữ nguyên dữ liệu và dừng ở lỗi đầu tiên. Khi không truyền lệnh cho ứng dụng hoặc nhập lệnh lạ, mã thoát 1 và in nguyên khối hướng dẫn bên dưới.
- Bỏ khoảng trắng hai đầu mã sách, bạn đọc và phiếu. So khớp không phân biệt hoa thường. In mã trong hồ sơ khi tìm thấy, giữ cách viết của mã đã cắt khoảng trắng khi báo không có.
- Liệt kê theo thứ tự sách trong tệp. Số bản còn bằng tổng số bản trừ số phiếu chưa trả của sách đó. Khi trả chỉ cập nhật ngày trả của phiếu được chọn.
- Phiếu quá hạn phải chưa trả và có hạn trước hôm nay. Xếp theo hạn tăng dần, cùng hạn thì theo mã phiếu tăng dần. Số ngày trễ tính từ hạn đến hôm nay.
- Khi mượn, kiểm lần lượt tham số, sách, bạn đọc, phiếu quá hạn, giới hạn ba cuốn rồi số bản còn. Nếu cùng vi phạm giới hạn và quá hạn, báo quá hạn trước.
- Phiếu mới lấy số lớn nhất trong mọi phiếu cộng một, thêm tiền tố PM và đệm đủ ba chữ số. Lưu mã sách, mã bạn đọc, ngày mượn là hôm nay, hạn sau 14 ngày và ngày trả là `null`. Lưu ngày dạng `YYYY-MM-DD`, hiển thị dạng `dd/mm/yyyy`.
- Lệnh `tim` ghép các từ sau tên lệnh bằng khoảng trắng, cắt hai đầu rồi tìm cả cụm dưới dạng chuỗi con trong tên sách hoặc tên tác giả. Bỏ qua hoa thường và dấu tiếng Việt, coi đ như d. Mỗi sách khớp xuất hiện một lần theo định dạng và thứ tự của `sach`.

### Khối hướng dẫn

```text
Cách dùng:
  node src/app.js sach                          danh sách sách và số bản còn
  node src/app.js muon <mã sách> <mã bạn đọc>   tạo phiếu mượn, hạn trả sau 14 ngày
  node src/app.js tra <mã phiếu>                trả sách
  node src/app.js qua-han                       phiếu quá hạn chưa trả
  node src/app.js tim <từ khóa>                 tìm theo tên sách hoặc tác giả
```

### Danh sách sách

1. Số bản còn chỉ trừ phiếu chưa trả. `node scripts/thu.js sach`
   In `S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2`,
   `S02 | Cấu trúc dữ liệu và giải thuật | Lê Minh Châu | còn 0/1`,
   `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 2/3`,
   `S04 | Cơ sở dữ liệu | Phạm Thị Lan | còn 1/2`,
   `S05 | Kỹ năng thuyết trình | Đỗ Hoàng Yến | còn 1/1`,
   `S06 | Git cho người mới | Vũ Đức Anh | còn 1/2`,
   `S07 | Thiết kế giao diện web | Hoàng Mai Phương | còn 0/1`,
   `S08 | Toán rời rạc | Bùi Thanh Tâm | còn 1/2`, mã thoát 0.

### Trả sách

2. Trả trước hạn. `node scripts/thu.js tra PM004`
   In `Đã trả phiếu PM004: S03 của BD03`, mã thoát 0.

3. Trả trễ, bỏ khoảng trắng và chuẩn hóa mã. `node scripts/thu.js tra " pm003 "`
   In `Đã trả phiếu PM003: S04 của BD04 (trễ 8 ngày)`, mã thoát 0.

4. Trả đúng ngày đến hạn. `node scripts/thu.js tra PM008`
   In `Đã trả phiếu PM008: S01 của BD05`, mã thoát 0.

5. Thiếu mã phiếu. `node scripts/thu.js tra`
   In `Cách dùng: node src/app.js tra <mã phiếu>`, mã thoát 1.

6. Giữ nguyên kiểu chữ của mã lạ. `node scripts/thu.js tra " pm999 "`
   In `Không có phiếu pm999`, mã thoát 1.

7. Phiếu cũ đã trả. `node scripts/thu.js tra pm001`
   In `Phiếu PM001 đã trả ngày 02/12/2026`, mã thoát 1.

8. Lần trả đầu đã lưu ngày trả. `node scripts/thu.js tra PM004 + tra PM004`
   Lệnh 1 in `Đã trả phiếu PM004: S03 của BD03`, mã thoát 0.
   Lệnh 2 in `Phiếu PM004 đã trả ngày 18/12/2026`, mã thoát 1.

### Phiếu quá hạn

9. Bỏ phiếu đã trả và phiếu đến hạn hôm nay. `node scripts/thu.js qua-han`
   In `PM003 | S04 | BD04 | hạn 10/12/2026 | trễ 8 ngày`,
   `PM009 | S07 | BD02 | hạn 15/12/2026 | trễ 3 ngày`, mã thoát 0.

10. Trả hết sách quá hạn. `node scripts/thu.js tra PM003 + tra PM009 + qua-han`
   Lệnh 1 in `Đã trả phiếu PM003: S04 của BD04 (trễ 8 ngày)`, mã thoát 0.
   Lệnh 2 in `Đã trả phiếu PM009: S07 của BD02 (trễ 3 ngày)`, mã thoát 0.
   Lệnh 3 in `Không có phiếu quá hạn`, mã thoát 0.

### Kiểm tra điều kiện mượn

11. Thiếu cả hai mã. `node scripts/thu.js muon`
   In `Cách dùng: node src/app.js muon <mã sách> <mã bạn đọc>`, mã thoát 1.

12. Thiếu mã bạn đọc được kiểm trước mã sách lạ. `node scripts/thu.js muon S99`
   In `Cách dùng: node src/app.js muon <mã sách> <mã bạn đọc>`, mã thoát 1.

13. Sách lạ được báo trước bạn đọc lạ. `node scripts/thu.js muon " s99 " BD09`
   In `Không có sách s99`, mã thoát 1.

14. Bạn đọc lạ được báo trước khi kiểm số bản. `node scripts/thu.js muon S02 " bd09 "`
   In `Không có bạn đọc bd09`, mã thoát 1.

15. Quá hạn được báo trước khi kiểm số bản. `node scripts/thu.js muon S02 bd04`
   In `BD04 có sách quá hạn, cần trả trước khi mượn`, mã thoát 1.

16. Đã giữ ba cuốn dù sách muốn mượn cũng hết. `node scripts/thu.js muon S02 BD03`
   In `BD03 đang mượn 3 cuốn, không mượn thêm được`, mã thoát 1.

17. Hết bản, bạn đọc không quá hạn. `node scripts/thu.js muon s02 bd05`
   In `Sách S02 đã hết bản`, mã thoát 1.

18. Mượn thất bại giữ nguyên số bản của cả tám sách. `node scripts/thu.js muon S02 BD05 + sach`
   Lệnh 1 in `Sách S02 đã hết bản`, mã thoát 1.
   Lệnh 2 in `S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2`,
   `S02 | Cấu trúc dữ liệu và giải thuật | Lê Minh Châu | còn 0/1`,
   `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 2/3`,
   `S04 | Cơ sở dữ liệu | Phạm Thị Lan | còn 1/2`,
   `S05 | Kỹ năng thuyết trình | Đỗ Hoàng Yến | còn 1/1`,
   `S06 | Git cho người mới | Vũ Đức Anh | còn 1/2`,
   `S07 | Thiết kế giao diện web | Hoàng Mai Phương | còn 0/1`,
   `S08 | Toán rời rạc | Bùi Thanh Tâm | còn 1/2`, mã thoát 0.

### Lập và lưu phiếu mượn

19. PM008 đến hạn hôm nay vẫn được mượn, hạn mới sang năm. `node scripts/thu.js muon S03 BD05`
   In `Đã tạo phiếu PM010: S03 cho BD05, hạn trả 01/01/2027`, mã thoát 0.

20. Mã có khoảng trắng và viết thường, S03 giảm một bản. `node scripts/thu.js muon " s03 " " bd05 " + sach`
   Lệnh 1 in `Đã tạo phiếu PM010: S03 cho BD05, hạn trả 01/01/2027`, mã thoát 0.
   Lệnh 2 in `S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2`,
   `S02 | Cấu trúc dữ liệu và giải thuật | Lê Minh Châu | còn 0/1`,
   `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 1/3`,
   `S04 | Cơ sở dữ liệu | Phạm Thị Lan | còn 1/2`,
   `S05 | Kỹ năng thuyết trình | Đỗ Hoàng Yến | còn 1/1`,
   `S06 | Git cho người mới | Vũ Đức Anh | còn 1/2`,
   `S07 | Thiết kế giao diện web | Hoàng Mai Phương | còn 0/1`,
   `S08 | Toán rời rạc | Bùi Thanh Tâm | còn 1/2`, mã thoát 0.

21. Lỗi không cấp số phiếu, hai lần mượn sau liên tiếp đạt giới hạn. `node scripts/thu.js muon S02 BD05 + muon S03 BD05 + muon S05 BD05 + muon S04 BD05`
   Lệnh 1 in `Sách S02 đã hết bản`, mã thoát 1.
   Lệnh 2 in `Đã tạo phiếu PM010: S03 cho BD05, hạn trả 01/01/2027`, mã thoát 0.
   Lệnh 3 in `Đã tạo phiếu PM011: S05 cho BD05, hạn trả 01/01/2027`, mã thoát 0.
   Lệnh 4 in `BD05 đang mượn 3 cuốn, không mượn thêm được`, mã thoát 1.

22. Trả phiếu quá hạn rồi được mượn tiếp. `node scripts/thu.js tra PM003 + muon S05 BD04`
   Lệnh 1 in `Đã trả phiếu PM003: S04 của BD04 (trễ 8 ngày)`, mã thoát 0.
   Lệnh 2 in `Đã tạo phiếu PM010: S05 cho BD04, hạn trả 01/01/2027`, mã thoát 0.

### Tra cứu và hướng dẫn

23. Tìm tên sách không dấu. `node scripts/thu.js tim mang`
   In `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 2/3`, mã thoát 0.

24. Tìm tác giả không dấu, viết hoa. `node scripts/thu.js tim HUNG`
   In `S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2`, mã thoát 0.

25. Một cụm từ khớp hai sách, gồm cả sách hết bản. `node scripts/thu.js tim "  Dữ liệu  "`
   In `S02 | Cấu trúc dữ liệu và giải thuật | Lê Minh Châu | còn 0/1`,
   `S04 | Cơ sở dữ liệu | Phạm Thị Lan | còn 1/2`, mã thoát 0.

26. Ghép các từ và đối chiếu chữ đ với d. `node scripts/thu.js tim do hoang`
   In `S05 | Kỹ năng thuyết trình | Đỗ Hoàng Yến | còn 1/1`, mã thoát 0.

27. Không có kết quả vẫn là truy vấn hợp lệ. `node scripts/thu.js tim robot`
   In `Không tìm thấy sách`, mã thoát 0.

28. Thiếu từ khóa. `node scripts/thu.js tim`
   In `Cách dùng: node src/app.js tim <từ khóa>`, mã thoát 1.

29. Từ khóa chỉ có khoảng trắng. `node scripts/thu.js tim "   "`
   In `Cách dùng: node src/app.js tim <từ khóa>`, mã thoát 1.

30. Tìm ngay sau khi mượn phản ánh số bản mới. `node scripts/thu.js muon S03 BD05 + tim mang`
   Lệnh 1 in `Đã tạo phiếu PM010: S03 cho BD05, hạn trả 01/01/2027`, mã thoát 0.
   Lệnh 2 in `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 1/3`, mã thoát 0.

31. Lệnh lạ. `node scripts/thu.js xoa-het`
   In `Cách dùng:` rồi đúng năm dòng còn lại của khối hướng dẫn, mã thoát 1.

## Ngoài phạm vi

- Không thêm lệnh tạo, sửa hoặc xóa sách và bạn đọc.
- Không phân trang, xếp hạng kết quả, tìm gần đúng hoặc suy đoán chủ đề ngoài tên sách và tác giả.
