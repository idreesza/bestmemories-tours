import { brotliCompress, gzip } from 'node:zlib';
import type { MiddlewareHandler } from 'hono';

function acceptedQuality(header: string, encoding: string): number {
  for (const item of header.split(',')) {
    const [name, ...parameters] = item.trim().split(';');
    if (name.trim().toLowerCase() !== encoding) continue;
    const quality = parameters
      .map((parameter) => parameter.trim())
      .find((parameter) => parameter.startsWith('q='));
    return quality ? Number(quality.slice(2)) || 0 : 1;
  }
  return 0;
}

function compressBuffer(
  body: Buffer,
  encoding: 'br' | 'gzip',
): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const callback = (error: Error | null, result: Buffer) => {
      if (error) reject(error);
      else resolve(result);
    };
    if (encoding === 'br') brotliCompress(body, callback);
    else gzip(body, callback);
  });
}

function addVary(headers: Headers, value: string) {
  const current = headers.get('Vary')?.split(',').map((entry) => entry.trim()) ?? [];
  if (!current.some((entry) => entry.toLowerCase() === value.toLowerCase())) {
    current.push(value);
  }
  headers.set('Vary', current.join(', '));
}

const COMPRESSIBLE = /^(text\/|application\/(javascript|json|xml|manifest\+json)|image\/svg\+xml)/i;

export const responseCompression: MiddlewareHandler = async (c, next) => {
  await next();

  const response = c.res;
  const contentType = response.headers.get('Content-Type') ?? '';
  const cacheControl = response.headers.get('Cache-Control') ?? '';
  if (COMPRESSIBLE.test(contentType)) {
    const responseHeaders = new Headers(response.headers);
    addVary(responseHeaders, 'Accept-Encoding');
    c.res = new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers: responseHeaders,
    });
  }

  const varySafeResponse = c.res;
  if (
    !varySafeResponse.body ||
    c.req.method === 'HEAD' ||
    varySafeResponse.status < 200 ||
    varySafeResponse.status === 204 ||
    varySafeResponse.status === 206 ||
    varySafeResponse.status === 304 ||
    varySafeResponse.headers.has('Content-Encoding') ||
    c.req.header('Range') ||
    !COMPRESSIBLE.test(contentType) ||
    /(?:^|,)\s*no-transform(?:,|$)/i.test(cacheControl)
  ) {
    return;
  }

  const acceptEncoding = c.req.header('Accept-Encoding') ?? '';
  const brotliQuality = acceptedQuality(acceptEncoding, 'br');
  const gzipQuality = acceptedQuality(acceptEncoding, 'gzip');
  const encoding =
    brotliQuality > 0 && brotliQuality >= gzipQuality
      ? 'br'
      : gzipQuality > 0
        ? 'gzip'
        : null;
  if (!encoding) return;

  const uncompressed = Buffer.from(await varySafeResponse.arrayBuffer());
  if (uncompressed.byteLength < 1024) {
    c.res = new Response(uncompressed, {
      status: varySafeResponse.status,
      statusText: varySafeResponse.statusText,
      headers: varySafeResponse.headers,
    });
    return;
  }

  const compressed = await compressBuffer(uncompressed, encoding);
  const headers = new Headers(varySafeResponse.headers);
  headers.delete('Content-Length');
  addVary(headers, 'Accept-Encoding');
  headers.set('Content-Encoding', encoding);
  headers.set('Content-Length', String(compressed.byteLength));
  const etag = headers.get('ETag');
  if (etag && !etag.startsWith('W/')) headers.set('ETag', `W/${etag}`);

  // Hono merges the current response headers into c.res when it is replaced.
  // Update these values on the current response first so its original
  // Content-Length (and strong ETag) cannot overwrite the compressed values.
  varySafeResponse.headers.set('Content-Encoding', encoding);
  varySafeResponse.headers.set('Content-Length', String(compressed.byteLength));
  if (etag && !etag.startsWith('W/')) {
    varySafeResponse.headers.set('ETag', `W/${etag}`);
  }

  c.res = new Response(compressed, {
    status: varySafeResponse.status,
    statusText: varySafeResponse.statusText,
    headers,
  });
};
