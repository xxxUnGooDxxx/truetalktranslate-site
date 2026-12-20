const menu = document.querySelector('#menu');
const burger = document.querySelector('#burger');
const expanded = () => burger.getAttribute('aria-expanded') === 'true';
function setMenu(open) {
  burger.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('open', open);
}
burger.hidden = false;
document.documentElement.classList.add('js');
burger.addEventListener('click', () => setMenu(!expanded()));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && expanded()) { setMenu(false); burger.focus(); }
});
document.addEventListener('click', event => {
  if (!burger.contains(event.target)) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('header')) setMenu(false);
});
const dialog = document.querySelector('#code');
if (dialog.showModal) {
  document.querySelectorAll('.qr').forEach(button => {
    button.hidden = false;
    button.addEventListener('click', () => dialog.showModal());
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
}

const catalog = document.querySelector('#catalog');
if (catalog) {
  const models = JSON.parse(catalog.textContent);
  const from = document.querySelector('#from'), to = document.querySelector('#to');
  const results = document.querySelectorAll('#results dd');
  const ru = document.documentElement.lang === 'ru';
  const t = (a,b) => ru?a:b;
  const params = new URLSearchParams(location.search);
  const a = params.get('from'), b = params.get('to');
  if (a !== b && Object.prototype.hasOwnProperty.call(models,a) && Object.prototype.hasOwnProperty.call(models,b)) {
    from.value = a;
    to.value = b;
  }
  const refresh = () => {
    const source = models[from.value], target = models[to.value];
    const values = ['Tencent HY-MT3',source.speech || t('Используйте клавиатуру','Use the keyboard'),
      source.camera ? t('Есть пакет','Pack available') : t('Нет пакета','No pack'),
      target.voice ? 'Supertonic' : t('Проверьте голоса в приложении','Check voices in the app')];
    results.forEach((element,i) => {element.textContent=values[i];});
    for (const option of to.options) option.disabled = option.value === from.value;
    for (const option of from.options) option.disabled = option.value === to.value;
  };
  document.querySelector('#swap').addEventListener('click', () => {
    [from.value,to.value]=[to.value,from.value];
    refresh();
  });
  for (const select of [from,to]) select.addEventListener('change',refresh);
  refresh();
  document.querySelector('.fields').hidden = false;
}
