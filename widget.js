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
