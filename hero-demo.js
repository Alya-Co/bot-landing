/* Tinker — живой пример работы бота в первом экране (RU / ES / EN).
   Проигрывает переписку клиента с ботом и показывает, куда уходит заявка. */
(function () {
  'use strict';
  var root = document.getElementById('hx-stage');
  if (!root) return;
  var msgs = root.querySelector('.hx-msgs');
  var toasts = root.querySelector('.hx-toasts');
  var clock = root.querySelector('.hx-clock');
  var bizName = root.querySelector('.hx-biz');
  var bizAva = root.querySelector('.hx-ava');

  var IC = {
    sheet: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="3" fill="#1E9E5A"/><path d="M7 8h10M7 12h10M7 16h10M12 8v8" stroke="#fff" stroke-width="1.6"/></svg>',
    tg: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#2AA3E0"/><path d="M6.5 11.6l9.6-3.9c.5-.2.9.1.8.7l-1.6 7.7c-.1.5-.5.7-.9.4l-2.5-1.9-1.2 1.2c-.2.2-.4.2-.5-.1l-.4-2.6 4.6-4.2-5.8 3.4-2.2-.7c-.5-.1-.5-.5.1-.7z" fill="#fff"/></svg>',
    ok: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#A4E606"/><path d="M7.5 12.5l3 3 6-6.5" stroke="#111" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    bell: '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#111"/><path d="M12 6.5a3.5 3.5 0 0 0-3.5 3.5v3l-1.2 2h9.4l-1.2-2v-3A3.5 3.5 0 0 0 12 6.5zM10.8 16.5a1.3 1.3 0 0 0 2.4 0" stroke="#A4E606" stroke-width="1.5" fill="none"/></svg>'
  };

  var S = {
    ru: [
      { biz: 'Салон «Лила»', ava: 'Л', steps: [
        ['clock', '23:47'], ['sep', 'Сегодня · салон закрыт'],
        ['in', 'Добрый вечер! Можно на стрижку завтра?'],
        ['out', 'Добрый вечер! Завтра свободно:', ['11:00', '14:30', '18:00']],
        ['tap', '14:30'],
        ['out', 'Готово! Записала вас на стрижку завтра в 14:30. Напомню за 2 часа.'],
        ['toast', 'sheet', 'Новая запись в таблице', 'Анна · стрижка · завтра 14:30'],
        ['clock', '12:30'], ['sep', 'Завтра · 12:30'],
        ['out', 'Напоминаю: сегодня в 14:30 стрижка. Ждём вас?', ['Да, приду', 'Перенести']],
        ['tap', 'Да, приду'],
        ['toast', 'ok', 'Запись подтверждена', 'Клиент придёт, окно не пропадёт']
      ]},
      { biz: 'Окна «Мар»', ava: 'М', steps: [
        ['clock', '21:10'], ['sep', 'Суббота · офис закрыт'],
        ['in', 'Сколько стоит поменять 3 окна?'],
        ['out', 'Посчитаем! Пришлите фото окон и примерные размеры.'],
        ['photo', '3 окна, примерно 120×140'],
        ['out', 'Спасибо! Мастер подготовит смету к понедельнику. Как к вам обращаться?'],
        ['in', 'Олег'],
        ['toast', 'tg', 'Заявка менеджеру в Telegram', 'Олег · 3 окна · фото и размеры'],
        ['out', 'Олег, заявка уже у мастера. Смету пришлём сюда же.'],
        ['toast', 'sheet', 'Добавлено в CRM', 'Статус: ждёт смету']
      ]}
    ],
    es: [
      { biz: 'Peluquería Lila', ava: 'L', steps: [
        ['clock', '23:47'], ['sep', 'Hoy · peluquería cerrada'],
        ['in', '¡Buenas! ¿Tienes hueco mañana para un corte?'],
        ['out', '¡Buenas noches! Mañana hay hueco a las:', ['11:00', '14:30', '18:00']],
        ['tap', '14:30'],
        ['out', '¡Listo! Te he apuntado mañana a las 14:30. Te aviso 2 horas antes.'],
        ['toast', 'sheet', 'Nueva cita en la hoja', 'Ana · corte · mañana 14:30'],
        ['clock', '12:30'], ['sep', 'Mañana · 12:30'],
        ['out', 'Te recuerdo: hoy a las 14:30 tienes corte. ¿Vienes?', ['Sí, voy', 'Cambiar hora']],
        ['tap', 'Sí, voy'],
        ['toast', 'ok', 'Cita confirmada', 'La clienta viene, el hueco no se pierde']
      ]},
      { biz: 'Ventanas Mar', ava: 'M', steps: [
        ['clock', '21:10'], ['sep', 'Sábado · oficina cerrada'],
        ['in', '¿Cuánto cuesta cambiar 3 ventanas?'],
        ['out', '¡Te lo calculamos! Mándanos una foto de las ventanas y las medidas aproximadas.'],
        ['photo', '3 ventanas, unos 120×140'],
        ['out', '¡Gracias! El técnico te prepara el presupuesto para el lunes. ¿Cómo te llamas?'],
        ['in', 'Óscar'],
        ['toast', 'tg', 'Solicitud al gestor en Telegram', 'Óscar · 3 ventanas · fotos y medidas'],
        ['out', 'Óscar, tu solicitud ya está con el técnico. Te mandamos el presupuesto por aquí.'],
        ['toast', 'sheet', 'Añadido al CRM', 'Estado: pendiente de presupuesto']
      ]}
    ],
    en: [
      { biz: 'Lila Hair Studio', ava: 'L', steps: [
        ['clock', '23:47'], ['sep', 'Today · salon closed'],
        ['in', 'Hi! Can I book a haircut tomorrow?'],
        ['out', 'Good evening! Tomorrow we have:', ['11:00', '14:30', '18:00']],
        ['tap', '14:30'],
        ['out', 'Done! You’re booked for a haircut tomorrow at 14:30. I’ll remind you 2 hours before.'],
        ['toast', 'sheet', 'New booking in your sheet', 'Anna · haircut · tomorrow 14:30'],
        ['clock', '12:30'], ['sep', 'Tomorrow · 12:30'],
        ['out', 'Reminder: your haircut is today at 14:30. See you there?', ['Yes, I’ll come', 'Reschedule']],
        ['tap', 'Yes, I’ll come'],
        ['toast', 'ok', 'Booking confirmed', 'The client is coming, the slot isn’t wasted']
      ]},
      { biz: 'Mar Windows', ava: 'M', steps: [
        ['clock', '21:10'], ['sep', 'Saturday · office closed'],
        ['in', 'How much to replace 3 windows?'],
        ['out', 'Let’s work it out! Send a photo of the windows and rough sizes.'],
        ['photo', '3 windows, about 120×140'],
        ['out', 'Thanks! The fitter will prepare a quote by Monday. What’s your name?'],
        ['in', 'Oliver'],
        ['toast', 'tg', 'Lead sent to manager on Telegram', 'Oliver · 3 windows · photos and sizes'],
        ['out', 'Oliver, your request is with the fitter. We’ll send the quote here.'],
        ['toast', 'sheet', 'Added to CRM', 'Status: waiting for quote']
      ]}
    ]
  };
  var lang = (document.documentElement.lang || 'ru').slice(0, 2);
  var scen = S[lang] || S.ru;

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var visible = true, timer = null, si = 0, step = 0, waiting = null;

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }
  function scroll() { msgs.scrollTop = msgs.scrollHeight; }
  function add(node) { msgs.appendChild(node); requestAnimationFrame(function () { node.classList.add('in'); scroll(); }); }

  function bubble(kind, text, chips) {
    var b = el('div', 'hx-b ' + (kind === 'in' ? 'hx-me' : 'hx-bot'), esc(text));
    if (chips) {
      var row = el('div', 'hx-chips');
      chips.forEach(function (c) { var ch = el('span', 'hx-chip', esc(c)); ch.setAttribute('data-v', c); row.appendChild(ch); });
      b.appendChild(row);
    }
    return b;
  }
  function toast(ic, title, body) {
    var t = el('div', 'hx-toast', '<span class="hx-ti">' + IC[ic] + '</span><span><b>' + esc(title) + '</b><small>' + esc(body) + '</small></span>');
    toasts.appendChild(t);
    while (toasts.children.length > 2) toasts.removeChild(toasts.firstChild);
    requestAnimationFrame(function () { t.classList.add('in'); });
  }

  function run(s, instant) {
    var k = s[0];
    if (k === 'clock') { clock.textContent = s[1]; return 0; }
    if (k === 'sep') { add(el('div', 'hx-sep', esc(s[1]))); return 500; }
    if (k === 'in') { add(bubble('in', s[1])); return 1300; }
    if (k === 'photo') { var p = bubble('in', s[1]); p.insertBefore(el('span', 'hx-photo', '<i></i><i></i><i></i>'), p.firstChild); add(p); return 1400; }
    if (k === 'out') {
      if (instant) { add(bubble('out', s[1], s[2])); return 0; }
      var ty = el('div', 'hx-b hx-bot hx-typing', '<i></i><i></i><i></i>'); add(ty);
      waiting = setTimeout(function () { ty.remove(); add(bubble('out', s[1], s[2])); }, 900);
      return 900 + 1400 + (s[2] ? 300 : 0);
    }
    if (k === 'tap') {
      var chips = msgs.querySelectorAll('.hx-chip');
      for (var i = chips.length - 1; i >= 0; i--) if (chips[i].getAttribute('data-v') === s[1]) { chips[i].classList.add('on'); break; }
      if (instant) { add(bubble('in', s[1])); return 0; }
      waiting = setTimeout(function () { add(bubble('in', s[1])); }, 450);
      return 1400;
    }
    if (k === 'toast') { toast(s[1], s[2], s[3]); return 1900; }
    return 0;
  }

  function reset() {
    msgs.innerHTML = ''; toasts.innerHTML = '';
    bizName.textContent = scen[si].biz; bizAva.textContent = scen[si].ava;
    var c0 = scen[si].steps.filter(function (x) { return x[0] === 'clock'; })[0]; if (c0) clock.textContent = c0[1];
  }
  function tick() {
    timer = null;
    if (!visible) return;
    var sc = scen[si];
    if (step >= sc.steps.length) {
      step = 0; si = (si + 1) % scen.length;
      root.classList.add('fade');
      timer = setTimeout(function () { reset(); root.classList.remove('fade'); timer = setTimeout(tick, 600); }, 2600);
      return;
    }
    var d = run(sc.steps[step++], false);
    timer = setTimeout(tick, d);
  }

  reset();
  if (reduce) { scen[0].steps.forEach(function (s) { run(s, true); }); return; }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) {
      visible = es[0].isIntersecting;
      if (visible && !timer) timer = setTimeout(tick, 300);
    }).observe(root);
  } else { timer = setTimeout(tick, 600); }
})();
