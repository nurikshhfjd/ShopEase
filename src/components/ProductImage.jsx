import { useState } from "react";

export default function ProductImage({ src, alt, className }) {
  const [failed, setFailed] = useState(false);
  return <img
    className={className}
    src={failed || !src ? "/images/product-placeholder.svg" : src}
    alt={alt}
    onError={() => setFailed(true)}
  />;
}
