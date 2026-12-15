// Menú en celular
(function () {
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('menu');
  if (!btn || !nav) return;
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', String(open));
    btn.textContent = open ? 'Cerrar' : 'Menú';
  });
})();

// Inicio: las letras del logo pasan de la versión apilada a la horizontal al deslizar
(function () {
  var stage = document.querySelector('.stage');
  if (!stage || !document.documentElement.classList.contains('js-motion')) return;
  var inner = stage.querySelector('.stage-inner');
  var letters = [].slice.call(stage.querySelectorAll('.mark g')).map(function (g) {
    return { el: g, x: +g.dataset.x, y: +g.dataset.y, rot: +g.dataset.rot || 0, cx: +g.dataset.cx, cy: +g.dataset.cy };
  });
  // La C gira alrededor de la L en sentido horario, como la aguja de un reloj
  var C = letters[0], L = letters[1];
  var LC = { x: 646, y: 352 };          // centro de la L en su posición final
  var bulge = 70;                       // cuánto se abre el recorrido para bordear la L
  var mix = 0.5;                        // 0 = recta como antes, 1 = giro completo alrededor de la L
  function polar(dx, dy) { return { a: Math.atan2(dy, dx), r: Math.hypot(dx, dy) }; }
  var from = polar(C.cx + C.x - (LC.x + L.x), C.cy + C.y - (LC.y + L.y));
  var to = polar(C.cx - LC.x, C.cy - LC.y);
  if (to.a < from.a) to.a += Math.PI * 2;  // siempre en sentido horario
  var clamp = function (v) { return Math.max(0, Math.min(1, v)); };
  var ease = function (t) { return t * t * (3 - 2 * t); };
  var ticking = false;

  function draw() {
    ticking = false;
    var wide = window.matchMedia('(min-width: 1001px)').matches;
    var travel = wide ? stage.offsetHeight - window.innerHeight : window.innerHeight * 0.45;
    var raw = clamp((window.scrollY - stage.offsetTop) / Math.max(travel, 1));
    var p = ease(clamp(raw / 0.72));
    var k = 1 - p;
    letters.forEach(function (l) {
      if (l === C) return;
      l.el.setAttribute('transform', 'translate(' + (l.x * k).toFixed(2) + ' ' + (l.y * k).toFixed(2) + ')');
    });
    var a = from.a + (to.a - from.a) * p;
    var r = from.r + (to.r - from.r) * p + bulge * Math.sin(Math.PI * p);
    var ox = LC.x + L.x * k + r * Math.cos(a) - C.cx;
    var oy = LC.y + L.y * k + r * Math.sin(a) - C.cy;
    var px = C.x * k + (ox - C.x * k) * mix;
    var py = C.y * k + (oy - C.y * k) * mix;
    C.el.setAttribute('transform', 'translate(' + px.toFixed(2) + ' ' + py.toFixed(2) + ') rotate(' + (C.rot * k).toFixed(2) + ' ' + C.cx + ' ' + C.cy + ')');
    inner.style.setProperty('--hint', (1 - clamp(raw / 0.3)).toFixed(3));
    // Las imágenes del inicio pierden foco al deslizar
    inner.style.setProperty('--art-blur', (clamp(raw / 0.6) * 14).toFixed(2) + 'px');
    inner.style.setProperty('--art-fade', (1 - clamp(raw / 0.6) * 0.35).toFixed(3));
  }

  function request() {
    if (!ticking) { ticking = true; requestAnimationFrame(draw); }
  }
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
  draw();
})();

// Servicios: lista y panel
(function () {
  var tabs = [].slice.call(document.querySelectorAll('.svc-tab'));
  if (!tabs.length) return;

  function select(id, focus) {
    tabs.forEach(function (tab) {
      var on = tab.getAttribute('aria-controls') === id;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !on;
      if (on && focus) tab.focus();
    });
  }

  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () {
      var id = tab.getAttribute('aria-controls');
      select(id);
      if (history.replaceState) history.replaceState(null, '', '#' + id);
    });
    tab.addEventListener('keydown', function (event) {
      var step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
      if (!step) return;
      event.preventDefault();
      select(tabs[(i + step + tabs.length) % tabs.length].getAttribute('aria-controls'), true);
    });
  });

  function fromHash() {
    var id = location.hash.slice(1);
    var known = tabs.some(function (tab) { return tab.getAttribute('aria-controls') === id; });
    select(known ? id : tabs[0].getAttribute('aria-controls'));
  }
  window.addEventListener('hashchange', fromHash);
  fromHash();
})();

// Formulario de contacto
(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;

  var status = document.getElementById('form-status');
  var submit = form.querySelector('button[type="submit"]');
  var submitLabel = submit.textContent;

  // Preselecciona el motivo cuando se llega con ?motivo=diagnostico
  var motivo = new URLSearchParams(location.search).get('motivo');
  if (motivo) {
    var option = form.querySelector('#motivo option[data-key="' + CSS.escape(motivo) + '"]');
    if (option) option.selected = true;
  }

  var messages = {
    nombre: 'Escribí tu nombre.',
    marca: 'Escribí el nombre de tu marca.',
    email: 'Escribí un email válido, por ejemplo nombre@marca.com.',
    motivo: 'Elegí un motivo de consulta.'
  };

  function setError(field, text) {
    var el = document.getElementById(field.id + '-error');
    el.textContent = text;
    if (text) field.setAttribute('aria-invalid', 'true');
    else field.removeAttribute('aria-invalid');
  }

  function checkField(field) {
    var valid = field.value.trim() !== '' && field.checkValidity();
    setError(field, valid ? '' : messages[field.name]);
    return valid;
  }

  function show(kind, text) {
    status.className = 'status ' + kind;
    status.textContent = text;
  }

  var fields = Object.keys(messages).map(function (name) { return form.elements[name]; });
  fields.forEach(function (field) {
    ['input', 'change'].forEach(function (type) {
      field.addEventListener(type, function () {
        if (field.hasAttribute('aria-invalid')) checkField(field);
      });
    });
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    show('', '');

    var invalid = fields.filter(function (field) { return !checkField(field); });
    if (invalid.length) {
      invalid[0].focus();
      return;
    }

    var endpoint = form.dataset.endpoint;
    if (!endpoint) {
      show('pending', 'Este formulario todavía no envía consultas: falta conectar su destino. Tu mensaje no se envió.');
      return;
    }

    submit.disabled = true;
    submit.textContent = 'Enviando…';

    fetch(endpoint, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    }).then(function (response) {
      if (!response.ok) throw new Error('HTTP ' + response.status);
      form.reset();
      show('ok', 'Recibimos tu consulta. Te vamos a escribir al email que nos dejaste.');
    }).catch(function () {
      show('bad', 'No se pudo enviar la consulta. Revisá tu conexión y volvé a intentar; lo que escribiste sigue en el formulario.');
    }).finally(function () {
      submit.disabled = false;
      submit.textContent = submitLabel;
    });
  });
})();

// Fondo: cambia de tono a medida que se baja
(function () {
  if (!document.documentElement.classList.contains('js-motion')) return;
  var root = document.documentElement.style;
  var bump = function (p, at, width) { return Math.max(0, 1 - Math.abs(p - at) / width); };
  var ticking = false;
  function draw() {
    ticking = false;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    root.setProperty('--p', p.toFixed(4));
    var o = function (v) { return Math.min(1, v).toFixed(3); };
    // Tonos que se van relevando a lo largo de toda la página, hasta el final
    root.setProperty('--mauve-o', o(bump(p, 0.08, 0.22) * 0.8 + bump(p, 1, 0.22) * 0.7));
    root.setProperty('--sage-o', o(bump(p, 0.34, 0.26) * 1 + bump(p, 0.95, 0.2) * 0.75));
    root.setProperty('--vio-o', o(bump(p, 0.64, 0.26) * 0.5 + bump(p, 1, 0.16) * 0.3));
    root.setProperty('--light-o', o(bump(p, 0.84, 0.1) * 0.45));
  }
  function request() { if (!ticking) { ticking = true; requestAnimationFrame(draw); } }
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
  draw();
})();

// Servicios: la tarjeta cambia al pasar el mouse o tocar cada servicio
(function () {
  var tabs = [].slice.call(document.querySelectorAll('.hsvc-tab'));
  if (!tabs.length) return;
  function select(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () { select(tab); });
    tab.addEventListener('keydown', function (e) {
      var step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (!step) return; e.preventDefault();
      select(tabs[(i + step + tabs.length) % tabs.length], true);
    });
  });
  function fromHash() {
    var id = location.hash.slice(1);
    var tab = tabs.filter(function (t) { return t.getAttribute('aria-controls') === id; })[0];
    if (tab) { select(tab); document.querySelector('.hsvc').scrollIntoView({ block: 'start' }); }
  }
  window.addEventListener('hashchange', fromHash);
  fromHash();
})();

// En el inicio, el logo (y "Inicio" del pie) vuelve arriba de todo
(function () {
  if (!document.querySelector('.stage')) return;
  var links = [].slice.call(document.querySelectorAll('a.logo, .foot-nav a[href="index.html"]'));
  links.forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var smooth = document.documentElement.classList.contains('js-motion');
      window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
    });
  });
})();
