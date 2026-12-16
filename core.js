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
