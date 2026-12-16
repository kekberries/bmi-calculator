const assert = require('node:assert/strict');
const { calculate, weightRanges } = require('./core.js');
const { test } = require('node:test');
const adult = (h,w) => calculate(h,w,true);

test('161 см — обе стороны каждой границы таблицы', () => {
  const ranges = weightRanges('161,00');
  assert.deepEqual(ranges.map(r => [r.min,r.max]), [
    [null,4795],[4796,5028],[5029,5054],[5055,6480],
    [6481,7776],[7777,9072],[9073,10368],[10369,null]
  ]);
  for (const [kg,band] of [[47.95,0],[47.96,1],[50.28,1],[50.29,-1],[103.68,5],[103.69,6]]) {
    assert.equal(adult(161,kg).band,band);
  }
});
test('Точные границы не смещаются и дробный рост поддерживается', () => {
  assert.deepEqual(weightRanges(200).map(r=>r.min),[null,7400,7761,7800,10000,12000,14000,16000]);
  assert.equal(weightRanges('161,5').at(-1).min,10433);
  assert.equal(weightRanges(''),null);
});
test('Все значения роста с шагом 0,01 см — без пропусков и пересечений', () => {
  for (let h=10000; h<=25000; h++) {
    const rows = weightRanges(h/100);
    for (const [i,row] of rows.entries()) {
      if (i) assert.equal(rows[i-1].max+1,row.min);
      if (row.max!==null && row.min!==null) assert.ok(row.min<=row.max);
      for (const w of [row.min,row.max]) {
        if (w===null || w<2000 || w>35000) continue;
        assert.equal(adult(h/100,w/100).band,row.band);
      }
    }
  }
});

test('Ручной пример и десятичная запятая', () => {
  assert.equal(adult(175,55).display,'17,96');
  assert.equal(adult('180,0','72,0').display,'22,22');
  assert.equal(adult('175.5','66.25').bmi, 6625000000 / 17550 ** 2);
  assert.equal(adult(200,88.82).display,'22,21');
});
for (const [weight,expected] of [
  [73.99,0],[74,1],[77.60,1],[77.61,-1],[77.99,-1],[78,2],
  [99.99,2],[100,3],[119.99,3],[120,4],[139.99,4],[140,5],[159.99,5],[160,6]
]) test('200 см, ' + weight + ' кг', () => assert.equal(adult(200,weight).band,expected));

test('Округление не меняет диапазон', () => {
  assert.equal(adult(200,73.99).display,'< 18,50');
  assert.equal(adult(200,74.01).display,'> 18,50');
  assert.equal(adult(200,77.7).gap,true);
  assert.equal(adult(180,129.6).display,'40,00');
  assert.equal(adult(180,129.6).band,6);
});
test('Статья 86 при любом из двух условий', () => {
  assert.equal(adult(150,45).special,false);
  assert.equal(adult(149.99,50).special,true);
  assert.equal(adult(165,44.99).special,true);
  assert.match(adult(149,44).note,/12 месяцев/);
});
test('До 18 лет только число без взрослой шкалы', () => {
  for (const w of [40,72,160]) {
    const minor = calculate(145,w,false);
    assert.equal(minor.special,false);
    assert.equal(minor.band,-1);
    assert.match(minor.note,/региональные/);
    assert.ok(minor.bmi > 0);
  }
});
test('Ошибки ввода', () => {
  for (const v of ['', ' ', '-30', '12e1', '123кг', '2,5.6', '123.456', 'NaN', undefined, Infinity, 0]) {
    assert.equal(adult(v,70),null);
    assert.equal(adult(170,v),null);
  }
  assert.equal(calculate(170,70), null);
  assert.equal(adult(99,55),null);
  assert.equal(adult(251,55),null);
  assert.equal(adult(190,19.99),null);
  assert.equal(adult(190,350.01),null);
});
test('Сетка из 49 981 пары роста и веса', () => {
  for (let h=100; h<=250; h++) for (let w=20; w<=350; w++) {
    const r = adult(h,w);
    assert.ok(Math.abs(r.bmi - w/(h/100)**2) < 1e-10);
    assert.equal(r.special,h<150 || w<45);
    assert.ok(r.title && r.note);
  }
});
