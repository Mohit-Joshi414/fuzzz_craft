"use client";
import { useState } from "react";
export default function Gallery({ images, alt }: { images: string[]; alt: string }) {
  const [i, setI] = useState(0);
  return (
    <div className="gal">
      <img className="main" src={images[i]} alt={alt} />
      {images.length > 1 && <div className="thumbs">{images.map((s, n) => <img key={s + n} src={s} alt={`${alt} ${n + 1}`} className={n === i ? "on" : ""} onClick={() => setI(n)} />)}</div>}
    </div>
  );
}
