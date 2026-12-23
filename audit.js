/* Tinker — страница аудита: переключатель «глазами клиента / глазами ИИ», самопроверка, заявка. */
(function () {
  'use strict';
  var L = (document.documentElement.lang || 'ru').slice(0, 2);
  var ENDPOINT = 'https://tinkerbot.experthomespain.workers.dev/lead';
  var WA = document.body.getAttribute('data-wa') || '';
  var T = {
    ru: { r: ['Похоже, всё неплохо', 'Есть риски', 'ИИ вас, скорее всего, не видит'],
          d: ['Но детали проверяются только вручную: формулировки, устройства, гео. Давайте убедимся.', 'Часть сигналов для ИИ не настроена. Такие сайты он называет через раз или ссылается на каталоги.', 'Или видит не так, как вам хотелось бы. Это исправимо, и обычно без нового сайта.'],
          score: 'Сигналов риска', ok: 'Спасибо! Заявка у нас. Напишем вам в течение рабочего дня.', err: 'Не получилось отправить. Напишите нам в WhatsApp — так даже быстрее.',
          need: 'Укажите сайт и контакт', wa: 'Здравствуйте! Хочу бесплатный аудит сайта для ИИ. Мой сайт: ', sending: 'Отправляем…' },
    es: { r: ['Parece que vas bien', 'Hay riesgos', 'Lo más probable es que la IA no te vea'],
          d: ['Pero los detalles solo se comprueban a mano: preguntas, dispositivos, ubicación. Vamos a asegurarnos.', 'Parte de las señales para la IA no están configuradas. A esas webs las nombra a veces sí, a veces no, o manda a directorios.', 'O te ve de una forma que no te gustaría. Tiene arreglo, y normalmente sin hacer una web nueva.'],
          score: 'Señales de riesgo', ok: '¡Gracias! Tenemos tu solicitud. Te escribimos en un día laborable.', err: 'No se pudo enviar. Escríbenos por WhatsApp, es incluso más rápido.',
          need: 'Indica tu web y un contacto', wa: '¡Hola! Quiero la auditoría gratuita de mi web para la IA. Mi web: ', sending: 'Enviando…' },
    en: { r: ['Looks decent', 'There are risks', 'AI most likely can’t see you'],
          d: ['But the details can only be checked by hand: phrasings, devices, locations. Let’s make sure.', 'Some AI signals aren’t set up. Sites like this get named only sometimes, or AI links to directories instead.', 'Or it sees you in a way you wouldn’t like. It’s fixable, usually without a new website.'],
          score: 'Risk signals', ok: 'Thank you! We’ve got your request and will reply within one working day.', err: 'Couldn’t send. Message us on WhatsApp — it’s even faster.',
          need: 'Add your website and a contact', wa: 'Hi! I’d like the free AI audit of my website. My site: ', sending: 'Sending…' }
  }[L] || null;
  if (!T) return;

  /* глазами клиента / глазами ИИ */
  var eyes = document.getElementById('eyes');
  if (eyes) eyes.querySelectorAll('[data-eye]').forEach(function (b) {
    b.addEventListener('click', function () {
      eyes.setAttribute('data-mode', b.getAttribute('data-eye'));
      eyes.querySelectorAll('[data-eye]').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
    });
  });

  /* самопроверка */
  var quiz = document.getElementById('quiz'), scoreNote = '';
  if (quiz) {
    var qs = quiz.querySelectorAll('.qz-q'), res = document.getElementById('qz-res');
    function upd() {
      var sum = 0, n = 0;
      qs.forEach(function (q) { var c = q.querySelector('button[aria-pressed="true"]'); if (c) { n++; sum += +c.getAttribute('data-v'); } });
      if (n < qs.length) { res.hidden = true; return; }
      var max = qs.length * 2, lvl = sum <= 2 ? 0 : sum <= 6 ? 1 : 2;
      res.hidden = false; res.className = 'qz-res l' + lvl;
      res.querySelector('.qz-k').textContent = T.score + ': ' + sum + ' / ' + max;
      res.querySelector('.qz-t').textContent = T.r[lvl];
      res.querySelector('.qz-d').textContent = T.d[lvl];
      res.querySelector('.qz-bar i').style.width = Math.round(sum / max * 100) + '%';
      scoreNote = sum + '/' + max;
    }
    qs.forEach(function (q) {
      q.querySelectorAll('button').forEach(function (b) {
        b.addEventListener('click', function () {
          q.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
          upd();
        });
      });
    });
  }

  /* WhatsApp: текст с сайтом, если он уже введён */
  function waLink(site) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(T.wa + (site || '')); }
  document.querySelectorAll('a[data-wa-link]').forEach(function (a) {
    a.href = waLink('');
    a.addEventListener('click', function () {
      var s = document.querySelector('#lead [name=site]'); a.href = waLink(s && s.value ? s.value : '');
    });
  });

  /* заявка */
  var form = document.getElementById('lead');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements, msg = form.querySelector('.ld-msg'), btn = form.querySelector('button[type=submit]');
    var site = f.site.value.trim(), contact = f.contact.value.trim();
    if (!site || !contact) { msg.textContent = T.need; msg.className = 'ld-msg err'; return; }
    if (f.hp.value) return;
    btn.disabled = true; msg.textContent = T.sending; msg.className = 'ld-msg';
    var biz = 'ИИ-аудит | ' + site + ' | ' + f.niche.value + (scoreNote ? ' | самопроверка ' + scoreNote : '');
    fetch(ENDPOINT, { method: 'POST', headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ lang: L, biz: biz, task: 'other', channel: 'site', contact: contact, page: location.pathname, hp: '' }) })
      .then(function (r) { if (!r.ok) throw 0; form.classList.add('sent'); msg.textContent = T.ok; msg.className = 'ld-msg ok'; if (window.clarity) window.clarity('event', 'audit_lead'); })
      .catch(function () { btn.disabled = false; msg.innerHTML = ''; msg.className = 'ld-msg err'; var a = document.createElement('a'); a.href = waLink(site); a.target = '_blank'; a.rel = 'noopener'; a.textContent = T.err; msg.appendChild(a); });
  });
})();
