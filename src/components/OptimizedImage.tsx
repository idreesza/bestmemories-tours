import type { ImgHTMLAttributes } from 'react';

const RESPONSIVE_IMAGES = new Set([
  '/images/jerash-branded/jerash-colonnaded-street.jpg',
  '/images/wadi-rum-branded/wadi-rum-desert-panorama.jpg',
  '/images/petra-by-night-branded/petra-by-night-treasury-al-khazneh-candlelight.jpg',
]);
const INTRINSIC_DIMENSIONS: Record<string, { width: number; height: number }> = {
  '/images/jerash-branded/jerash-colonnaded-street.jpg': { width: 1800, height: 1350 },
  '/images/wadi-rum-branded/wadi-rum-desert-panorama.jpg': { width: 1800, height: 1200 },
  '/images/petra-by-night-branded/petra-by-night-treasury-al-khazneh-candlelight.jpg': { width: 1350, height: 1800 },
};

type OptimizedImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  sizes?: string;
};

function webpPath(src: string): string | null {
  if (!src.startsWith('/images/') || !/\.(jpe?g|png)$/i.test(src)) return null;
  return src.replace(/\.(jpe?g|png)$/i, '.webp');
}

function responsiveSet(src: string): string | undefined {
  if (!RESPONSIVE_IMAGES.has(src)) return undefined;
  const base = src.replace(/\.jpe?g$/i, '');
  return [480, 768, 1280]
    .map((width) => `${base}-${width}w.webp ${width}w`)
    .join(', ');
}

export default function OptimizedImage({
  src,
  alt,
  loading = 'lazy',
  decoding = 'async',
  sizes = '(max-width: 767px) 100vw, 50vw',
  width,
  height,
  ...imageProps
}: OptimizedImageProps) {
  const originalSrc = typeof src === 'string' ? src : undefined;
  const modernSrc = originalSrc ? webpPath(originalSrc) : null;
  const srcSet = originalSrc ? responsiveSet(originalSrc) : undefined;
  const intrinsic = originalSrc ? INTRINSIC_DIMENSIONS[originalSrc] : undefined;
  const imageWidth = intrinsic?.width ?? width;
  const imageHeight = intrinsic?.height ?? height;

  if (!originalSrc || !modernSrc) {
    return (
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding={decoding}
        width={imageWidth}
        height={imageHeight}
        {...imageProps}
      />
    );
  }

  return (
    <picture className="contents">
      <source
        type="image/webp"
        srcSet={srcSet ?? modernSrc}
        sizes={srcSet ? sizes : undefined}
      />
      <img
        src={originalSrc}
        alt={alt}
        loading={loading}
        decoding={decoding}
        width={imageWidth}
        height={imageHeight}
        {...imageProps}
      />
    </picture>
  );
}
