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
 let savingForm = false;
 let sessionOnly = false;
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

 // Each mutation starts from the current stored list, not a tab's boot-time snapshot.
 function readItems() {
  const raw = localStorage.getItem(storageKey);
  if (raw === null) return [];
  const saved = JSON.parse(raw);
  if (!Array.isArray(saved)) throw new Error('Invalid personal list');
  return saved.filter(item => typeof item?.id === 'string' && typeof item.name === 'string' &&
   ['collection', 'wishlist'].includes(item.kind)).map(item => ({...item, url: safeUrl(item.url)}));
 }

 function syncItems() {
  if (sessionOnly) return;
  try { items = readItems(); }
  catch { sessionOnly = true; }
 }
 syncItems();

 function mutate(change) {
  const apply = () => {
   syncItems();
   const next = change(items);
   if (next === null) return {changed: false, persisted: !sessionOnly};
   items = next;
   if (!sessionOnly) {
    try { localStorage.setItem(storageKey, JSON.stringify(items)); }
    catch { sessionOnly = true; }
   }
   return {changed: true, persisted: !sessionOnly};
  };
  // Web Locks serialize simultaneous reads/writes across tabs on secure origins.
  // Older browsers still re-read just before each synchronous write.
  if (!sessionOnly && typeof navigator !== 'undefined' && navigator.locks?.request) {
   let started = false;
   return navigator.locks.request(storageKey, () => {
    started = true;
    return apply();
   }).catch(error => {
    if (started) throw error;
    return apply();
   });
  }
  return Promise.resolve(apply());
 }

 function refreshLists() {
  renderPersonal();
  renderExplore();
 }

 window.addEventListener('storage', event => {
  if (event.key !== storageKey && event.key !== null) return;
  syncItems();
  refreshLists();
 });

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
  syncItems();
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
  syncItems();
  renderExplore();
  explore.showModal();
 });
 links.addEventListener('click', async event => {
  const button = event.target.closest('[data-save-resource]');
  if (!button) return;
  const resource = resources[Number(button.dataset.saveResource)];
  if (!resource) return;
  const result = await mutate(current => current.some(item => item.kind === 'collection' && item.url === resource.url)
   ? null : [{id: newItemId(), name: resource.name, kind: 'collection', url: resource.url}, ...current]);
  $('#explore-status').textContent = !result.changed ? `${resource.name} sudah dalam Koleksi.`
   : result.persisted ? `${resource.name} ditambah ke Koleksi.`
    : `${resource.name} ditambah untuk sesi ini sahaja.`;
  refreshLists();
 });

 name.addEventListener('input', () => name.setCustomValidity(''));
 url.addEventListener('input', () => url.setCustomValidity(''));
 cancel.addEventListener('click', () => { resetPersonalForm(); name.focus(); });
 form.addEventListener('submit', async event => {
  event.preventDefault();
  if (savingForm) return;
  const label = name.value.trim();
  const href = safeUrl(url.value.trim());
  if (!label || (url.value.trim() && !href)) {
   const invalid = label ? url : name;
   invalid.setCustomValidity(label ? 'Gunakan pautan http atau https.' : 'Masukkan nama item.');
   invalid.reportValidity();
   return;
  }
  const targetId = editingId;
  const updated = {id: targetId || newItemId(),
   name: label, kind: kind.value, url: href};
  savingForm = true;
  $('#personal-submit').disabled = true;
  try {
   const result = await mutate(current => targetId && !current.some(item => item.id === targetId)
    ? null : [updated, ...current.filter(item => item.id !== updated.id)]);
   personalStatus.textContent = !result.changed ? 'Item telah dibuang dalam tab lain. Perubahan tidak disimpan.'
    : result.persisted ? 'Item disimpan.' : 'Item disimpan untuk sesi ini sahaja.';
   resetPersonalForm();
   refreshLists();
  } finally {
   savingForm = false;
   $('#personal-submit').disabled = false;
  }
  name.focus();
 });

 personal.addEventListener('click', async event => {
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
   const result = await mutate(current => current.some(entry => entry.id === item.id)
    ? current.filter(entry => entry.id !== item.id) : null);
   if (editingId === item.id) resetPersonalForm();
   personalStatus.textContent = !result.changed ? 'Item sudah dibuang.'
    : result.persisted ? 'Item dibuang.' : 'Item dibuang untuk sesi ini sahaja.';
   refreshLists();
  }
  name.focus();
 });
})();
