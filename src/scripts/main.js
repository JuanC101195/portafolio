const raiz = document.documentElement;

/* ------------------------------- Tema ------------------------------- */
const toggleTema = document.querySelector('[data-tema-toggle]');

function sincronizarTema(oscuro) {
  raiz.setAttribute('data-theme', oscuro ? 'dark' : 'light');
  if (toggleTema) toggleTema.setAttribute('aria-pressed', String(oscuro));
}

if (toggleTema) {
  toggleTema.addEventListener('click', () => {
    const oscuro = raiz.getAttribute('data-theme') === 'dark';
    sincronizarTema(!oscuro);
    try {
      localStorage.setItem('tema', !oscuro ? 'oscuro' : 'claro');
    } catch (e) {
      /* almacenamiento no disponible */
    }
  });
  sincronizarTema(raiz.getAttribute('data-theme') === 'dark');
}

/* --------------------------- Menú móvil ---------------------------- */
const botonMenu = document.querySelector('[data-menu-toggle]');
const nav = document.getElementById('nav-principal');

if (botonMenu && nav) {
  botonMenu.addEventListener('click', () => {
    const abierto = nav.classList.toggle('abierto');
    botonMenu.setAttribute('aria-expanded', String(abierto));
  });
  nav.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      nav.classList.remove('abierto');
      botonMenu.setAttribute('aria-expanded', 'false');
    }
  });
}

/* --------------------- Animación al hacer scroll -------------------- */
const objetivos = document.querySelectorAll('[data-revelar]');

if ('IntersectionObserver' in window && objetivos.length) {
  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('visible');
          observador.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
  );

  objetivos.forEach((el) => {
    el.classList.add('revelar');
    observador.observe(el);
  });
}

/* ----------------------- Filtros por categoría ---------------------- */
const botonesFiltro = document.querySelectorAll('[data-filtro]');
const listaProyectos = document.querySelector('[data-lista-proyectos]');

if (botonesFiltro.length && listaProyectos) {
  const tarjetas = listaProyectos.querySelectorAll('.tarjeta');

  botonesFiltro.forEach((boton) => {
    boton.addEventListener('click', () => {
      const valor = boton.getAttribute('data-filtro');

      botonesFiltro.forEach((b) =>
        b.setAttribute('aria-pressed', String(b === boton))
      );

      tarjetas.forEach((tarjeta) => {
        const categoria = tarjeta.getAttribute('data-categoria');
        tarjeta.hidden = valor !== 'todos' && categoria !== valor;
      });
    });
  });
}
