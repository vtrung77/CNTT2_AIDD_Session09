// Thư viện câu lạc bộ đọc sách. Chạy: node src/app.js <lệnh> [tham số]
// Hợp đồng các lệnh (kết quả in ra, câu lỗi, mã thoát): docs/hop_dong.md.
const { docDuLieu } = require('./kho');

const CACH_DUNG = [
  'Cách dùng:',
  '  node src/app.js sach                          danh sách sách và số bản còn',
  '  node src/app.js muon <mã sách> <mã bạn đọc>   tạo phiếu mượn, hạn trả sau 14 ngày',
  '  node src/app.js tra <mã phiếu>                trả sách',
  '  node src/app.js qua-han                       phiếu quá hạn chưa trả',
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

function lietKeSach() {
  const dsSach = docDuLieu('sach');
  const dsPhieu = docDuLieu('phieu_muon');
  return { ma: 0, dong: dsSach.map(sach => dongSach(sach, dsPhieu)) };
}

// Chạy một lệnh. thamSo: mảng chữ sau "node src/app.js", ví dụ ['muon', 'S03', 'BD05'].
// Trả { ma: mã thoát, dong: các dòng in ra màn hình (console.log), loi: các dòng báo lỗi (console.error) }.
function chay(thamSo) {
  const [lenh] = thamSo;
  if (lenh === 'sach') return lietKeSach();
  return baoLoi(...CACH_DUNG);
}

if (require.main === module) {
  const kq = chay(process.argv.slice(2));
  if (kq.dong) console.log(kq.dong.join('\n'));
  if (kq.loi) console.error(kq.loi.join('\n'));
  process.exitCode = kq.ma;
}

module.exports = { chay, CACH_DUNG };
