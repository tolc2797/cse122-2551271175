function tachHang(n) {
    return [Math.floor(n / 10), n % 10];
}

function datChuSo(id, so) {
    document.getElementById(id).src = 'images/0' + so + '.gif';
}

function capNhat() {
    const now = new Date();
    const [h1, h2] = tachHang(now.getHours());
    const [p1, p2] = tachHang(now.getMinutes());
    const [s1, s2] = tachHang(now.getSeconds());
    datChuSo('h1', h1);
    datChuSo('h2', h2);
    datChuSo('p1', p1);
    datChuSo('p2', p2);
    datChuSo('s1', s1);
    datChuSo('s2', s2);

    const gio = now.getHours();
    let loiChao;
    if (gio < 12) loiChao = 'Chào buổi sáng!';
    else if (gio < 18) loiChao = 'Chào buổi chiều!';
    else loiChao = 'Chào buổi tối!';
    document.getElementById('loi-chao').textContent = loiChao;
    document.getElementById('ngay-hom-nay').textContent = new Intl.DateTimeFormat('vi-VN', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    }).format(now);
}

capNhat();
setInterval(capNhat, 1000);
