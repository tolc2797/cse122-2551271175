var nutGat = document.getElementById('nut-gat');

function apDungCheDo(toi) {
    document.body.classList.toggle('toi', toi);
    nutGat.setAttribute('aria-pressed', toi ? 'true' : 'false');
}

var cheDoDaLuu = localStorage.getItem('che-do');
if (cheDoDaLuu === 'toi') apDungCheDo(true);

nutGat.addEventListener('click', function () {
    var toi = !document.body.classList.contains('toi');
    apDungCheDo(toi);
    localStorage.setItem('che-do', toi ? 'toi' : 'sang');
});
