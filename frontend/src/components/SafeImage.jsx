import { useEffect, useState } from 'react';

export default function SafeImage({
  src,
  fallbackSrc = '/images/designer-handbag.png',
  alt = '',
  ref,
  ...props
}) {
  const [imgSrc, setImgSrc] = useState(src);

  useEffect(() => {
    setImgSrc(src);
  }, [src]);

  const handleError = () => {
    if (fallbackSrc && imgSrc !== fallbackSrc) {
      setImgSrc(fallbackSrc);
    }
  };

  return <img ref={ref} src={imgSrc} alt={alt} onError={handleError} {...props} />;
}
