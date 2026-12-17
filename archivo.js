const menu = document.querySelector('#menu');
const enlaces = [...document.querySelectorAll('nav a')];
const secciones = enlaces.map(enlace => document.querySelector(enlace.hash));

function abrirMenu(visible) {
  menu.setAttribute('aria-expanded', visible);
  menu.setAttribute('aria-label', visible ? 'Cerrar menú' : 'Abrir menú');
}
menu.onclick = () => abrirMenu(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', evento => {
  if (!menu.contains(evento.target)) abrirMenu(false);
});
document.addEventListener('keydown', evento => {
  if (evento.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    abrirMenu(false);
    menu.focus();
  }
});

// Mantener la sección activa incluso al llegar al final de una pantalla alta.
function destacarSeccion() {
  const alFinal = scrollY + innerHeight >= document.documentElement.scrollHeight - 3;
  let activa = 0;
  secciones.forEach((seccion, i) => {
    if (seccion.getBoundingClientRect().top <= 110 || alFinal) activa = i;
  });
  enlaces.forEach((enlace, i) => {
    if (i === activa) enlace.setAttribute('aria-current', 'location');
    else enlace.removeAttribute('aria-current');
  });
}
addEventListener('scroll', destacarSeccion, {passive:true});
addEventListener('resize', destacarSeccion);
destacarSeccion();

const fotos = [
  ['plantel', 'Deportivo Cali, 1919', 'Jugadores del Cali en 1919 con el escudo en forma de rombo', '8%'],
  ['tribuna', 'Copa Libertadores, 2016', 'La hinchada despliega un gran telón verdiblanco ante Boca Juniors', '42%'],
  ['clasico', 'Clásico vallecaucano, 2017', 'El Cali y el América en la cancha de Palmaseca', '59%'],
  ['estadio', 'Palmaseca, 2024', 'Vista nocturna del estadio desde la tribuna alta', '53%']
];
let actual = 0;
const foto = document.querySelector('#foto');
function cambiarFoto(paso) {
  actual = (actual + paso + fotos.length) % fotos.length;
  const [archivo, leyenda, descripcion, altura] = fotos[actual];
  foto.srcset = actual === 0 ? 'fotos/movil.webp 900w, fotos/plantel.webp 1920w' : '';
  foto.src = 'fotos/' + archivo + '.webp';
  foto.alt = descripcion;
  foto.style.objectPosition = '50% ' + altura;
  document.querySelector('#leyenda').textContent = leyenda;
  document.querySelector('#posicion').textContent = '0' + (actual + 1) + ' / 04';
}
document.querySelector('#anterior').onclick = () => cambiarFoto(-1);
document.querySelector('#siguiente').onclick = () => cambiarFoto(1);
