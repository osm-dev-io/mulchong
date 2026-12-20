import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { imageFile } from './catalog';

export const prerender = false;

export const GET: APIRoute = async ({ params, url }) => {
  const id = params.id;
  if (!id || !/^[a-f0-9]{64}$/.test(id)) return new Response(null, { status: 404 });
  const file = await imageFile(id);
  if (!file) return new Response(null, { status: 404 });

  const headers = new Headers({
    'Cache-Control': 'private, max-age=86400, immutable',
    'X-Content-Type-Options': 'nosniff',
    'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; sandbox",
  });
  if (url.searchParams.has('thumb')) {
    const small = await sharp(file.data)
      .autoOrient()
      .resize({ width: 640, height: 480, fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 82 })
      .toBuffer()
      .catch(() => null);
    if (small) {
      headers.set('Content-Type', 'image/webp');
      return new Response(new Uint8Array(small), { headers });
    }
  }
  const types: Record<string, string> = { jpg: 'jpeg', svg: 'svg+xml', ico: 'x-icon', tif: 'tiff' };
  headers.set('Content-Type', 'image/' + (types[file.ext] ?? file.ext));
  if (url.searchParams.has('download'))
    headers.set('Content-Disposition', "attachment; filename*=UTF-8''" + encodeURIComponent(file.name));
  return new Response(new Uint8Array(file.data), { headers });
};
