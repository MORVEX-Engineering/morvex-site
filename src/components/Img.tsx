interface Props {
  /** base path without extension, e.g. /images/projects/pager-1 — expects base.webp (1600w) and base-sm.webp (800w) */
  src: string;
  alt: string;
  sizes?: string;
  className?: string;
  eager?: boolean;
  width?: number;
  height?: number;
}

export function Img({ src, alt, sizes = '(max-width: 760px) 100vw, 50vw', className, eager, width = 1600, height = 1000 }: Props) {
  if (/\.(png|jpe?g|webp|svg)$/i.test(src)) {
    return <img src={src} alt={alt} className={className} loading={eager ? 'eager' : 'lazy'} decoding="async" width={width} height={height} />;
  }
  return (
    <img
      src={`${src}.webp`}
      srcSet={`${src}-sm.webp 800w, ${src}.webp 1600w`}
      sizes={sizes}
      alt={alt}
      className={className}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      width={width}
      height={height}
    />
  );
}
