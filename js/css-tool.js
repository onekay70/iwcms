(() => {
 const tools = document.querySelector('#tools');
 const preview = tools.querySelector('#css-preview');
 const output = tools.querySelector('#css-output');
 const status = tools.querySelector('#css-status');
 const options = tools.querySelector('.css-options');

 function renderCss() {
  const start = tools.querySelector('#css-color-start').value;
  const end = tools.querySelector('#css-color-end').value;
  const angle = Number(tools.querySelector('#css-angle').value);
  const radius = Number(tools.querySelector('#css-radius').value);
  const shadow = Number(tools.querySelector('#css-shadow').value);
  const properties = {
   background: `linear-gradient(${angle}deg, ${start}, ${end})`,
   'border-radius': `${radius}px`,
   'box-shadow': shadow ? `0 ${Math.round(shadow / 2)}px ${shadow}px rgba(0, 0, 0, 0.35)` : 'none',
  };
  for (const [key, value] of Object.entries(properties)) preview.style.setProperty(key, value);
  output.value = '.card {\n'+Object.entries(properties).map(([key, value]) => `  ${key}: ${value};`).join('\n')+'\n}';
  tools.querySelector('#css-angle-label').textContent = `${angle}°`;
  tools.querySelector('#css-radius-label').textContent = `${radius}px`;
  tools.querySelector('#css-shadow-label').textContent = `${shadow}px`;
  status.textContent = '';
 }

 const tabs = tools.querySelectorAll('[data-tool]');
 for (const tab of tabs) {
  tab.addEventListener('click', () => {
   for (const choice of tabs) {
    const selected = choice === tab;
    choice.setAttribute('aria-pressed', String(selected));
    tools.querySelector('#'+choice.dataset.tool).hidden = !selected;
   }
  });
 }
 options.addEventListener('input', renderCss);
 tools.querySelector('#css-copy').addEventListener('click', async () => {
  try {
   await navigator.clipboard.writeText(output.value);
   status.textContent = 'Kod CSS disalin.';
  } catch {
   output.focus();
   output.select();
   status.textContent = 'Kod dipilih. Tekan Ctrl+C atau ⌘C untuk salin.';
  }
 });
 renderCss();
})();
