const kyQuan = [
    {
        ten: 'Vịnh Hạ Long',
        anh: '1-vinh-ha-long.jpg',
        moTa: 'Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.',
    },
    {
        ten: 'Hang Sơn Đoòng',
        anh: '2-son-doong.jpg',
        moTa: 'Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.',
    },
    {
        ten: 'Thác Bản Giốc',
        anh: '3-thac-ban-gioc.jpg',
        moTa: 'Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.',
    },
    {
        ten: 'Fansipan',
        anh: '4-fansipan.jpg',
        moTa: '“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.',
    },
    {
        ten: 'Đồng bằng sông Cửu Long',
        anh: '5-mekong.jpg',
        moTa: 'Vựa lúa, miệt vườn sông nước trù phú miền Nam.',
    },
    {
        ten: 'Động Phong Nha',
        anh: '6-phong-nha.jpg',
        moTa: 'Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.',
    },
];

const luoi = document.getElementById('luoi-ky-quan');
kyQuan.forEach(function (item, index) {
    const the = document.createElement('article');
    the.className = 'the';
    const img = document.createElement('img');
    img.src = 'images/' + item.anh;
    img.alt = item.ten;
    const h2 = document.createElement('h2');
    h2.textContent = index + 1 + '. ' + item.ten;
    const p = document.createElement('p');
    p.textContent = item.moTa;
    the.appendChild(img);
    the.appendChild(h2);
    the.appendChild(p);
    luoi.appendChild(the);
});
