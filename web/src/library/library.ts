import type { Asset } from './catalog';
import { bytes, dimensions } from './format';

const el = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const gallery = el('gallery');
const normalize = (s: string) => s.normalize('NFC').toLowerCase().replaceAll(/\s/g, '');
const cards = [...gallery.querySelectorAll('article')].map((node, index) => {
  const asset: Asset = JSON.parse(node.dataset.asset!);
  const searchable = normalize(
    [
      asset.title,
      asset.category,
      asset.usage,
      asset.source,
      asset.format,
      asset.orientation,
      asset.category === '배너' ? '히어로' : '',
      ...asset.paths,
    ].join(' '),
  );
  return { node, asset, index, searchable };
});
const query = el<HTMLInputElement>('query');
const source = el<HTMLSelectElement>('source');
const type = el<HTMLSelectElement>('format');
const orientation = el<HTMLSelectElement>('orientation');
const sort = el<HTMLSelectElement>('sort');
const detail = el<HTMLDialogElement>('detail');
const large = el<HTMLImageElement>('large');
const download = el<HTMLAnchorElement>('download');
const original = el<HTMLAnchorElement>('original');
const storageKey = 'mulchong:favoriteImages';
const exportButton = el<HTMLButtonElement>('export');
const toast = el('toast');
let timeout: number;
function notify(message: string) {
  clearTimeout(timeout);
  (detail.open ? detail : document.body).append(toast);
  toast.textContent = message;
  toast.hidden = false;
  timeout = window.setTimeout(() => (toast.hidden = true), 1800);
}
let favorites = new Set<string>();
try {
  favorites = new Set(JSON.parse(localStorage.getItem(storageKey) ?? '[]'));
} catch {
  /* Local settings are optional. */
}
let category = '';
let visible = cards;
let current: Asset | undefined;
const isFavorite = (a: Asset) => favorites.has(a.id);
const setPressed = (button: Element, value: boolean) =>
  button.setAttribute('aria-pressed', String(value));

function render() {
  const term = normalize(query.value);
  for (const b of document.querySelectorAll<HTMLElement>('[data-cat]'))
    setPressed(b, b.dataset.cat === category);
  for (const b of document.querySelectorAll<HTMLElement>('[data-source]'))
    setPressed(b, b.dataset.source === source.value);
  const matches = cards.filter(({ asset: a, node, searchable }) => {
    const group = category === 'star' ? isFavorite(a) : !category || category === a.category;
    node.hidden = !(
      group &&
      (!source.value || a.source === source.value) &&
      (!orientation.value || orientation.value === a.orientation) &&
      (!type.value || type.value === a.format) &&
      searchable.includes(term)
    );
    setPressed(node.querySelector('.star')!, isFavorite(a));
    return !node.hidden;
  });
  visible = matches.sort((a, b) => {
    if (sort.value === 'name') return a.asset.title.localeCompare(b.asset.title, 'ko');
    if (sort.value === 'size') return b.asset.size - a.asset.size;
    if (sort.value === 'pixels') return b.asset.width * b.asset.height - a.asset.width * a.asset.height;
    return a.index - b.index;
  });
  // Keep focus and loaded thumbnails in place unless the sort order changes.
  const shown = Array.from(gallery.querySelectorAll('article:not([hidden])'));
  if (visible.some((card, i) => card.node !== shown[i]))
    gallery.append(...visible.map((card) => card.node));
  el('star-count').textContent = String(cards.filter((c) => isFavorite(c.asset)).length);
  el('count').textContent = String(visible.length);
  el('empty').hidden = visible.length > 0;
  el('empty-message').textContent =
    category === 'star' && !cards.some((c) => isFavorite(c.asset))
      ? '별표를 누르면 여기에 모입니다'
      : '조건에 맞는 이미지가 없습니다';
  el('reset').hidden = !(term || source.value || orientation.value || type.value || category);
  exportButton.disabled = visible.length === 0;
}

function toggleStar(asset: Asset) {
  if (isFavorite(asset)) favorites.delete(asset.id);
  else favorites.add(asset.id);
  try {
    localStorage.setItem(storageKey, JSON.stringify([...favorites]));
  } catch {
    notify('이 탭에서만 즐겨찾기가 유지됩니다.');
  }
  if (detail.open) {
    setPressed(el('save-star'), isFavorite(asset));
  } else render();
}

for (const b of document.querySelectorAll<HTMLElement>('[data-cat]')) {
  b.onclick = () => {
    category = b.dataset.cat!;
    if (!category) source.value = '';
    render();
    window.scrollTo(0, 0);
  };
}
for (const b of document.querySelectorAll<HTMLElement>('[data-source]')) {
  b.onclick = () => {
    source.value = source.value === b.dataset.source ? '' : b.dataset.source!;
    render();
    window.scrollTo(0, 0);
  };
}
for (const b of document.querySelectorAll<HTMLElement>('[data-view]')) {
  b.onclick = () => {
    gallery.classList.toggle('rows', b.dataset.view === 'list');
    document.querySelectorAll('[data-view]').forEach((other) => setPressed(other, b === other));
  };
}
query.oninput = () => {
  render();
  window.scrollTo({ top: 0, behavior: 'instant' });
};
for (const control of [source, orientation, sort, type]) control.onchange = render;
el('reset').onclick = el('clear').onclick = () => {
  category = query.value = source.value = orientation.value = type.value = '';
  render();
};

function show(asset: Asset) {
  current = asset;
  const i = visible.findIndex((c) => c.asset.id === asset.id);
  const url = new URL(visible[i].node.querySelector('img')!.src);
  url.search = '';
  large.src = url.href;
  large.alt = asset.title;
  original.href = url.href;
  download.href = url.href + '?download';
  download.download = asset.name;
  el('asset-title').textContent = asset.title;
  el('asset-name').textContent = asset.name;
  el('category').textContent = asset.category;
  el('size').textContent = dimensions(asset) + ' px · ' + asset.orientation;
  el('type').textContent = asset.format + ' · ' + bytes(asset.size);
  el('location').textContent = asset.source;
  el('usage-row').hidden = !asset.usage;
  el('usage').textContent = asset.usage ?? '';
  el('notice').hidden = asset.source !== '참고 전용';
  setPressed(el('save-star'), isFavorite(asset));
  el('position').textContent = i + 1 + ' / ' + visible.length;
  el('next').hidden = el('previous').hidden = visible.length < 2;
  el('paths').replaceChildren(
    ...asset.paths.map((path) => {
      const item = document.createElement('div');
      item.className = 'path';
      const code = document.createElement('code');
      code.textContent = path;
      const button = visible[i].node.querySelector('.copy')!.cloneNode(true) as HTMLButtonElement;
      button.className = '';
      button.dataset.copy = path;
      button.setAttribute('aria-label', '경로 복사 ' + path);
      item.append(code, button);
      return item;
    }),
  );
  if (!detail.open) detail.showModal();
  detail.scrollTop = 0;
}
function move(step: number) {
  const i = visible.findIndex((c) => c.asset === current);
  show(visible[(i + step + visible.length) % visible.length].asset);
}
for (const { node, asset } of cards) {
  node.querySelector<HTMLButtonElement>('.inspect')!.onclick = () => show(asset);
  node.querySelector<HTMLButtonElement>('.star')!.onclick = () => toggleStar(asset);
}
el('close').onclick = () => detail.close();
el('save-star').onclick = () => toggleStar(current!);
el('next').onclick = () => move(1);
el('previous').onclick = () => move(-1);
detail.onclick = (e) => {
  if (e.target === detail) detail.close();
};
detail.onclose = () => {
  current = undefined;
  render();
};
document.addEventListener('keydown', (e) => {
  if (detail.open) {
    if (e.key === 'ArrowRight') move(1);
    if (e.key === 'ArrowLeft') move(-1);
  } else if (e.key === '/' && !e.metaKey && !e.ctrlKey && document.activeElement !== query) {
    e.preventDefault();
    query.focus();
    query.select();
  }
});
document.addEventListener('click', async (e) => {
  const button = (e.target as Element).closest<HTMLElement>('[data-copy]');
  if (!button) return;
  const value = button.dataset.copy!;
  try {
    await navigator.clipboard.writeText(value);
    notify('파일 경로를 복사했습니다');
  } catch {
    window.prompt('파일 경로를 복사하세요', value);
  }
});

exportButton.onclick = () => {
  const rows = [
    [
      '이미지명',
      '분류',
      '파일명',
      '형식',
      '가로(px)',
      '세로(px)',
      '크기(bytes)',
      '보관 위치',
      '사용 위치',
      '파일 경로',
    ],
    ...visible.map(({ asset: a }) => [
      a.title,
      a.category,
      a.name,
      a.format,
      a.width,
      a.height,
      a.size,
      a.source,
      a.usage ?? '',
      a.paths.join(' | '),
    ]),
  ];
  const escapeCell = (value: string | number) =>
    '"' +
    String(value)
      .replace(/^[=+@\-\t\r]/, "'$&")
      .replaceAll('"', '""') +
    '"';
  const csv = rows.map((row) => row.map(escapeCell).join(',')).join('\r\n');
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8' }));
  link.download = '물총칼국수-이미지-' + visible.length + '개.csv';
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(link.href), 1000);
};
render();
