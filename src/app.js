// Thư viện câu lạc bộ đọc sách. Chạy: node src/app.js <lệnh> [tham số]
// Hợp đồng các lệnh (kết quả in ra, câu lỗi, mã thoát): docs/hop_dong.md.
const { docDuLieu, ghiDuLieu } = require('./kho');
const { homNay, inNgay, soNgay, congNgay } = require('./ngay');

const CACH_DUNG = [
  'Cách dùng:',
  '  node src/app.js sach                          danh sách sách và số bản còn',
  '  node src/app.js muon <mã sách> <mã bạn đọc>   tạo phiếu mượn, hạn trả sau 14 ngày',
  '  node src/app.js tra <mã phiếu>                trả sách',
  '  node src/app.js qua-han                       phiếu quá hạn chưa trả',
  '  node src/app.js tim <từ khóa>                 tìm theo tên sách hoặc tác giả',
];

function baoLoi(...loi) {
  return { ma: 1, loi };
}

function soBanCon(sach, dsPhieu) {
  const dangMuon = dsPhieu.filter(p => p.sach === sach.ma && p.ngay_tra === null);
  return sach.so_ban - dangMuon.length;
}

function dongSach(sach, dsPhieu) {
  const con = soBanCon(sach, dsPhieu);
  return `${sach.ma} | ${sach.ten} | ${sach.tac_gia} | còn ${con}/${sach.so_ban}`;
}

function lietKeSach(dsSach = docDuLieu('sach')) {
  const dsPhieu = docDuLieu('phieu_muon');
  return { ma: 0, dong: dsSach.map(sach => dongSach(sach, dsPhieu)) };
}

function chuanHoaChu(chu) {
  // Chữ đ không tách thành d và dấu kết hợp khi chuẩn hóa NFD.
  return chu.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd');
}

function timSach(cacTu) {
  const tuKhoa = chuanHoaChu(cacTu.join(' ')).trim();
  if (!tuKhoa) return baoLoi('Cách dùng: node src/app.js tim <từ khóa>');

  const ketQua = docDuLieu('sach').filter(sach =>
    chuanHoaChu(sach.ten).includes(tuKhoa) || chuanHoaChu(sach.tac_gia).includes(tuKhoa)
  );
  if (!ketQua.length) return { ma: 0, dong: ['Không tìm thấy sách'] };
  return lietKeSach(ketQua);
}

function timTheoMa(danhSach, ma) {
  const maHoa = ma.toUpperCase();
  return danhSach.find(item => item.ma === maHoa);
}

function traSach(maPhieu = '') {
  const ma = maPhieu.trim();
  if (!ma) return baoLoi('Cách dùng: node src/app.js tra <mã phiếu>');

  const dsPhieu = docDuLieu('phieu_muon');
  const phieu = timTheoMa(dsPhieu, ma);
  if (!phieu) return baoLoi(`Không có phiếu ${ma}`);
  if (phieu.ngay_tra !== null) {
    return baoLoi(`Phiếu ${phieu.ma} đã trả ngày ${inNgay(phieu.ngay_tra)}`);
  }

  phieu.ngay_tra = homNay();
  const tre = soNgay(phieu.han_tra, phieu.ngay_tra);
  const ghiChu = tre > 0 ? ` (trễ ${tre} ngày)` : '';
  ghiDuLieu('phieu_muon', dsPhieu);
  return { ma: 0, dong: [`Đã trả phiếu ${phieu.ma}: ${phieu.sach} của ${phieu.ban_doc}${ghiChu}`] };
}

function daQuaHan(phieu, ngay) {
  return phieu.ngay_tra === null && phieu.han_tra < ngay;
}

function soSanhHan(a, b) {
  return a.han_tra.localeCompare(b.han_tra) || a.ma.localeCompare(b.ma);
}

function lietKeQuaHan() {
  const ngay = homNay();
  const dong = docDuLieu('phieu_muon')
    .filter(p => daQuaHan(p, ngay))
    .sort(soSanhHan)
    .map(p => {
      const tre = soNgay(p.han_tra, ngay);
      return `${p.ma} | ${p.sach} | ${p.ban_doc} | hạn ${inNgay(p.han_tra)} | trễ ${tre} ngày`;
    });
  return { ma: 0, dong: dong.length ? dong : ['Không có phiếu quá hạn'] };
}

function kiemTraMuon(maSach = '', maBanDoc = '') {
  maSach = maSach.trim();
  maBanDoc = maBanDoc.trim();
  if (!maSach || !maBanDoc) {
    return baoLoi('Cách dùng: node src/app.js muon <mã sách> <mã bạn đọc>');
  }

  const sach = timTheoMa(docDuLieu('sach'), maSach);
  if (!sach) return baoLoi(`Không có sách ${maSach}`);
  const banDoc = timTheoMa(docDuLieu('ban_doc'), maBanDoc);
  if (!banDoc) return baoLoi(`Không có bạn đọc ${maBanDoc}`);

  const ngay = homNay();
  const dsPhieu = docDuLieu('phieu_muon');
  const dangGiu = dsPhieu.filter(p => p.ban_doc === banDoc.ma && p.ngay_tra === null);
  if (dangGiu.some(p => daQuaHan(p, ngay))) {
    return baoLoi(`${banDoc.ma} có sách quá hạn, cần trả trước khi mượn`);
  }
  if (dangGiu.length >= 3) {
    return baoLoi(`${banDoc.ma} đang mượn 3 cuốn, không mượn thêm được`);
  }
  if (soBanCon(sach, dsPhieu) <= 0) return baoLoi(`Sách ${sach.ma} đã hết bản`);
  return { sach, banDoc, dsPhieu, ngay };
}

function maPhieuTiep(dsPhieu) {
  let lonNhat = 0;
  for (const phieu of dsPhieu) {
    lonNhat = Math.max(lonNhat, Number(phieu.ma.slice(2)));
  }
  return 'PM' + String(lonNhat + 1).padStart(3, '0');
}

function lapPhieu({ sach, banDoc, dsPhieu, ngay }) {
  const phieu = {
    ma: maPhieuTiep(dsPhieu),
    sach: sach.ma,
    ban_doc: banDoc.ma,
    ngay_muon: ngay,
    han_tra: congNgay(ngay, 14),
    ngay_tra: null,
  };
  dsPhieu.push(phieu);
  ghiDuLieu('phieu_muon', dsPhieu);
  const han = inNgay(phieu.han_tra);
  return { ma: 0, dong: [`Đã tạo phiếu ${phieu.ma}: ${sach.ma} cho ${banDoc.ma}, hạn trả ${han}`] };
}

// Chạy một lệnh. thamSo: mảng chữ sau "node src/app.js", ví dụ ['muon', 'S03', 'BD05'].
// Trả { ma: mã thoát, dong: các dòng in ra màn hình (console.log), loi: các dòng báo lỗi (console.error) }.
function chay(thamSo) {
  const [lenh, ...args] = thamSo;
  if (lenh === 'sach') return lietKeSach();
  if (lenh === 'tim') return timSach(args);
  if (lenh === 'muon') {
    const kq = kiemTraMuon(...args);
    return kq.loi ? kq : lapPhieu(kq);
  }
  if (lenh === 'tra') return traSach(args[0]);
  if (lenh === 'qua-han') return lietKeQuaHan();
  return baoLoi(...CACH_DUNG);
}

if (require.main === module) {
  const kq = chay(process.argv.slice(2));
  if (kq.dong) console.log(kq.dong.join('\n'));
  if (kq.loi) console.error(kq.loi.join('\n'));
  process.exitCode = kq.ma;
}

module.exports = { chay, CACH_DUNG };
