import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export function NotchedProjectCard({
  title,
  description,
  image,
  imageAlt = "",
  badge,
  tags = [],
  imageBackground = "#f1f5f9",
  accent = "#2563eb",
  surface = "#fff",
}) {
  return (
    <article
      className="notched-project-card group"
      style={{ "--card-surface": surface, "--card-accent": accent, "--exam-image-background": imageBackground }}
      dir="rtl"
    >
      <div className="notched-project-card-cover">
        <div className="notched-project-card-image-frame">
          <Image
            src={image}
            alt={imageAlt || title}
            fill
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 23vw"
            className="notched-project-card-image"
          />
          {badge && <span className="notched-project-card-badge">{badge}</span>}
        </div>

        <span className="notched-project-card-cut" aria-hidden="true" />
        <span className="notched-project-card-fillet notched-project-card-fillet-top" aria-hidden="true" />
        <span className="notched-project-card-fillet notched-project-card-fillet-side" aria-hidden="true" />
        <span className="notched-project-card-arrow" aria-hidden="true">
          <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>

      <h3 className="notched-project-card-title">{title}</h3>
      {description && <p className="notched-project-card-description">{description}</p>}
      {tags.length > 0 && (
        <ul className="notched-project-card-tags" aria-label={`جزئیات ${title}`}>
          {tags.map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
      )}
    </article>
  );
}
