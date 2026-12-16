/*!
MIT License

Copyright (c) 2026 BMI Calculator contributors

Permission is hereby granted, free of charge, to any person obtaining a copy of
this software and associated documentation files (the "Software"), to deal in
the Software without restriction, including without limitation the rights to
use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of
the Software, and to permit persons to whom the Software is furnished to do so,
subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS
FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

*/
(() => {
"use strict";
const TEMPLATE = "<style>:host{display:block;color:#112949;--blue:#1856db;font:16px/1.45 \"Segoe UI\",Arial,sans-serif;container-type:inline-size}\n*{box-sizing:border-box}\n[hidden]{display:none!important}\n.layout{display:grid;grid-template-columns:1fr 1.05fr;gap:18px}\n.inputs,.output,.below{border-radius:24px;min-width:0}\n.inputs,.below{background:#fff;border:1px solid #dfe6f2}\n.inputs,.output{padding:30px 34px}\n.row{display:flex;align-items:center;justify-content:space-between}\n.heading{margin-bottom:20px}\nh2,p,fieldset,legend{margin:0;padding:0;border:0}\nh2{font-size:23px;line-height:1.2;letter-spacing:-.7px;font-weight:700}\nlegend,.measure label{font-weight:600}\nlegend{margin-bottom:9px}\nfieldset{min-width:0}\nbutton,input{font:inherit;color:inherit;cursor:pointer;background:none;border:0;padding:0}\nbutton{color:var(--blue)}\nbutton:disabled{opacity:.42;cursor:default}\nbutton:hover:not(:disabled),a:hover{text-decoration:underline}\nbutton:focus-visible,summary:focus-visible,input:focus-visible,a:focus-visible,.switch input:focus-visible+span{outline:3px solid #fdad41;outline-offset:2px}\nsvg:not(#dial){width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;flex:none}\n#reset,.privacy,summary{display:flex;align-items:center;gap:7px}\n#reset{font-size:14px;font-weight:600;min-height:36px}\n.switch{background:#f0f4fb;display:flex;padding:4px;border-radius:13px;font-size:15px;font-weight:600;color:#526780}\n.switch label{flex:1;position:relative;cursor:pointer}\n.switch input{opacity:0;position:absolute;inset:0;width:100%;height:100%;margin:0}\n.switch span{display:block;text-align:center;padding:10px 0;border-radius:10px}\n.switch input:checked+span{background:white;color:var(--blue);box-shadow:0 2px 6px #0e35721c}\n.measure{margin-top:24px}\n.stepper{display:grid;grid-template-columns:42px minmax(0,1fr) 42px;align-items:center;border:1px solid #d8e2f0;border-radius:14px;padding:3px;width:202px;max-width:calc(100% - 52px)}\n.stepper .reading{display:flex;align-items:baseline;justify-content:center;gap:5px;min-width:0;cursor:text;line-height:1.2}\n.stepper input{width:calc(var(--digits,3ch) + 2px);min-width:0;max-width:calc(100% - 26px);font-size:20px;text-align:center;font-weight:650;cursor:text;font-variant-numeric:tabular-nums}\n.stepper span{color:#516986;font-size:15px;font-weight:500;min-width:0}\n.stepper button{width:42px;height:42px;display:grid;place-items:center;background:#eff5ff;border-radius:10px;touch-action:manipulation}\n.stepper button svg{display:block;width:18px;height:18px;stroke-width:2}\n.stepper button:hover:not(:disabled){background:#e2edff}\n.stepper button:active:not(:disabled){background:#d3e4ff}\n.stepper:focus-within{border-color:var(--blue)}\n.stepper:has([aria-invalid=true]){border-color:#b83137}\n[role=alert]{color:#a12729;font-size:14px}\ninput[type=range]{appearance:none;display:block;width:100%;margin:9px 0 0;height:32px;background:linear-gradient(to right,var(--blue) var(--pos),#e3eaf5 var(--pos)) center/100% 6px no-repeat}\ninput[type=range]::-webkit-slider-thumb{appearance:none;background:white;width:22px;height:22px;border-radius:50%;border:5px solid var(--blue);box-shadow:0 2px 6px #06358038}\ninput[type=range]::-moz-range-thumb{background:white;width:13px;height:13px;border-radius:50%;border:5px solid var(--blue)}\n.ends,.privacy,.notice{font-size:13px;color:#526983}\n.privacy{padding-top:21px;margin-top:22px;border-top:1px solid #e4e9f1}\n.output{text-align:center;background:radial-gradient(ellipse at 82% 0%,#397bfa 0%,transparent 65%),linear-gradient(150deg,#195beb,#1038aa);color:white;display:flex;align-items:center;flex-direction:column;justify-content:center;position:relative;overflow:hidden}\n.output:before{content:\"\";position:absolute;inset:0;background:radial-gradient(#ffffff44 1px,transparent 1.2px) 0 0/19px 19px;mask-image:linear-gradient(#0005, transparent 70%);pointer-events:none}\n.graph{position:relative;width:min(100%,376px);container-type:inline-size}\n#dial{display:block;width:100%}\n.inactive g{filter:grayscale(1);opacity:.45}\n.inactive #pin{display:none}\n.value{position:absolute;bottom:2%;left:0;width:100%;display:grid;line-height:1.1;justify-items:center}\n#label,.value small{font-size:clamp(12px,4cqw,16px);color:#e2edff;font-weight:500}\n#score{font-weight:700;letter-spacing:-.055em;font-size:18cqw;line-height:1.12;font-variant-numeric:tabular-nums;margin:1.4cqw 0 1cqw}\n#score.compact{font-size:14cqw}\n#status{margin-top:22px;font-size:clamp(21px,3cqw,27px);text-wrap:balance}\n#verdict{margin:12px 0 20px;max-width:39ch;line-height:1.5;color:#edf5ff;text-wrap:pretty}\n#article{color:white;font-size:14px;text-decoration:underline;text-underline-offset:4px;text-decoration-color:#afcaff;padding:5px}\n.below{margin-top:18px;border-radius:18px}\ndetails+details{border-top:1px solid #e4ebf6}\nsummary{cursor:pointer;min-height:62px;padding:15px 25px;list-style:none;font-weight:600;gap:12px}\nsummary::-webkit-details-marker{display:none}\nsummary svg{color:var(--blue)}\nsummary:after{content:'';margin-left:auto;width:8px;height:8px;border:solid #40679a;border-width:0 2px 2px 0;transform:rotate(45deg);flex:none}\ndetails[open] summary:after{transform:rotate(225deg)}\n.body{padding:0 24px 20px;font-size:15px;color:#364f70}\n.body p{margin:10px 0}\n#formula{font-weight:600}\na{color:var(--blue);text-underline-offset:3px}\nli{margin:6px 0}\ntable{width:100%;border-collapse:collapse;font-size:15px;text-align:left}\nth,td{padding:10px 8px;border-bottom:1px solid #e8edf5}\nth{font-weight:600}\ntd{font-variant-numeric:tabular-nums}\n[aria-current]{background:#e8f1ff;color:#113eae;font-weight:700}\ni{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:8px}\n.notice{text-align:center;margin:18px auto 0}\n@container(max-width:840px){.inputs,.output{padding:22px}.layout{gap:12px}.privacy{font-size:12px}}\n@container(max-width:690px){.layout{grid-template-columns:1fr}.inputs,.output{border-radius:18px;padding:20px}.graph{max-width:310px}.measure{margin-top:15px}.privacy{margin-top:14px;padding-top:14px}.heading{margin-bottom:10px}summary{padding:16px;font-size:15px}.body{padding:0 12px 12px;font-size:14px}.below{margin-top:12px}#verdict{font-size:15px;margin:10px 0}#status{margin-top:16px}table{font-size:13px}th,td{padding:8px 4px}i{display:none}h2{font-size:21px}.switch{font-size:14px}}\n@container(max-width:350px){.inputs,.output{padding:15px}.switch{font-size:13px}h2{font-size:18px}.stepper input{font-size:17px}table{font-size:12px}th{overflow-wrap:anywhere;max-width:106px}#reset{font-size:12px}summary{font-size:14px}}\n@container(max-width:420px){\n  tbody tr{display:grid;grid-template-columns:1fr 1.15fr;padding:9px 5px;border-bottom:1px solid #e8edf5}\n  thead{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}\n  tbody th,tbody td{max-width:none;padding:2px 3px;border:0;font-size:13px}\n  tbody th{grid-column:1 / -1;font-size:14px}\n  tbody td:before{display:block;color:#546780;font-size:12px;font-weight:400;content:\"ИМТ\"}\n  tbody td:last-child:before{content:\"Вес, кг\"}\n}\n@media print{.output{print-color-adjust:exact;-webkit-print-color-adjust:exact}.layout{break-inside:avoid}}\n</style><section class=\"layout\" aria-label=\"Калькулятор ИМТ\">\n  <div class=\"inputs\">\n    <div class=\"row heading\">\n      <h2>Ваши данные</h2>\n      <button id=\"reset\" type=\"button\"><svg viewBox=\"0 0 24 24\"><path d=\"M3 4v6h6M3.5 10a9 9 0 1 1 1 8\"/></svg>Сбросить</button>\n    </div>\n    <fieldset>\n      <legend>Возраст</legend>\n      <div class=\"switch\">\n        <label><input type=\"radio\" name=\"age\" value=\"adult\" checked><span>18 лет и старше</span></label>\n        <label><input type=\"radio\" name=\"age\" value=\"minor\"><span>До 18 лет</span></label>\n      </div>\n    </fieldset>\n    <div id=\"fields\"></div>\n    <p class=\"privacy\"><svg viewBox=\"0 0 24 24\"><rect x=\"5\" y=\"10\" width=\"14\" height=\"11\" rx=\"3\"/><path d=\"M8 10V7a4 4 0 1 1 8 0v3M12 14v3\"/></svg>Расчёт на устройстве, без отправки данных</p>\n  </div>\n  <div class=\"output\" aria-live=\"polite\" aria-atomic=\"true\">\n    <div class=\"graph\">\n      <svg viewBox=\"0 0 360 186\" id=\"dial\" aria-hidden=\"true\"></svg>\n      <div class=\"value\"><span id=\"label\">Ваш ИМТ</span><strong id=\"score\">—</strong><small>кг/м²</small></div>\n    </div>\n    <h2 id=\"status\"></h2>\n    <p id=\"verdict\"></p>\n    <a id=\"article\" target=\"_blank\" rel=\"noopener noreferrer\"></a>\n  </div>\n</section>\n<div class=\"below\">\n  <details id=\"ranges\">\n    <summary><svg viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><path d=\"M3 10h18M3 15h18M10 10v10\"/></svg><span id=\"caption\">Таблица ИМТ</span></summary>\n    <div class=\"body\">\n      <table><thead><tr><th>Оценка</th><th>ИМТ</th><th>Вес, кг</th></tr></thead><tbody></tbody></table>\n      <p>В столбце «Вес» обе границы каждого диапазона включены. Шаг расчёта — 0,01 кг. Пограничную строку показываем отдельно для ИМТ строго между 19,4 и 19,5. Таблица не содержит рекомендаций по изменению веса.</p>\n    </div>\n  </details>\n  <details>\n    <summary><svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 11v5M12 7.5v.5\"/></svg>Как считаем и на что опираемся</summary>\n    <div class=\"body\">\n      <p id=\"formula\"></p>\n      <p>Для сравнения берём точный результат. Если после округления число совпадает с порогом, знаки «&lt;» или «&gt;» показывают, с какой стороны от него находится ИМТ.</p>\n      <p>Оценка для совершеннолетних призывников по графе I Расписания болезней. Пороги пониженного питания и недостаточности питания взяты из статьи 13. Степени ожирения указаны по клиническим рекомендациям. ИМТ не учитывает состав тела, в том числе долю мышечной массы.</p>\n      <ul>\n        <li><a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://www.consultant.ru/document/cons_doc_LAW_149096/2c77bb6a026f4c82f6c03500bc2e6c6d94c79267/\">Статья 13. Расстройства питания</a></li>\n        <li><a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://www.consultant.ru/document/cons_doc_LAW_149096/debcd0237379d677b19b3e32efad0b3ddc53fc8b/\">Статья 86. Недостаточное физическое развитие</a></li>\n        <li><a target=\"_blank\" rel=\"noopener noreferrer\" href=\"https://rulaws.ru/acts/Klinicheskie-rekomendatsii-solt-buejghfj/\">Клинические рекомендации «Ожирение», таблица 1</a></li>\n      </ul>\n      <p>Нормативы сверены 16 декабря 2026 года. <a target=\"_blank\" rel=\"noopener noreferrer nofollow\" href=\"https://voennikru.ru/imt-i-armiya#norma\" id=\"more\">Разбор для призывников на ВОЕННИК.РУ</a></p>\n    </div>\n  </details>\n</div>\n<p class=\"notice\">Результат справочный. Калькулятор не ставит диагноз и не заменяет медицинское освидетельствование.</p>\n";
// Inputs are in centimetres and kilograms. Compare before rounding for display.
const bands = [
  [18.5, 'Недостаточность питания', 'Направляют на обследование. Если причин снижения веса не выявят, по пункту «д» возможна категория «Б-3». При заболевании учитывают его критерии.'],
  [19.5, 'Пониженное питание', 'По пункту «д» статьи 13 предусмотрена категория «Б-3». Это означает годность с незначительными ограничениями.'],
  [25, 'Нормальная масса тела', 'По этому значению ИМТ оснований для ограничений по весу нет. Итоговая категория зависит и от других показателей здоровья.'],
  [30, 'Избыточная масса тела', 'Индекс ниже порога ожирения. По одному этому показателю оснований для освобождения от призыва нет.'],
  [35, 'Ожирение I степени', 'При подтверждённом алиментарном ожирении I степени по пункту «е» статьи 13 предусмотрена категория «А-2».'],
  [40, 'Ожирение II степени', 'При подтверждённом алиментарном ожирении II степени по пункту «д» статьи 13 предусмотрена категория «Б-3».'],
  [Infinity, 'Ожирение III степени', 'При впервые выявленном алиментарном ожирении III степени — «Г» на 6 месяцев. Решение могут повторить. При безуспешном лечении возможна «В», при определённых осложнениях с нарушением функций — «Д».']
];
const limits = { height: [100, 250], weight: [20, 350] };
function parseMeasure(raw, key) {
  const clean = String(raw).trim().replace(',', '.');
  if (!/^\d{1,3}(?:\.\d{1,2})?$/.test(clean)) return null;
  const n = Number(clean);
  const [min, max] = limits[key];
  return n >= min && n <= max ? n : null;
}
function calculate(height, weight, adult) {
  const h = parseMeasure(height, 'height'), w = parseMeasure(weight, 'weight');
  if (h === null || w === null || typeof adult !== 'boolean') return null;
  // Integer arithmetic in hundredths avoids floating-point errors at exact limits.
  const numerator = Math.round(w * 100) * 1000000;
  const denominator = Math.round(h * 100) ** 2;
  const bmi = numerator / denominator;
  const special = adult && (h < 150 || w < 45);
  const gap = adult && numerator * 10 > denominator * 194 && numerator * 10 < denominator * 195;
  const band = !adult || gap ? -1 : bands.findIndex(([end]) => numerator < end * denominator);
  let title, note;
  if (!adult) {
    title = 'До 18 лет';
    note = 'Для подростков применяют региональные стандарты физического развития. По взрослой шкале оценить годность нельзя.';
  } else if (gap) {
    title = 'Пограничное значение';
    note = 'Точное значение выше 19,4 и ниже 19,5. В статье 13 верхний предел пониженного питания указан как 19,4 включительно. Уточните оценку у врача.';
  } else {
    [, title, note] = bands[band];
  }
  if (special) {
    note = 'При весе менее 45 кг или росте менее 150 см требуется обследование у эндокринолога. При первом выявлении по статье 86 предусмотрена «Г» на 12 месяцев, при сохранении недостаточного физического развития — «В».';
  }
  const rounded = (Math.floor((numerator * 200 + denominator) / (denominator * 2)) / 100).toFixed(2);
  const crossing = [18.5, 19.4, 19.5, 25, 30, 35, 40].find(t => +rounded === t && bmi !== t);
  const display = crossing && adult ? (bmi < crossing ? '< ' : '> ') + rounded : rounded;
  return { h, w, bmi, display: display.replace('.', ','), adult, special, gap, band, title, note };
}
// Inclusive limits in 0.01 kg. Height is measured in 0.01 cm and BMI in tenths.
// All products are exact integers below Number.MAX_SAFE_INTEGER.
function weightRanges(height) {
  const h = parseMeasure(height, 'height');
  if (h === null) return null;
  const square = Math.round(h * 100) ** 2;
  const first = tenths => Math.ceil(tenths * square / 10000000);
  const last = tenths => Math.floor(tenths * square / 10000000);
  const starts = [185, 195, 250, 300, 350, 400].map(first);
  const endLow = last(194);
  return [
    {band:0, min:null, max:starts[0]-1},
    {band:1, min:starts[0], max:endLow},
    {band:-1, min:endLow+1, max:starts[1]-1},
    ...starts.slice(1).map((min, i) => ({
      band:i+2, min, max:starts[i+2] === undefined ? null : starts[i+2]-1
    }))
  ];
}
if (typeof module !== 'undefined' && module.exports) module.exports = { calculate, parseMeasure, bands, weightRanges };

class ConscriptionBMI extends HTMLElement {
  connectedCallback() {
    if (this.shadowRoot) return;
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = TEMPLATE;
    const $ = sel => root.querySelector(sel);
    if (this.hasAttribute('unbranded')) $('#more').remove();
    const defaults = { height: 180, weight: 72 };
    const number = n => String(n).replace('.', ',');
    const fields = Object.keys(defaults);
    for (const key of fields) {
      const [min, max] = limits[key];
      const [title, unit] = key === 'height' ? ['Рост', 'см'] : ['Вес', 'кг'];
      $('#fields').insertAdjacentHTML('beforeend', `
        <div class="measure">
          <div class="row"><label for="${key}">${title}</label>
            <div class="stepper">
              <button type="button" aria-label="Уменьшить ${title.toLowerCase()}" data-step="-1"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10H17"/></svg></button>
              <label class="reading">
                <input id="${key}" aria-label="${title}, ${unit}" aria-describedby="${key}-error" type="text" inputmode="decimal" autocomplete="off" value="${defaults[key]}" maxlength="8">
                <span>${unit}</span>
              </label>
              <button type="button" aria-label="Увеличить ${title.toLowerCase()}" data-step="1"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10H17M10 3V17"/></svg></button>
            </div>
          </div>
          <input type="range" id="${key}-slider" aria-label="${title}, ползунок в ${unit}" min="${min}" max="${max}" step="0.1" value="${defaults[key]}">
          <div class="row ends"><span>${min} ${unit}</span><span>${max} ${unit}</span></div>
          <p role="alert" id="${key}-error" hidden>Введите число от ${min} до ${max} ${unit}, до двух знаков после запятой.</p>
        </div>`);
      const input = $('#' + key), slider = $('#' + key + '-slider');
      const set = n => {
        input.value = number(Math.min(max, Math.max(min, Math.round(n * 100) / 100)));
        render();
      };
      input.addEventListener('input', render);
      input.addEventListener('focus', () => input.select());
      input.addEventListener('keydown', e => {
        if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
          e.preventDefault();
          set((parseMeasure(input.value, key) ?? defaults[key]) + (e.key === 'ArrowUp' ? 1 : -1));
        }
      });
      slider.addEventListener('input', () => set(+slider.value));
      for (const button of input.closest('.stepper').querySelectorAll('button')) {
        button.onclick = () => set((parseMeasure(input.value, key) ?? defaults[key]) + Number(button.dataset.step));
      }
    }
    const colors = ['#89caff','#b5ddff','#52ecc5','#f8e179','#ffb769','#ff906c','#ff7488'];
    const stops = [12,18.5,19.5,25,30,35,40,46];
    const angles = [0,29,39,75,105,131,156,180];
    const point = (angle, radius) => {
      const a = angle * Math.PI / 180;
      return [180 - radius * Math.cos(a), 166 - radius * Math.sin(a)];
    };
    const arc = (a,b) => 'M' + point(a,144) + ' A144 144 0 0 1 ' + point(b,144);
    let drawing = '';
    for (let i=0; i<=60; i++) {
      drawing += '<path stroke="white" opacity=".45" d="M' + point(i*3,123) + 'L' + point(i*3, i%5 ? 119 : 114) + '"/>';
    }
    colors.forEach((c,i) => {
      drawing += '<path stroke-width="15" stroke="' + c + '" d="'+arc(angles[i]+.65,angles[i+1]-.65)+'"/>';
    });
    $('#dial').innerHTML = '<g fill="none">'+drawing+'</g><circle id="pin" r="10" stroke="#fff" stroke-width="5" fill="#122d65"/>';
    function render() {
      const adult = $('[value=adult]').checked;
      for (const key of fields) {
        const input = $('#' + key), slider = $('#' + key + '-slider');
        const n = parseMeasure(input.value, key);
        const [min, max] = limits[key];
        $('#' + key + '-error').hidden = n !== null;
        input.setAttribute('aria-invalid', String(n === null));
        if (n !== null) slider.value = n;
        slider.style.setProperty('--pos', ((slider.value-min)/(max-min)*100)+'%');
        input.style.setProperty('--digits', Math.max(1,input.value.replace(/[.,]/g,'').length) + (/[.,]/.test(input.value) ? .52 : 0) + 'ch');
        const stepper = input.closest('.stepper');
        stepper.firstElementChild.disabled = n === min;
        stepper.lastElementChild.disabled = n === max;
      }
      const result = calculate($('#height').value, $('#weight').value, adult);
      const show = !!result && adult;
      $('#ranges').hidden = !show;
      $('#dial').classList.toggle('inactive', !show);
      $('#score').textContent = result ? result.display : '—';
      $('#score').classList.toggle('compact', !!result && result.display.length > 5);
      $('#label').textContent = result && result.h === 180 && result.w === 72 ? 'Пример расчёта' : 'Ваш ИМТ';
      $('#status').textContent = result ? result.title : 'Проверьте данные';
      $('#verdict').textContent = result ? result.note : 'Укажите рост и вес в допустимых пределах, чтобы увидеть результат.';
      $('#article').hidden = !result;
      $('#formula').textContent = 'ИМТ = вес в килограммах / рост в метрах².';
      if (!result) return;
      const {bmi, w, h, band, special} = result;
      const m = h / 100;
      $('#formula').textContent += ' Для ваших данных ' + number(w) + ' / ' + number(m) + '² ≈ ' + number(+bmi.toFixed(5)) + ' кг/м².';
      const article = special ? 86 : 13;
      $('#article').textContent = 'Статья ' + article + ' Расписания болезней ↗';
      $('#article').href = root.querySelectorAll('li a')[special ? 1 : 0].href;
      if (!show) return;
      const value = Math.max(12, Math.min(46, bmi));
      const j = stops.findIndex((t,i) => i>0 && value <= t);
      const angle = angles[j-1] + (angles[j]-angles[j-1])*(value-stops[j-1])/(stops[j]-stops[j-1]);
      const [x,y] = point(angle,144);
      $('#pin').setAttribute('cx',x);
      $('#pin').setAttribute('cy',y);
      $('#caption').textContent = 'Таблица ИМТ для роста ' + number(h) + ' см';
      const kg = units => number((units / 100).toFixed(2));
      const bmiRanges = ['&lt; 18,5', '18,5–19,4', '19,5 – &lt;25', '25 – &lt;30', '30 – &lt;35', '35 – &lt;40', '≥ 40'];
      $('tbody').innerHTML = weightRanges(h).map(({band:i, min, max}) => {
        const weight = min === null ? '≤ '+kg(max) : max === null ? '≥ '+kg(min) : kg(min)+'–'+kg(max);
        const name = i === -1 ? 'Пограничное значение' : bands[i][1];
        const interval = i === -1 ? '19,4 &lt; ИМТ &lt; 19,5' : bmiRanges[i];
        return '<tr'+ (band === i ? ' aria-current="true"' : '') + '><th scope="row"><i style="background:'+(colors[i] || '#a3afbf')+'"></i>'+name+'</th><td>'+interval+'</td><td>'+weight+'</td></tr>';
      }).join('');
    }
    root.querySelectorAll('[name=age]').forEach(radio => radio.onchange = render);
    $('#reset').onclick = () => {
      fields.forEach(key => $('#' + key).value = defaults[key]);
      $('[value=adult]').checked = true;
      render();
    };
    render();
  }
}
if (!customElements.get('conscription-bmi')) customElements.define('conscription-bmi', ConscriptionBMI);

})();