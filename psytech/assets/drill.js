/* Тренажёры курса. Разметка:
   <div class="drill" data-drill>
     <div class="q" data-answer="Запрос">
       <p class="prompt">…</p>
       <div class="choices" [data-shuffle]><button class="choice" data-choice="Жалоба">Жалоба</button>…</div>
       <div class="feedback" data-why="Запрос">объяснение</div>   (одно на вопрос или по одному на вариант)
     </div>
     <p class="score" data-score></p>
   </div>
   Кнопка вспоминания: <button class="reveal-btn" data-reveal="id">…</button> + <div class="reveal-body" id="id">…</div>
*/
(function () {
  function shuffle(container) {
    var items = Array.prototype.slice.call(container.children);
    for (var i = items.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = items[i]; items[i] = items[j]; items[j] = t;
    }
    items.forEach(function (el) { container.appendChild(el); });
  }

  function setupDrill(drill) {
    var questions = drill.querySelectorAll('.q');
    var scoreEl = drill.querySelector('[data-score]');
    var answered = 0, right = 0;

    function renderScore() {
      if (!scoreEl) return;
      if (answered === questions.length) {
        scoreEl.textContent = 'Итог: ' + right + ' из ' + questions.length +
          (right === questions.length ? ' — чисто.' : '. Ошибки — это нормально: именно они и запоминаются.');
      } else {
        scoreEl.textContent = 'Отвечено ' + answered + ' из ' + questions.length;
      }
    }

    Array.prototype.forEach.call(questions, function (q) {
      var answer = q.getAttribute('data-answer');
      var choices = q.querySelector('.choices');
      if (choices && choices.hasAttribute('data-shuffle')) shuffle(choices);

      Array.prototype.forEach.call(q.querySelectorAll('.choice'), function (btn) {
        btn.addEventListener('click', function () {
          if (q.getAttribute('data-done')) return;
          q.setAttribute('data-done', '1');
          var picked = btn.getAttribute('data-choice');
          var ok = picked === answer;
          answered += 1; if (ok) right += 1;

          Array.prototype.forEach.call(q.querySelectorAll('.choice'), function (b) {
            b.disabled = true;
            if (b.getAttribute('data-choice') === answer) b.classList.add('right');
          });
          if (!ok) btn.classList.add('wrong');

          // Объяснение: сначала под выбранный вариант, иначе общее.
          var fb = q.querySelector('.feedback[data-why="' + picked + '"]') || q.querySelector('.feedback:not([data-why])');
          if (fb) {
            fb.classList.add('show', ok ? 'ok' : 'no');
            var v = document.createElement('span');
            v.className = 'verdict';
            v.textContent = ok ? 'Верно. ' : 'Не совсем. Правильно: ' + answer + '. ';
            fb.insertBefore(v, fb.firstChild);
          }
          renderScore();
        });
      });
    });
    renderScore();
  }

  function setupReveal(btn) {
    var target = document.getElementById(btn.getAttribute('data-reveal'));
    if (!target) return;
    btn.addEventListener('click', function () {
      var open = target.classList.toggle('show');
      btn.textContent = open ? 'Спрятать ответ' : btn.getAttribute('data-label') || 'Показать ответ';
    });
  }

  function init() {
    // Внутри bb страница встраивается в чат; отдельно в браузере — добавляем поля.
    if (window.top === window.self) document.body.classList.add('standalone');
    Array.prototype.forEach.call(document.querySelectorAll('[data-drill]'), setupDrill);
    Array.prototype.forEach.call(document.querySelectorAll('[data-reveal]'), setupReveal);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
