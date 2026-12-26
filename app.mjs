import { analyze } from './analyze.mjs';
const sample = document.querySelector('#sample');
function update() {
  const result = analyze(sample.value);
  document.querySelector('#length').textContent = result.length;
  document.querySelector('#verdict').textContent = result.verdict;
  const list = document.querySelector('#signals');
  list.replaceChildren();
  for (const signal of result.signals) {
    const item = document.createElement('li');
    item.textContent = signal;
    list.append(item);
  }
}
function replaceSample(value) {
  sample.value = value;
  update();
  sample.focus();
}
sample.addEventListener('input', update);
for (const button of document.querySelectorAll('[data-sample]')) {
  button.addEventListener('click', () => replaceSample(button.dataset.sample));
}
document.querySelector('#clear').onclick = () => replaceSample('');
update();

window.addEventListener('pagehide',()=>{sample.value='';update();});
sample.addEventListener('keydown',event=>{if(event.key==='Escape')replaceSample('');});
