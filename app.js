// Vitrid — interacciones del sitio (sin dependencias)
(function () {
  // Menú móvil
  var boton = document.querySelector('.boton-menu');
  var menu = document.getElementById('menu');
  if (boton && menu) {
    boton.addEventListener('click', function () {
      var abierto = menu.classList.toggle('abierto');
      boton.setAttribute('aria-expanded', abierto ? 'true' : 'false');
    });
  }

  // Pestañas "Cómo funciona"
  document.querySelectorAll('[role="tablist"]').forEach(function (lista) {
    var tabs = lista.querySelectorAll('[role="tab"]');
    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        tabs.forEach(function (t) {
          var activa = t === tab;
          t.setAttribute('aria-selected', activa ? 'true' : 'false');
          document.getElementById(t.getAttribute('aria-controls')).hidden = !activa;
        });
      });
    });
  });

  // Buscador de la portada: la búsqueda real ocurre en la app
  var buscador = document.getElementById('buscador');
  if (buscador) {
    buscador.addEventListener('submit', function (e) {
      e.preventDefault();
      var q = buscador.querySelector('input').value.trim();
      location.href = 'descargar.html' + (q ? '?busco=' + encodeURIComponent(q) : '');
    });
  }
  var busco = new URLSearchParams(location.search).get('busco');
  var avisoBusco = document.getElementById('aviso-busco');
  if (busco && avisoBusco) {
    avisoBusco.querySelector('b').textContent = busco;
    avisoBusco.hidden = false;
  }

  // Centro de ayuda: filtro de preguntas
  var filtro = document.getElementById('filtro-ayuda');
  if (filtro) {
    var normalizar = function (s) { return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); };
    var items = Array.prototype.slice.call(document.querySelectorAll('.faq details'));
    var grupos = Array.prototype.slice.call(document.querySelectorAll('.grupo-faq'));
    var vacio = document.getElementById('sin-resultados');
    filtro.addEventListener('input', function () {
      var q = normalizar(filtro.value.trim());
      var total = 0;
      items.forEach(function (d) {
        var ver = !q || normalizar(d.textContent).indexOf(q) !== -1;
        d.hidden = !ver;
        if (q && ver) d.open = true;
        if (!q) d.open = false;
        if (ver) total++;
      });
      grupos.forEach(function (g) { g.hidden = !g.querySelector('details:not([hidden])'); });
      vacio.hidden = total > 0;
    });
    // Abrir la pregunta enlazada con #ancla
    if (location.hash) {
      var d = document.querySelector(location.hash);
      if (d && d.tagName === 'DETAILS') d.open = true;
    }
  }

  // QR de descarga
  var qr = document.getElementById('qr');
  if (qr && window.qrcode) {
    var codigo = window.qrcode(0, 'M');
    codigo.addData(qr.getAttribute('data-url'));
    codigo.make();
    qr.innerHTML = codigo.createSvgTag({ cellSize: 6, margin: 2, scalable: true });
  }

  // Año del pie
  var anio = document.getElementById('anio');
  if (anio) anio.textContent = new Date().getFullYear();
})();
