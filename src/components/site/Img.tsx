import { getImageProps } from 'next/image';
import type { CSSProperties } from 'react';

interface ImgProps {
  src: string;
  width: number;
  height: number;
  sizes?: string;
  alt?: string;
  style?: CSSProperties;
  lazy?: boolean;
}

export function Img({ src, width, height, sizes, alt = '', style, lazy }: ImgProps) {
  const { props } = getImageProps({ src, width, height, sizes, alt, quality: 90, loading: lazy === false ? 'eager' : 'lazy' });
  return <img {...props} alt={alt} style={style} />;
}

interface CoverImageProps extends Omit<ImgProps, 'style'> {
  fit?: CSSProperties['objectFit'];
  position?: string;
}

/** Fills the nearest positioned parent. */
export function CoverImage({ fit = 'cover', position = 'center', ...image }: CoverImageProps) {
  return (
    <div className="cover-image">
      <Img {...image} style={{ objectFit: fit, objectPosition: position }} />
    </div>
  );
}
