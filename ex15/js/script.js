let bieuThuc = '';

const phepTinhEl = document.getElementById('phep-tinh');
const ketQuaEl = document.getElementById('ket-qua');

function hienThi() {
    phepTinhEl.textContent = bieuThuc || '0';
}

function tokenize(s) {
    const tokens = [];
    let i = 0;
    while (i < s.length) {
        const c = s[i];
        if (c === ' ') {
            i++;
            continue;
        }
        if ('+-*/%()'.includes(c)) {
            tokens.push(c);
            i++;
            continue;
        }
        if (/[0-9.]/.test(c)) {
            let num = '';
            while (i < s.length && /[0-9.]/.test(s[i])) {
                num += s[i];
                i++;
            }
            tokens.push(parseFloat(num));
            continue;
        }
        throw new Error('Ky tu khong hop le');
    }
    return tokens;
}

function tinhBieuThuc(s) {
    const tokens = tokenize(s);
    let pos = 0;
    function peek() {
        return tokens[pos];
    }
    function consume() {
        return tokens[pos++];
    }
    function parseExpression() {
        let value = parseTerm();
        while (peek() === '+' || peek() === '-') {
            const op = consume();
            const rhs = parseTerm();
            value = op === '+' ? value + rhs : value - rhs;
        }
        return value;
    }
    function parseTerm() {
        let value = parseFactor();
        while (peek() === '*' || peek() === '/' || peek() === '%') {
            const op = consume();
            const rhs = parseFactor();
            if (op === '*') value = value * rhs;
            else if (op === '/') value = value / rhs;
            else value = value % rhs;
        }
        return value;
    }
    function parseFactor() {
        if (peek() === '(') {
            consume();
            const value = parseExpression();
            if (consume() !== ')') throw new Error('Thieu dong ngoac');
            return value;
        }
        if (peek() === '-') {
            consume();
            return -parseFactor();
        }
        if (peek() === '+') {
            consume();
            return parseFactor();
        }
        const num = consume();
        if (typeof num !== 'number') throw new Error('Toan hang khong hop le');
        return num;
    }
    const result = parseExpression();
    if (pos !== tokens.length) throw new Error('Bieu thuc thua');
    return result;
}

function lamTron(n) {
    return Math.round(n * 1e10) / 1e10;
}

function xuLyPhim(giaTri) {
    if (giaTri === 'C') {
        bieuThuc = '';
        ketQuaEl.textContent = '0';
    } else if (giaTri === '=') {
        if (!bieuThuc) return;
        try {
            const value = tinhBieuThuc(bieuThuc);
            if (!isFinite(value) || isNaN(value)) throw new Error('Loi');
            const rounded = lamTron(value);
            ketQuaEl.textContent = rounded;
            bieuThuc = String(rounded);
        } catch (e) {
            ketQuaEl.textContent = 'Lỗi';
            bieuThuc = '';
            return;
        }
    } else {
        bieuThuc += giaTri;
        try {
            const value = tinhBieuThuc(bieuThuc);
            if (isFinite(value)) ketQuaEl.textContent = lamTron(value);
        } catch (e) {
            /* dang nhap bieu thuc chua hoan chinh */
        }
    }
    hienThi();
}

document.getElementById('ban-phim').addEventListener('click', function (event) {
    const nut = event.target.closest('.nut');
    if (!nut) return;
    xuLyPhim(nut.dataset.giaTri);
});

document.addEventListener('keydown', function (event) {
    const k = event.key;
    if (/^[0-9.+\-*/%()]$/.test(k)) xuLyPhim(k);
    else if (k === 'Enter' || k === '=') xuLyPhim('=');
    else if (k === 'Escape') xuLyPhim('C');
    else if (k === 'Backspace') {
        bieuThuc = bieuThuc.slice(0, -1);
        hienThi();
    }
});

hienThi();
