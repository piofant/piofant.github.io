/* Калькулятор скрининга: распространённость, чувствительность, специфичность и размер выборки →
   таблица 2×2 (TP, FN, FP, TN), PPV и NPV с подстановкой чисел, полоска «настоящие / ложные среди положительных».
   Стили — screening-calc.css (подключать после style.css). Скрипт — в конце body, после drill.js:
     <script src="../../assets/screening-calc.js"></script>
   Разметка (проценты; n — число людей):
     <div class="sc" id="calc" data-screening-calc data-p="10" data-se="90" data-sp="95" data-n="10000"></div>
   Кнопка, которая загружает условия в калькулятор (из текста урока или из объяснения тренажёра):
     <button class="sc-load" data-sc-load data-sc-target="calc" data-p="1" data-se="90" data-sp="95" data-n="10000">Задача: 1%</button>
   Без data-sc-target берётся первый калькулятор на странице; отсутствующие data-* не меняются.
   Счёт без округления, «в среднем», как в лекции: больные = n × p, TP = больные × Se, TN = здоровые × Sp.
   Дробные значения показываются с одним знаком после запятой. */
(function () {
  'use strict';

  var NBSP = ' ';
  var EPS = 1e-9;
  var FIELDS = [
    { key: 'p', label: 'Распространённость', unit: '%', min: 0, max: 100, range: [0, 50, 0.1] },
    { key: 'se', label: 'Чувствительность', unit: '%', min: 0, max: 100, range: [0, 100, 1] },
    { key: 'sp', label: 'Специфичность', unit: '%', min: 0, max: 100, range: [0, 100, 1] },
    { key: 'n', label: 'Размер выборки', unit: 'чел.', min: 1, max: 1000000, integer: true }
  ];
  var DEFAULTS = { p: 10, se: 90, sp: 95, n: 10000 };

  // ---------- числа ----------
  function clean(x) { return Math.round(x * 1e6) / 1e6; }

  function group(intStr) { return intStr.replace(/\B(?=(\d{3})+(?!\d))/g, NBSP); }

  function fmtCount(x) {
    x = clean(x);
    if (Math.abs(x - Math.round(x)) < EPS) return group(String(Math.round(x)));
    var parts = (Math.round(x * 10) / 10).toFixed(1).split('.');
    return group(parts[0]) + ',' + parts[1];
  }

  function fmtPlain(v) { // значение в поле ввода
    return String(clean(v)).replace('.', ',');
  }

  function fmtPct(frac) { // доля → «= 90%» или «≈ 66,7%»
    if (frac === null) return '—';
    var v = frac * 100;
    var r = Math.round(v * 10) / 10;
    var exact = Math.abs(v - r) < 1e-7;
    var txt = (Math.abs(r - Math.round(r)) < EPS ? String(Math.round(r)) : r.toFixed(1)).replace('.', ',');
    return (exact ? '=' : '≈') + NBSP + txt + '%';
  }

  function parse(str) {
    var s = String(str).replace(/\s/g, '').replace(',', '.');
    if (!/^(\d+\.?\d*|\.\d+)$/.test(s)) return NaN;
    return parseFloat(s);
  }

  function compute(v) {
    var p = v.p / 100, se = v.se / 100, sp = v.sp / 100, n = v.n;
    var sick = clean(n * p), healthy = clean(n - sick);
    var tp = clean(sick * se), fn = clean(sick - tp);
    var tn = clean(healthy * sp), fp = clean(healthy - tn);
    var pos = clean(tp + fp), neg = clean(tn + fn);
    return {
      n: n, sick: sick, healthy: healthy, tp: tp, fn: fn, fp: fp, tn: tn, pos: pos, neg: neg,
      se: sick > EPS ? tp / sick : null,
      sp: healthy > EPS ? tn / healthy : null,
      ppv: pos > EPS ? tp / pos : null,
      npv: neg > EPS ? tn / neg : null
    };
  }

  // ---------- DOM ----------
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  var counter = 0;

  function setupCalc(root) {
    counter += 1;
    if (!root.id) root.id = 'sc-' + counter;
    var state = {};
    FIELDS.forEach(function (f) {
      var raw = parse(root.getAttribute('data-' + f.key));
      state[f.key] = isNaN(raw) ? DEFAULTS[f.key] : clamp(f, raw);
    });

    // поля ввода
    var inputsBox = el('div', 'sc-inputs');
    var controls = {};
    FIELDS.forEach(function (f) {
      var id = root.id + '-' + f.key;
      var field = el('div', 'sc-field' + (f.range ? '' : ' sc-norange'));
      var label = el('label', null, f.label + (f.unit === '%' ? ', %' : ''));
      label.htmlFor = id;
      field.appendChild(label);

      var range = null;
      if (f.range) {
        range = el('input');
        range.type = 'range';
        range.min = f.range[0]; range.max = f.range[1]; range.step = f.range[2];
        range.setAttribute('aria-label', f.label + ', ползунок');
        range.tabIndex = -1; // с клавиатуры удобнее поле с числом
        field.appendChild(range);
      }
      var numWrap = el('span', 'sc-num');
      var num = el('input');
      num.type = 'text';
      num.id = id;
      num.inputMode = f.integer ? 'numeric' : 'decimal';
      num.autocomplete = 'off';
      num.spellcheck = false;
      numWrap.appendChild(num);
      numWrap.appendChild(el('span', null, f.unit));
      field.appendChild(numWrap);
      inputsBox.appendChild(field);
      controls[f.key] = { range: range, num: num, f: f };

      if (range) {
        range.addEventListener('input', function () {
          state[f.key] = clamp(f, parseFloat(range.value));
          num.value = f.integer ? group(String(state[f.key])) : fmtPlain(state[f.key]);
          num.removeAttribute('aria-invalid');
          render();
        });
      }
      num.addEventListener('input', function () {
        var v = parse(num.value);
        if (isNaN(v) || v < f.min || v > f.max) { num.setAttribute('aria-invalid', 'true'); return; }
        num.removeAttribute('aria-invalid');
        state[f.key] = clamp(f, v);
        if (range) range.value = state[f.key];
        render();
      });
      num.addEventListener('change', function () { syncInputs(); });
    });
    root.appendChild(inputsBox);

    // таблица 2×2
    var table = el('table', 'sc-table');
    var thead = el('thead');
    var hr = el('tr');
    ['Расстройство', 'Тест +', 'Тест −', 'Всего'].forEach(function (h, i) {
      var th = el('th', i === 0 ? 'sc-corner' : null, h);
      th.scope = 'col';
      hr.appendChild(th);
    });
    thead.appendChild(hr);
    table.appendChild(thead);
    var tbody = el('tbody');
    var cells = {};
    [['Есть', 'tp', 'fn', 'sick'], ['Нет', 'fp', 'tn', 'healthy'], ['Всего', 'pos', 'neg', 'n']].forEach(function (row) {
      var tr = el('tr');
      var th = el('th', null, row[0]);
      th.scope = 'row';
      tr.appendChild(th);
      row.slice(1).forEach(function (key) {
        var isCell = /^(tp|fn|fp|tn)$/.test(key);
        var td = el('td', isCell ? 'sc-' + key : 'sc-sum');
        if (isCell) td.appendChild(el('span', 'sc-tag', key.toUpperCase()));
        var b = el('b');
        td.appendChild(b);
        cells[key] = b;
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    root.appendChild(table);

    // полоска: из положительных — настоящие и ложные
    var cap = el('p', 'sc-bar-cap');
    var bar = el('div', 'sc-bar');
    bar.setAttribute('aria-hidden', 'true');
    var barTp = el('span', 'sc-bar-tp'), barFp = el('span', 'sc-bar-fp');
    bar.appendChild(barTp); bar.appendChild(barFp);
    root.appendChild(cap);
    root.appendChild(bar);

    // метрики
    var list = el('ul', 'sc-metrics');
    list.setAttribute('aria-live', 'polite');
    var metrics = {};
    [['ppv', 'PPV', 'TP / (TP + FP)', '', 'нет положительных'], ['npv', 'NPV', 'TN / (TN + FN)', '', 'нет отрицательных'],
     ['se', 'Чувствительность', 'TP / (TP + FN)', 'sc-check', 'нет больных'],
     ['sp', 'Специфичность', 'TN / (TN + FP)', 'sc-check', 'нет здоровых']
    ].forEach(function (m) {
      var li = el('li', m[3] || null);
      var key = el('span', 'sc-key');
      key.appendChild(el('b', null, m[1]));
      var expr = el('span');
      key.appendChild(expr);
      var val = el('span', 'sc-val');
      li.appendChild(key); li.appendChild(val);
      list.appendChild(li);
      metrics[m[0]] = { expr: expr, val: val, formula: m[2], empty: m[4] };
    });
    root.appendChild(list);

    function syncInputs() {
      FIELDS.forEach(function (f) {
        var c = controls[f.key];
        c.num.value = f.integer ? group(String(state[f.key])) : fmtPlain(state[f.key]);
        c.num.removeAttribute('aria-invalid');
        if (c.range) c.range.value = state[f.key];
      });
    }

    function render() {
      var r = compute(state);
      ['tp', 'fn', 'fp', 'tn', 'sick', 'healthy', 'pos', 'neg', 'n'].forEach(function (k) {
        cells[k].textContent = fmtCount(r[k]);
      });
      var parts = {
        ppv: [r.tp, r.pos], npv: [r.tn, r.neg], se: [r.tp, r.sick], sp: [r.tn, r.healthy]
      };
      Object.keys(metrics).forEach(function (k) {
        var m = metrics[k];
        m.expr.textContent = ' = ' + m.formula + ' = ' + fmtCount(parts[k][0]) + ' / ' + fmtCount(parts[k][1]);
        m.val.textContent = r[k] === null ? m.empty : fmtPct(r[k]);
      });
      if (r.pos > EPS) {
        var share = r.tp / r.pos;
        barTp.style.width = (share * 100) + '%';
        barFp.style.width = ((1 - share) * 100) + '%';
        cap.textContent = 'Положительных ' + fmtCount(r.pos) + ': настоящих ' + fmtCount(r.tp) +
          ', ложных ' + fmtCount(r.fp) + ' (' + fmtPct(1 - share).replace(/^[=≈] /, '') + ').';
      } else {
        barTp.style.width = '0'; barFp.style.width = '0';
        cap.textContent = 'Положительных результатов нет.';
      }
    }

    root.scLoad = function (vals) {
      FIELDS.forEach(function (f) {
        if (vals[f.key] !== undefined && !isNaN(vals[f.key])) state[f.key] = clamp(f, vals[f.key]);
      });
      syncInputs();
      render();
    };

    syncInputs();
    render();
  }

  function clamp(f, v) {
    v = Math.min(f.max, Math.max(f.min, v));
    return f.integer ? Math.round(v) : clean(v);
  }

  function onLoadClick(e) {
    var btn = e.target.closest ? e.target.closest('[data-sc-load]') : null;
    if (!btn) return;
    var targetId = btn.getAttribute('data-sc-target');
    var calc = targetId ? document.getElementById(targetId) : document.querySelector('[data-screening-calc]');
    if (!calc || !calc.scLoad) return;
    var vals = {};
    FIELDS.forEach(function (f) {
      var a = btn.getAttribute('data-' + f.key);
      if (a !== null) vals[f.key] = parse(a);
    });
    calc.scLoad(vals);
    var top = calc.getBoundingClientRect().top;
    if (top < 0 || top > window.innerHeight * 0.6) {
      var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      calc.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    }
    calc.classList.add('sc-flash');
    setTimeout(function () { calc.classList.remove('sc-flash'); }, 700);
  }

  function init() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-screening-calc]'), setupCalc);
    document.addEventListener('click', onLoadClick);
  }

  window.ScreeningCalc = { compute: compute };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
