import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import OptimizedImage from './OptimizedImage';

describe('OptimizedImage', () => {
  it('serves responsive WebP candidates and preserves a JPEG fallback', () => {
    const html = renderToStaticMarkup(
      <OptimizedImage
        src="/images/jerash-branded/jerash-colonnaded-street.jpg"
        alt="Jerash"
        width={900}
        height={600}
        sizes="660px"
      />,
    );

    expect(html).toContain('type="image/webp"');
    expect(html).toContain('/images/jerash-branded/jerash-colonnaded-street-480w.webp 480w');
    expect(html).toContain('/images/jerash-branded/jerash-colonnaded-street-1280w.webp 1280w');
    expect(html).toContain('sizes="660px"');
    expect(html).toContain('src="/images/jerash-branded/jerash-colonnaded-street.jpg"');
    expect(html).toContain('width="1800" height="1350"');
    expect(html).toContain('loading="lazy"');
  });
});
