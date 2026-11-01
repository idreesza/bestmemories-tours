import { gunzip, brotliDecompress } from 'node:zlib';
import { promisify } from 'node:util';
import { Hono } from 'hono';
import { describe, expect, it } from 'vitest';
import { responseCompression } from './response-compression';

const gunzipAsync = promisify(gunzip);
const brotliDecompressAsync = promisify(brotliDecompress);

function makeApp() {
  const app = new Hono();
  app.use('*', responseCompression);
  app.get('/large', (c) => {
    const body = 'site content '.repeat(500);
    return c.text(body, 200, {
      'Content-Length': String(Buffer.byteLength(body)),
    });
  });
  return app;
}

describe('responseCompression', () => {
  it.each([
    ['br', brotliDecompressAsync],
    ['gzip', gunzipAsync],
  ] as const)('compresses large text responses with %s', async (encoding, decompress) => {
    const response = await makeApp().request('/large', {
      headers: { 'Accept-Encoding': `${encoding}, identity;q=0.1` },
    });
    const compressed = Buffer.from(await response.arrayBuffer());

    expect(response.headers.get('Content-Encoding')).toBe(encoding);
    expect(response.headers.get('Vary')).toContain('Accept-Encoding');
    expect(Number(response.headers.get('Content-Length'))).toBe(compressed.byteLength);
    expect((await decompress(compressed)).toString()).toBe('site content '.repeat(500));
  });

  it('leaves small responses uncompressed', async () => {
    const app = new Hono();
    app.use('*', responseCompression);
    app.get('/small', (c) => c.text('small'));

    const response = await app.request('/small', {
      headers: { 'Accept-Encoding': 'br, gzip' },
    });

    expect(response.headers.get('Content-Encoding')).toBeNull();
    expect(await response.text()).toBe('small');
  });
});
