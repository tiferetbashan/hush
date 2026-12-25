import Image, { type StaticImageData } from "next/image";

/** תמונה שממלאת את המקום שלה. הגודל והחיתוך נקבעים ב-className. הייבוא הסטטי מוסיף לבד את ה-basePath של GitHub Pages. */
export default function Photo({ src, alt, sizes, className, style, position }: {
  src: StaticImageData; alt: string; sizes: string; className?: string; style?: React.CSSProperties; position?: string;
}) {
  return (
    <div className={`shot ${className ?? ""}`} style={style}>
      <Image src={src} alt={alt} fill sizes={sizes} placeholder="blur" style={{ objectFit: "cover", objectPosition: position }} />
    </div>
  );
}
