import { createHash } from 'node:crypto';
import { readFile, readdir, stat } from 'node:fs/promises';
import { basename, extname, relative, resolve, sep } from 'node:path';
import sharp from 'sharp';

// Keep the newest site path first when two files contain identical bytes.
const root = resolve(process.cwd(), '..');
const folders = ['web/src', 'web/public', 'site/assets', 'site/public', 'reference'];
const categories = ['메뉴·제품', '배너', '매장', '브랜드', '수상·등록', '가맹 참고', '기타'];
const labels: Record<string, [string, string, string?]> = {
  'mulchong.png': ['물총칼국수', '메뉴·제품', '첫 화면 · 대표 메뉴'],
  'pajeon.png': ['해물파전', '메뉴·제품', '첫 화면 · 대표 메뉴'],
  'suyuk.png': ['강황수육', '메뉴·제품', '대표 메뉴'],
  'sundae.png': ['속초오징어순대', '메뉴·제품', '대표 메뉴'],
  'meal-kit.webp': ['물총칼국수 밀키트', '메뉴·제품', '밀키트'],
  'full-menu-board.png': ['전체 메뉴판', '메뉴·제품', '메뉴판 확대'],
  'home-hero-kalguksu.png': ['칼국수 한 그릇', '배너', '첫 화면'],
  'home-hero-clams-boiling.jpg': ['끓는 조개 국물', '배너'],
  'paul-einerhand-U6Mj5FyUA2k-unsplash.jpg': ['조개', '브랜드'],
  'charles-chen-VIepLKCOBWs-unsplash.jpg': ['바구니에 담긴 조개', '브랜드', '세 가지 약속 · 푸짐한 조개'],
  'marisol-benitez-QvkAQTNj4zk-unsplash.jpg': ['모둠 채소', '브랜드', '세 가지 약속 · 신선한 식재료'],
  'madeline-liu-t1YbYcjW57o-unsplash.jpg': ['요리사', '브랜드', '세 가지 약속 · 가득 담은 정성'],
  'home-hero-kalguksu-with-text.png': ['칼국수 한 그릇 · 문구 포함', '배너'],
  'og-image.jpg': ['이전 공유용 대표 이미지', '브랜드'],
  'mulchong-slogan.png': ['물총칼국수 슬로건', '브랜드', '브랜드 소개 · 링크 공유 미리보기'],
  'logo-original.png': ['기존 가로 로고', '브랜드'],
  'watergun-sign.png': ['간판 원본', '브랜드'],
  'favicon.png': ['파비콘', '브랜드', '브라우저 탭'],
  'award-horizontal.png': ['소비자산업평가 · 가로', '수상·등록'],
  'award.png': ['소비자산업평가 · 정사각형', '수상·등록'],
  'certification.jpeg': ['서비스표 등록증', '수상·등록', '상표 등록 안내'],
  'store-map.svg': ['매장 위치 약도', '매장', '매장 찾기'],
  'cheonan-main-01.jpeg': ['천안 본점 · 주차장', '매장'],
  'cheonan-main-02.jpeg': ['천안 본점 · 홀', '매장', '브랜드 소개'],
  'cheonan-main-03.jpeg': ['천안 본점 · 정면', '매장', '브랜드 소개'],
  'cheonan-main-04.jpeg': ['천안 본점 · 외관', '매장'],
  'manseok-01.jpeg': ['만석공원점 · 입구', '매장', '브랜드 소개'],
  'manseok-02.jpeg': ['만석공원점 · 대기 줄', '매장', '브랜드 소개'],
  'gunpo-01.jpeg': ['군포점 · 홀 전경', '매장'],
  'gunpo-02.jpeg': ['군포점 · 실내', '매장', '브랜드 소개'],
  'gunpo-03.jpeg': ['군포점 · 외관', '매장', '브랜드 소개'],
  'yunggeonneung-01.jpeg': ['융건릉점 · 외관', '매장', '브랜드 소개'],
  'yunggeonneung-02.jpeg': ['융건릉점 · 홀', '매장'],
  'namyangju-01.jpeg': ['남양주점 · 외관', '매장', '브랜드 소개'],
  'namyangju-02.jpeg': ['남양주점 · 간판', '매장'],
  'namyangju-03.jpeg': ['남양주점 · 테이블', '매장'],
  'namyangju-04.jpeg': ['남양주점 · 홀 전경', '매장'],
  'namyangju-05.jpeg': ['남양주점 · 좌석', '매장', '브랜드 소개'],
  'franchise-info/1.png': ['가맹점 모집', '가맹 참고'],
  'franchise-info/2.png': ['예비 가맹점주 안내', '가맹 참고'],
  'franchise-info/3.png': ['가맹 지점 현황', '가맹 참고'],
  'franchise-info/4.png': ['창업 절차', '가맹 참고'],
};
const order = Object.keys(labels);
const formats = new Set([
  '.jpeg',
  '.jpg',
  '.png',
  '.webp',
  '.gif',
  '.svg',
  '.avif',
  '.tiff',
  '.tif',
  '.bmp',
  '.ico',
]);

async function listImages(folder: string) {
  const dir = resolve(root, folder);
  const entries = await readdir(dir, { recursive: true, withFileTypes: true }).catch((e) => {
    if (e.code === 'ENOENT') return [];
    throw e;
  });
  return entries
    .filter((f) => f.isFile() && formats.has(extname(f.name).toLowerCase()))
    .map((f) => relative(root, resolve(f.parentPath, f.name)).split(sep).join('/'))
    .sort();
}

async function identify(path: string) {
  const file = resolve(root, path);
  const { size, mtimeMs } = await stat(file);
  const saved = cache.get(path);
  if (saved && saved.mtimeMs === mtimeMs && saved.size === size) return saved;
  const data = await readFile(file);
  const id = createHash('sha256').update(data).digest('hex');
  const meta = await sharp(data)
    .metadata()
    .catch(() => null);
  const width = meta?.autoOrient?.width ?? meta?.width ?? 0;
  const height = meta?.autoOrient?.height ?? meta?.height ?? 0;
  const item = { id, size, mtimeMs, width, height };
  cache.set(path, item);
  return item;
}
const cache = new Map<string, Pick<Asset, 'id' | 'size' | 'mtimeMs' | 'width' | 'height'>>();

export async function scan() {
  const paths = (await Promise.all(folders.map(listImages))).flat();
  const active = new Set(paths);
  for (const cached of cache.keys()) if (!active.has(cached)) cache.delete(cached);
  const unique = new Map<string, Asset>();
  for (const path of paths) {
    const info = await identify(path);
    const known = unique.get(info.id);
    if (known) {
      known.paths.push(path);
      continue;
    }
    const name = basename(path);
    const key = path.startsWith('reference/') ? path.slice('reference/'.length) : name;
    const parent = path.split('/').at(-2) ?? '';
    const fallback: Record<string, string> = {
      stores: '매장',
      menus: '메뉴·제품',
      hero: '배너',
      logo: '브랜드',
      award: '수상·등록',
      trademark: '수상·등록',
      'franchise-info': '가맹 참고',
    };
    const [title, category, usage] = labels[key] ?? [
      basename(name, extname(name)),
      fallback[parent] ?? '기타',
    ];
    const source = path.startsWith('web/')
      ? '새 사이트'
      : path.startsWith('reference/')
        ? '참고 전용'
        : '기존 사이트만';
    const orientation = !info.width
      ? '기타'
      : info.width === info.height
        ? '정사각형'
        : info.width > info.height
          ? '가로형'
          : '세로형';
    unique.set(info.id, {
      ...info,
      paths: [path],
      name,
      title,
      category,
      source,
      orientation,
      format: extname(name).slice(1).toUpperCase().replace(/^JPG$/, 'JPEG'),
      usage: source === '새 사이트' ? usage : undefined,
      rank: order.includes(key) ? order.indexOf(key) : order.length,
    });
  }
  return [...unique.values()].sort(
    (a, b) =>
      categories.indexOf(a.category) - categories.indexOf(b.category) ||
      a.rank - b.rank ||
      a.title.localeCompare(b.title, 'ko'),
  );
}

export interface Asset {
  id: string;
  size: number;
  mtimeMs: number;
  width: number;
  height: number;
  paths: string[];
  name: string;
  title: string;
  category: string;
  source: string;
  orientation: string;
  format: string;
  usage?: string;
  rank: number;
}

export async function imageFile(id: string) {
  // The URL never supplies a filesystem path. A fresh dev server may not have scanned yet.
  const entry = [...cache.entries()].find(([, info]) => info.id === id);
  const path = entry?.[0] ?? (await scan()).find((item) => item.id === id)?.paths[0];
  if (!path) return;
  const data = await readFile(resolve(root, path)).catch(() => null);
  if (!data || createHash('sha256').update(data).digest('hex') !== id) return;
  return { data, name: basename(path), ext: extname(path).toLowerCase().slice(1) };
}
