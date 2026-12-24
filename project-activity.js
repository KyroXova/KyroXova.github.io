'use strict';
(() => {
 const ownSnapshot = 'assets/project-activity.json';
 const currentSnapshot = 'https://raw.githubusercontent.com/KyroXova/KyroXova.github.io/project-activity-data/assets/project-activity.json';
 const keys = ['buildscape', 'dimtoggle', 'lootgamesolver'];
 const dayMs = 86400000;
 const dateFormat = new Intl.DateTimeFormat('en', {month: 'short', day: 'numeric', timeZone: 'UTC'});
 const label = (date, count) => dateFormat.format(date) + ': ' + count + (count === 1 ? ' commit' : ' commits');
 function make(tag, cls, content) {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (content !== undefined) el.textContent = content;
  return el;
 }
 function render(snapshot) {
  if (snapshot?.schema !== 1 || !snapshot.projects) return;
  const start = Date.parse(snapshot.start + 'T00:00:00Z');
  const end = Date.parse(snapshot.through + 'T00:00:00Z');
  if (!Number.isFinite(start) || !Number.isFinite(end) || end < start || end >= start + 182 * dayMs) return;
  for (const key of keys) {
   const section = document.querySelector('[data-activity="' + key + '"]');
   if (!section) continue;
   const data = snapshot.projects[key];
   const counts = Array.from({length: 182}, (_, i) => {
    const time = start + i * dayMs;
    if (time > end) return null;
    const count = data?.[new Date(time).toISOString().slice(0, 10)];
    return Number.isSafeInteger(count) && count > 0 ? count : 0;
   });
   const total = counts.reduce((sum, count) => sum + (count || 0), 0);
   if (!total) { section.hidden = true; section.replaceChildren(); continue; }
   const head = make('div', 'activity-heading');
   head.append(make('span', '', 'My public commits'), make('strong', '', total.toLocaleString() + ' authored'));
   const grid = make('div', 'activity-calendar');
   grid.tabIndex = 0;
   grid.setAttribute('role', 'group');
   grid.setAttribute('aria-label', '26-week calendar of authored commits. Use arrow keys to inspect days.');
   const range = make('div', 'activity-range');
   const detail = make('span', 'activity-day-label', 'Select a day');
   detail.setAttribute('aria-live', 'polite');
   range.append(make('span', '', dateFormat.format(start) + ' - ' + dateFormat.format(end)), detail);
   let index = Math.floor((end - start) / dayMs);
   let selected = null;
   function choose(i) {
    if (counts[i] == null) return;
    index = i;
    selected?.classList.remove('is-selected');
    selected = grid.children[i];
    selected.classList.add('is-selected');
    detail.textContent = label(start + i * dayMs, counts[i]);
   }
   counts.forEach((count, i) => {
    const cell = make('span', 'activity-day');
    if (count === null) cell.dataset.future = '';
    else {
     cell.dataset.level = String(count === 0 ? 0 : count <= 2 ? 1 : count <= 5 ? 2 : count <= 12 ? 3 : 4);
     cell.title = label(start + i * dayMs, count);
     cell.addEventListener('pointerenter', () => choose(i));
     cell.addEventListener('click', () => choose(i));
    }
    grid.append(cell);
   });
   grid.addEventListener('focus', () => choose(index));
   grid.addEventListener('keydown', event => {
    const offsets = {ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1};
    if (!(event.key in offsets)) return;
    event.preventDefault();
    choose(Math.max(0, Math.min(Math.floor((end - start) / dayMs), index + offsets[event.key])));
   });
   section.replaceChildren(head, grid, range);
   section.hidden = false;
  }
 }
 async function getSnapshot(url) {
  const response = await fetch(url, {cache: 'no-cache'});
  if (!response.ok) throw new Error('Calendar data unavailable');
  return response.json();
 }
 // Pages serves a bundled fallback; the public raw snapshot stays current even
 // when a bot-only data commit does not trigger a new Pages build.
 getSnapshot(currentSnapshot).then(render).catch(() => getSnapshot(ownSnapshot).then(render).catch(() => {}));
})();
