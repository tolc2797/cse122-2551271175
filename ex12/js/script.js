function hienThiLich(date) {
    document.getElementById('nam').textContent = date.getFullYear();
    document.getElementById('thang').textContent = 'Tháng ' + (date.getMonth() + 1);
    document.getElementById('ngay').textContent = date.getDate();
    let thu = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' }).format(date);
    thu = thu.charAt(0).toUpperCase() + thu.slice(1);
    document.getElementById('thu').textContent = thu;
}

function loiChaoTheoGio() {
    const gio = new Date().getHours();
    let loiChao;
    if (gio < 12) loiChao = 'Chào buổi sáng!';
    else if (gio < 18) loiChao = 'Chào buổi chiều!';
    else loiChao = 'Chào buổi tối!';
    document.getElementById('loi-chao').textContent = loiChao;
}

const formLich = document.getElementById('form-lich');
formLich.addEventListener('submit', function (event) {
    event.preventDefault();
    const ngay = parseInt(document.getElementById('ngay-nhap').value, 10);
    const thang = parseInt(document.getElementById('thang-nhap').value, 10);
    const nam = parseInt(document.getElementById('nam-nhap').value, 10);
    if (!ngay || !thang || !nam) return;
    const date = new Date(nam, thang - 1, ngay);
    hienThiLich(date);
});

const homNay = new Date();
document.getElementById('ngay-nhap').value = homNay.getDate();
document.getElementById('thang-nhap').value = homNay.getMonth() + 1;
document.getElementById('nam-nhap').value = homNay.getFullYear();
hienThiLich(homNay);
loiChaoTheoGio();
