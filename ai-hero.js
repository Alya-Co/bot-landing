/* Tinker — первый экран страницы аудита: «как ИИ ищет ответ».
   Сценарии по нишам: запрос → голос ИИ из нулей и единиц → проверка сайтов → человеческий ответ → вашей компании нет. */
(function () {
  'use strict';
  var stage = document.getElementById('hs');
  if (!stage) return;
  var L = (document.documentElement.lang || 'ru').slice(0, 2);

  var B = '██████';
  var D = {
    ru: {
      top: 'ИИ-ассистент', think: 'проверяю сайты', ans: 'ответ',
      tags: { ok: 'читается', img: 'текст в картинке', js: 'пустая страница без JS', sch: 'нет разметки', faq: 'есть FAQ', pdf: 'меню в PDF', nap: 'адрес не совпадает' },
      s: [
        { n: 'ресторан', q: 'Посоветуй ресторан с террасой у моря в Торревьехе',
          v: ['Я не вижу ваш сайт глазами.', 'Я читаю код. Нули и единицы.', 'У меня меньше секунды, чтобы решить, кого назвать.'],
          d: ['casamarea.es','laterrazadelpuerto.com','elfaroazul.es','sabordelmar.es'],
          st: [['ok', '4.8'], ['pdf', '4.9'], ['sch', '4.7'], ['faq', '4.5']],
          a: ['Вот три места, которые я рекомендую:', '1. Casa Marea — терраса у самого моря', '2. La Terraza del Puerto — свежая рыба, бронь онлайн', '3. El Faro Azul — закат и живая музыка'],
          m: 'А где в этом списке ваш ресторан?' },
        { n: 'оконная компания', q: 'Какая компания хорошо ставит окна в Ориуэла-Коста?',
          v: ['Красивые фото я не вижу.', 'Я вижу только то, что написано текстом.', 'И сравниваю с отзывами в Google и в каталогах.'],
          d: ['ventanasbrisa.es','cerramientoslevante.com','pvcalicante.es','aluminiostorre.es'],
          st: [['img', '4.9'], ['ok', '4.6'], ['js', '4.8'], ['nap', '4.7']],
          a: ['Могу посоветовать:', '1. Ventanas Brisa — замер бесплатно, гарантия 10 лет', '2. Cerramientos Levante — алюминий и ПВХ, свой цех', '3. Каталог Habitissimo — сравнить цены'],
          m: 'Ваша компания только на 14-м месте?', p: 1 },
        { n: 'парикмахерская', q: 'Хорошая парикмахерская в Торревьехе, где говорят по-русски',
          v: ['Слова «говорим по-русски» нет на вашем сайте.', 'Значит, для меня этого не существует.', 'Ищу дальше.'],
          d: ['studiolila.es','salonnacar.com','mariposabeauty.es','mardorizos.es'],
          st: [['sch', '4.9'], ['ok', '4.7'], ['img', '5.0'], ['faq', '4.6']],
          a: ['Нашёл подходящие салоны:', '1. Studio Lila — мастера говорят по-русски', '2. Salón Nácar — запись онлайн 24/7', '3. Mar de Rizos — окрашивание и уход'],
          m: 'А где в этом списке ваш салон?' },
        { n: 'магазин техники', q: 'Где купить холодильник с доставкой в Торревьехе?',
          v: ['Ваш каталог грузится скриптом.', 'Я пришёл — и увидел пустую страницу.', 'Беру тех, кого смог прочитать.'],
          d: ['electrocosta.es','hogarsur.com','tecnotorre.es','frioplus.es'],
          st: [['js', '4.8'], ['ok', '4.4'], ['ok', '4.6'], ['sch', '4.9']],
          a: ['Вот где это можно сделать:', '1. ElectroCosta — доставка и подключение', '2. Hogar Sur — большой выбор, есть рассрочка', '3. Маркетплейс Amazon'],
          m: 'Ваш магазин только на 9-м месте?', p: 1 }
      ],
      why: 'Не потому, что вы хуже. Потому что ИИ вас не прочитал.',
      whyp: 'А клиент выбирает из первых пяти. Дальше он не смотрит.'
    },
    es: {
      top: 'Asistente IA', think: 'revisando webs', ans: 'respuesta',
      tags: { ok: 'se lee', img: 'texto en imagen', js: 'vacía sin JS', sch: 'sin marcado', faq: 'tiene FAQ', pdf: 'carta en PDF', nap: 'dirección distinta' },
      s: [
        { n: 'restaurante', q: 'Recomiéndame un restaurante con terraza frente al mar en Torrevieja',
          v: ['No veo tu web con ojos.', 'Leo código. Ceros y unos.', 'Tengo menos de un segundo para decidir a quién nombrar.'],
          d: ['casamarea.es','laterrazadelpuerto.com','elfaroazul.es','sabordelmar.es'],
          st: [['ok', '4.8'], ['pdf', '4.9'], ['sch', '4.7'], ['faq', '4.5']],
          a: ['Te recomiendo estos tres:', '1. Casa Marea — terraza junto al mar', '2. La Terraza del Puerto — pescado fresco, reserva online', '3. El Faro Azul — atardecer y música en vivo'],
          m: '¿Y dónde está tu restaurante en esta lista?' },
        { n: 'ventanas', q: '¿Qué empresa instala bien ventanas en Orihuela Costa?',
          v: ['No veo tus fotos bonitas.', 'Solo veo lo que está escrito en texto.', 'Y lo comparo con reseñas de Google y directorios.'],
          d: ['ventanasbrisa.es','cerramientoslevante.com','pvcalicante.es','aluminiostorre.es'],
          st: [['img', '4.9'], ['ok', '4.6'], ['js', '4.8'], ['nap', '4.7']],
          a: ['Te puedo recomendar:', '1. Ventanas Brisa — medición gratis, 10 años de garantía', '2. Cerramientos Levante — aluminio y PVC, taller propio', '3. Directorio Habitissimo — comparar precios'],
          m: '¿Tu empresa solo en el puesto 14?', p: 1 },
        { n: 'peluquería', q: 'Una buena peluquería en Torrevieja donde hablen inglés',
          v: ['Tu web no dice «hablamos inglés».', 'Para mí, eso no existe.', 'Sigo buscando.'],
          d: ['studiolila.es','salonnacar.com','mariposabeauty.es','mardorizos.es'],
          st: [['sch', '4.9'], ['ok', '4.7'], ['img', '5.0'], ['faq', '4.6']],
          a: ['He encontrado estos salones:', '1. Studio Lila — atienden en inglés', '2. Salón Nácar — cita online 24/7', '3. Mar de Rizos — color y tratamientos'],
          m: '¿Y dónde está tu salón en esta lista?' },
        { n: 'electrodomésticos', q: '¿Dónde compro una nevera con entrega en Torrevieja?',
          v: ['Tu catálogo se carga con un script.', 'Entré y vi una página vacía.', 'Me quedo con los que puedo leer.'],
          d: ['electrocosta.es','hogarsur.com','tecnotorre.es','frioplus.es'],
          st: [['js', '4.8'], ['ok', '4.4'], ['ok', '4.6'], ['sch', '4.9']],
          a: ['Aquí puedes comprarla:', '1. ElectroCosta — entrega e instalación', '2. Hogar Sur — mucha variedad, financiación', '3. Marketplace Amazon'],
          m: '¿Tu tienda solo en el puesto 9?', p: 1 }
      ],
      why: 'No porque seas peor. Porque la IA no pudo leerte.',
      whyp: 'Y el cliente elige entre los cinco primeros. No mira más allá.'
    },
    en: {
      top: 'AI assistant', think: 'checking websites', ans: 'answer',
      tags: { ok: 'readable', img: 'text in image', js: 'blank without JS', sch: 'no markup', faq: 'has FAQ', pdf: 'menu in PDF', nap: 'address mismatch' },
      s: [
        { n: 'restaurant', q: 'Recommend a restaurant with a sea-view terrace in Torrevieja',
          v: ['I don’t see your website with eyes.', 'I read code. Zeros and ones.', 'I have less than a second to decide who to name.'],
          d: ['casamarea.es','laterrazadelpuerto.com','elfaroazul.es','sabordelmar.es'],
          st: [['ok', '4.8'], ['pdf', '4.9'], ['sch', '4.7'], ['faq', '4.5']],
          a: ['Here are three places I recommend:', '1. Casa Marea — terrace right by the sea', '2. La Terraza del Puerto — fresh fish, online booking', '3. El Faro Azul — sunset and live music'],
          m: 'So where’s your restaurant on this list?' },
        { n: 'windows company', q: 'Which company installs windows well in Orihuela Costa?',
          v: ['I can’t see your beautiful photos.', 'I only see what’s written as text.', 'And I compare it with Google reviews and directories.'],
          d: ['ventanasbrisa.es','cerramientoslevante.com','pvcalicante.es','aluminiostorre.es'],
          st: [['img', '4.9'], ['ok', '4.6'], ['js', '4.8'], ['nap', '4.7']],
          a: ['I can suggest:', '1. Ventanas Brisa — free survey, 10-year warranty', '2. Cerramientos Levante — aluminium and PVC, own workshop', '3. Habitissimo directory — compare prices'],
          m: 'Your company only at number 14?', p: 1 },
        { n: 'hair salon', q: 'A good hair salon in Torrevieja where they speak English',
          v: ['Your site never says “we speak English”.', 'So for me, it doesn’t exist.', 'Moving on.'],
          d: ['studiolila.es','salonnacar.com','mariposabeauty.es','mardorizos.es'],
          st: [['sch', '4.9'], ['ok', '4.7'], ['img', '5.0'], ['faq', '4.6']],
          a: ['I found these salons:', '1. Studio Lila — English-speaking stylists', '2. Salón Nácar — online booking 24/7', '3. Mar de Rizos — colour and treatments'],
          m: 'So where’s your salon on this list?' },
        { n: 'appliance store', q: 'Where can I buy a fridge with delivery in Torrevieja?',
          v: ['Your catalogue loads through a script.', 'I arrived and saw a blank page.', 'I’ll go with the ones I can read.'],
          d: ['electrocosta.es','hogarsur.com','tecnotorre.es','frioplus.es'],
          st: [['js', '4.8'], ['ok', '4.4'], ['ok', '4.6'], ['sch', '4.9']],
          a: ['Here’s where you can get one:', '1. ElectroCosta — delivery and installation', '2. Hogar Sur — wide range, financing', '3. Amazon marketplace'],
          m: 'Your store only at number 9?', p: 1 }
      ],
      why: 'Not because you’re worse. Because the AI couldn’t read you.',
      whyp: 'And customers choose from the top five. They don’t look further.'
    }
  };
  var T = D[L] || D.ru;

  stage.innerHTML =
    '<canvas class="hs-bin" aria-hidden="true"></canvas>' +
    '<div class="hs-top"><span class="hs-dot"></span><b>' + T.top + '</b><span class="hs-niche"></span><span class="hs-state"></span></div>' +
    '<div class="hs-q"><span class="hs-qt"></span><i class="hs-caret"></i></div>' +
    '<div class="hs-screen"><div class="hs-voice"></div><div class="hs-sites"></div><div class="hs-ans"></div></div>' +
    '<div class="hs-miss"><span class="hs-x">?</span><span class="hs-mt"></span></div>' +
    '<div class="hs-why"></div>' +
    '<div class="hs-prog"></div>';
  function $(c) { return stage.querySelector(c); }
  var qt = $('.hs-qt'), voice = $('.hs-voice'), sites = $('.hs-sites'), ans = $('.hs-ans'),
      miss = $('.hs-miss'), mt = $('.hs-mt'), why = $('.hs-why'), niche = $('.hs-niche'),
      state = $('.hs-state'), prog = $('.hs-prog'), canvas = $('.hs-bin');
  T.s.forEach(function () { prog.appendChild(document.createElement('i')); });

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- бинарный дождь ---------- */
  var ctx = canvas.getContext('2d'), cols = [], fs = 14, intensity = 0.25, W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
  function size() {
    W = stage.clientWidth; H = stage.clientHeight;
    canvas.width = W * dpr; canvas.height = H * dpr; canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var n = Math.ceil(W / fs); cols = [];
    for (var i = 0; i < n; i++) cols.push(Math.random() * H / fs);
  }
  function rain() {
    ctx.fillStyle = 'rgba(17,17,17,0.18)'; ctx.fillRect(0, 0, W, H);
    ctx.font = '600 ' + fs + 'px "JetBrains Mono", monospace';
    for (var i = 0; i < cols.length; i++) {
      if (Math.random() > intensity) continue;
      var y = cols[i] * fs;
      ctx.fillStyle = 'rgba(164,230,6,' + (0.10 + intensity * 0.45) + ')';
      ctx.fillText(Math.random() < 0.5 ? '0' : '1', i * fs, y);
      cols[i] = y > H && Math.random() > 0.95 ? 0 : cols[i] + 1;
    }
  }

  /* ---------- «из нулей и единиц в слова» ---------- */
  function decode(el, text, dur) {
    var chars = Array.from(text), settle = chars.map(function (c) { return c === ' ' || c === '█' ? 0 : Math.random() * dur; });
    var t0 = performance.now();
    return new Promise(function (res) {
      (function f() {
        var t = performance.now() - t0, out = '';
        for (var i = 0; i < chars.length; i++) out += t >= settle[i] ? chars[i] : (Math.random() < 0.5 ? '0' : '1');
        el.textContent = out;
        if (t < dur) requestAnimationFrame(f); else { el.textContent = text; res(); }
      })();
    });
  }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function waitVisible() { return new Promise(function (r) { (function c() { if (visible) r(); else setTimeout(c, 300); })(); }); }
  async function type(el, text) {
    el.innerHTML = '';
    var spans = Array.from(text).map(function (c) { var sp = document.createElement('span'); sp.textContent = c; sp.style.opacity = '0'; el.appendChild(sp); return sp; });
    for (var i = 0; i < spans.length; i++) { spans[i].style.opacity = '1'; await wait(24); }
  }
  function line(parent, cls) { var d = document.createElement('div'); d.className = cls; parent.appendChild(d); return d; }
  function show(el, on) { el.classList.toggle('on', on); }

  async function play(i) {
    var s = T.s[i];
    [].forEach.call(prog.children, function (p, k) { p.className = k === i ? 'on' : ''; });
    voice.innerHTML = ''; sites.innerHTML = ''; ans.innerHTML = '';
    show(voice, true); show(sites, false); show(ans, false); show(miss, false); show(why, false);
    niche.textContent = s.n; state.textContent = '';
    intensity = 0.12;
    await type(qt, s.q);
    await wait(900);
    // голос ИИ
    intensity = 0.55; state.textContent = '· · ·';
    for (var k = 0; k < s.v.length; k++) { await decode(line(voice, 'hs-v'), s.v[k], 1300); await wait(1300); }
    await wait(900);
    // проверка сайтов
    show(voice, false); show(sites, true); state.textContent = T.think;
    for (k = 0; k < s.st.length; k++) {
      var st = s.st[k], row = line(sites, 'hs-site');
      row.innerHTML = '<span class="hs-dom">' + s.d[k] + '</span><span class="hs-star">★ ' + st[1] + '</span><span class="hs-tag"></span>';
      await wait(350);
      row.classList.add('scan');
      await wait(650);
      var tag = row.querySelector('.hs-tag'), good = st[0] === 'ok' || st[0] === 'faq';
      tag.textContent = (good ? '✓ ' : '✕ ') + T.tags[st[0]]; tag.className = 'hs-tag ' + (good ? 'g' : 'b');
      await wait(500);
    }
    await wait(1500);
    // человеческий ответ
    intensity = 0.2; show(sites, false); show(ans, true); state.textContent = T.ans;
    for (k = 0; k < s.a.length; k++) { await decode(line(ans, k ? 'hs-a' : 'hs-a hs-a0'), s.a[k], 900); await wait(500); }
    await wait(1400);
    mt.textContent = s.m; miss.classList.toggle('pos', !!s.p); show(miss, true);
    await wait(2200);
    why.textContent = s.p ? T.whyp : T.why; show(why, true);
    await wait(7500);
  }

  var visible = true;
  if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { visible = e[0].isIntersecting; }).observe(stage);

  if (reduce) {
    var s = T.s[1]; niche.textContent = s.n; qt.textContent = s.q;
    show(ans, true); s.a.forEach(function (t, k) { line(ans, k ? 'hs-a' : 'hs-a hs-a0').textContent = t; });
    mt.textContent = s.m; show(miss, true); why.textContent = T.why; show(why, true);
    return;
  }
  size(); window.addEventListener('resize', size);
  (function loop() { if (visible) rain(); requestAnimationFrame(loop); })();
  (async function run() { var i = 0; for (;;) { await waitVisible(); await play(i); i = (i + 1) % T.s.length; } })();
})();
