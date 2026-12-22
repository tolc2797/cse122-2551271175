let danhSachViec = [
    { id: 1, ten: 'Học lập trình web', xong: false },
    { id: 2, ten: 'Đọc 20 trang sách', xong: true },
    { id: 3, ten: 'Đi dạo buổi chiều', xong: false },
];

const ul = document.getElementById('danh-sach');
const thongKe = document.getElementById('thong-ke');

function demChuaXong() {
    return danhSachViec.filter(function (viec) {
        return !viec.xong;
    }).length;
}

function render() {
    ul.innerHTML = '';
    danhSachViec.forEach(function (viec) {
        const li = document.createElement('li');
        if (viec.xong) li.className = 'done';
        li.dataset.id = viec.id;

        const oKiem = document.createElement('span');
        oKiem.className = 'o-kiem';

        const ten = document.createElement('span');
        ten.className = 'ten-viec';
        ten.textContent = viec.ten;

        const nutXoa = document.createElement('button');
        nutXoa.type = 'button';
        nutXoa.className = 'nut-xoa';
        nutXoa.textContent = 'Xoá';

        li.appendChild(oKiem);
        li.appendChild(ten);
        li.appendChild(nutXoa);
        ul.appendChild(li);
    });
    thongKe.textContent = 'Còn ' + demChuaXong() + ' việc chưa hoàn thành';
}

document.getElementById('form-cong-viec').addEventListener('submit', function (event) {
    event.preventDefault();
    const oNhap = document.getElementById('o-nhap');
    const ten = oNhap.value.trim();
    if (!ten) return;
    danhSachViec.push({ id: Date.now(), ten: ten, xong: false });
    oNhap.value = '';
    oNhap.focus();
    render();
});

ul.addEventListener('click', function (event) {
    const nutXoa = event.target.closest('.nut-xoa');
    const li = event.target.closest('li');
    if (!li) return;
    const id = Number(li.dataset.id);
    if (nutXoa) {
        danhSachViec = danhSachViec.filter(function (viec) {
            return viec.id !== id;
        });
    } else {
        danhSachViec.forEach(function (viec) {
            if (viec.id === id) viec.xong = !viec.xong;
        });
    }
    render();
});

render();
