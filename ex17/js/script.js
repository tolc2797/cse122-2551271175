const cacTruong = {
    'ho-ten': function (value) {
        return value.trim().length >= 2 ? '' : 'Họ và tên không được để trống (tối thiểu 2 ký tự).';
    },
    email: function (value) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
            ? ''
            : 'Email chưa đúng định dạng (ví dụ: an.nv@tlu.edu.vn).';
    },
    'mat-khau': function (value) {
        return value.length >= 6 ? '' : 'Mật khẩu phải có ít nhất 6 ký tự.';
    },
    'xac-nhan': function (value) {
        const matKhau = document.getElementById('mat-khau').value;
        if (!value) return 'Vui lòng nhập lại mật khẩu.';
        return value === matKhau ? '' : 'Mật khẩu xác nhận không khớp.';
    },
};

function kiemTraMotTruong(id) {
    const input = document.getElementById(id);
    const tb = document.getElementById('tb-' + id);
    const loi = cacTruong[id](input.value);
    if (loi) {
        input.classList.remove('ok');
        input.classList.add('loi');
        tb.className = 'tb loi';
        tb.textContent = '✗ ' + loi;
        return false;
    }
    input.classList.remove('loi');
    input.classList.add('ok');
    tb.className = 'tb ok';
    tb.textContent = '✓ Hợp lệ';
    return true;
}

Object.keys(cacTruong).forEach(function (id) {
    const input = document.getElementById(id);
    input.addEventListener('input', function () {
        kiemTraMotTruong(id);
        if (id === 'mat-khau' && document.getElementById('xac-nhan').value) {
            kiemTraMotTruong('xac-nhan');
        }
        document.getElementById('tb-thanh-cong').textContent = '';
    });
});

document.getElementById('form-dang-ky').addEventListener('submit', function (event) {
    event.preventDefault();
    const tatCaHopLe = Object.keys(cacTruong).map(kiemTraMotTruong).every(Boolean);
    const tbThanhCong = document.getElementById('tb-thanh-cong');
    if (tatCaHopLe) {
        tbThanhCong.textContent = '✓ Đăng ký thành công!';
    } else {
        tbThanhCong.textContent = '';
        const truongLoiDau = document.querySelector('input.loi');
        if (truongLoiDau) truongLoiDau.focus();
    }
});
