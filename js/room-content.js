(() => {
 const resources = [
  {name: 'MDN Web Docs', url: 'https://developer.mozilla.org/en-US/docs/MDN/index.html', description: 'Rujukan HTML, CSS dan JavaScript.', category: 'Web'},
  {name: 'Godot Docs', url: 'https://docs.godotengine.org/en/stable/', description: 'Manual dan tutorial bina permainan dengan Godot.', category: 'Permainan'},
  {name: 'PostgreSQL Docs', url: 'https://www.postgresql.org/docs/', description: 'Manual SQL, konfigurasi dan pentadbiran PostgreSQL.', category: 'Pangkalan data'},
  {name: 'Cloudflare Docs', url: 'https://developers.cloudflare.com/', description: 'Panduan Pages, Workers dan D1.', category: 'Pengehosan'},
 ];
 const explore = $('#explore-panel');
 const personal = $('#personal-corner');
 const form = $('#personal-form');
 const name = $('#personal-name');
 const kind = $('#personal-kind');
 const url = $('#personal-url');
 const cancel = $('#personal-cancel');
 const personalStatus = $('#personal-status');
 const links = $('#explore-links');
 const storageKey = 'tg_personal_corner_v1';
 let items = [];
 let editingId = null;
 let lastPersonalTrigger;
 const newItemId = () => `item-${Date.now()}-${Math.random().toString(36).slice(2,9)}`;

 function safeUrl(value) {
  try {
   const parsed = new URL(value);
   return ['http:', 'https:'].includes(parsed.protocol) ? parsed.href : '';
  } catch {
   return '';
  }
 }

 try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (Array.isArray(saved)) {
   items = saved.filter(item => typeof item?.id === 'string' && typeof item.name === 'string' &&
    ['collection', 'wishlist'].includes(item.kind)).map(item => ({...item, url: safeUrl(item.url)}));
  }
 } catch {
  // Start with an empty list if the browser cannot restore it.
 }

 function persist() {
  try {
   localStorage.setItem(storageKey, JSON.stringify(items));
   return true;
  } catch {
   return false;
  }
 }

 function link(text, href) {
  return `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(text)}</a>`;
 }

 function resourceAlreadySaved(resource) {
  return items.some(item => item.kind === 'collection' && item.url === resource.url);
 }

 function renderExplore() {
  links.innerHTML = resources.map((item, index) => {
   const saved = resourceAlreadySaved(item);
   return `<article class="stage4-card">
    <div><small>${esc(item.category)}</small><h3>${link(item.name, item.url)}</h3><p>${esc(item.description)}</p></div>
    <button type="button" data-save-resource="${index}" aria-label="${esc(saved ? item.name+' disimpan dalam Koleksi' : 'Simpan '+item.name+' dalam Koleksi')}" ${saved ? 'disabled' : ''}>${saved ? 'Disimpan' : 'Simpan'}</button>
   </article>`;
  }).join('');
 }

 function renderPersonal() {
  for (const category of ['collection', 'wishlist']) {
   const list = $('#personal-'+category);
   list.innerHTML = items.filter(item => item.kind === category).map(item => `<article class="stage4-card">
    <h4>${item.url ? link(item.name, item.url) : esc(item.name)}</h4>
    <div class="personal-actions">
     <button type="button" data-edit-item="${esc(item.id)}" aria-label="Sunting ${esc(item.name)}">Sunting</button>
     <button type="button" data-delete-item="${esc(item.id)}" aria-label="Buang ${esc(item.name)}">Buang</button>
    </div>
   </article>`).join('') || '<p class="stage4-empty">Belum ada item.</p>';
  }
 }

 function resetPersonalForm() {
  editingId = null;
  form.reset();
  $('#personal-submit').textContent = 'Simpan item';
  cancel.hidden = true;
  name.setCustomValidity('');
  url.setCustomValidity('');
 }

 function openPersonal(trigger) {
  if (mode || ov || personal.open) return;
  lastPersonalTrigger = trigger;
  renderPersonal();
  personal.showModal();
 }

 const shelfPlant = $('#shelf-plant');
 shelfPlant.addEventListener('click', () => openPersonal(shelfPlant));
 shelfPlant.addEventListener('keydown', event => {
  if (event.key !== 'Enter' && event.key !== ' ') return;
  event.preventDefault();
  if (!event.repeat) openPersonal(shelfPlant);
 });
 $('#personal-open').addEventListener('click', event => openPersonal(event.currentTarget));
 personal.addEventListener('close', () => lastPersonalTrigger?.focus({preventScroll: true}));

 $('#explore-open').addEventListener('click', () => {
  if (mode !== 'window' || explore.open) return;
  $('#explore-status').textContent = '';
  renderExplore();
  explore.showModal();
 });
 links.addEventListener('click', event => {
  const button = event.target.closest('[data-save-resource]');
  if (!button) return;
  const resource = resources[Number(button.dataset.saveResource)];
  if (!resource || resourceAlreadySaved(resource)) return;
  items.unshift({id: newItemId(), name: resource.name, kind: 'collection', url: resource.url});
  $('#explore-status').textContent = persist()
   ? `${resource.name} ditambah ke Koleksi.`
   : `${resource.name} ditambah untuk sesi ini sahaja.`;
  renderExplore();
 });

 name.addEventListener('input', () => name.setCustomValidity(''));
 url.addEventListener('input', () => url.setCustomValidity(''));
 cancel.addEventListener('click', () => { resetPersonalForm(); name.focus(); });
 form.addEventListener('submit', event => {
  event.preventDefault();
  const label = name.value.trim();
  const href = safeUrl(url.value.trim());
  if (!label || (url.value.trim() && !href)) {
   const invalid = label ? url : name;
   invalid.setCustomValidity(label ? 'Gunakan pautan http atau https.' : 'Masukkan nama item.');
   invalid.reportValidity();
   return;
  }
  const updated = {id: editingId || newItemId(),
   name: label, kind: kind.value, url: href};
  items = [updated, ...items.filter(item => item.id !== updated.id)];
  personalStatus.textContent = persist() ? 'Item disimpan.' : 'Item disimpan untuk sesi ini sahaja.';
  resetPersonalForm();
  renderPersonal();
  name.focus();
 });

 personal.addEventListener('click', event => {
  const button = event.target.closest('[data-edit-item],[data-delete-item]');
  if (!button) return;
  const item = items.find(entry => entry.id === (button.dataset.editItem || button.dataset.deleteItem));
  if (!item) return;
  if (button.dataset.editItem !== undefined) {
   editingId = item.id;
   name.value = item.name;
   kind.value = item.kind;
   url.value = item.url;
   name.setCustomValidity('');
   url.setCustomValidity('');
   $('#personal-submit').textContent = 'Simpan perubahan';
   cancel.hidden = false;
  } else {
   items = items.filter(entry => entry.id !== item.id);
   if (editingId === item.id) resetPersonalForm();
   personalStatus.textContent = persist() ? 'Item dibuang.' : 'Item dibuang untuk sesi ini sahaja.';
   renderPersonal();
  }
  name.focus();
 });
})();
