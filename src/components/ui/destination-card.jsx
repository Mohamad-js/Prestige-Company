import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function DestinationCard({
  imageUrl,
  title,
  description,
  href,
  themeColor,
  className = "",
  decorative = false,
}) {
  return (
    <Link
      href={href}
      tabIndex={decorative ? -1 : undefined}
      aria-hidden={decorative || undefined}
      aria-label={decorative ? undefined : `مشاهده ی دوره ی ${title}`}
      className={`destination-card group ${className}`}
      style={{ "--theme-color": themeColor }}
    >
      <Image
        src={imageUrl}
        alt=""
        fill
        sizes="(max-width: 640px) 70vw, 260px"
        className="destination-card-image"
      />
      <span className="destination-card-gradient" aria-hidden="true" />

      <span className="destination-card-content" dir="rtl">
        <span className="destination-card-eyebrow">دوره ی ویژه</span>
        <span className="destination-card-title">{title}</span>
        <span className="destination-card-description">{description}</span>
        <span className="destination-card-cta">
          <span>مشاهده ی دوره</span>
          <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true" />
        </span>
      </span>
    </Link>
  );
}
