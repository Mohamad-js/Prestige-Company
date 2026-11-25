import Image from "next/image";
import { ArrowUpLeft } from "lucide-react";

export function NotchedProjectCard({
  title,
  description,
  image,
  imageAlt = "",
  backgroundImage = "/pics/exams/exam-card-background.webp",
  badge,
  tags = [],
  imageBackground = "#f1f5f9",
  accent = "#2563eb",
  surface = "#fff",
}) {
  return (
    <article
      className="group min-w-0 flex flex-col justify-between gap-5 cursor-pointer rounded-[28px] border border-[color-mix(in_srgb,var(--card-accent)_22%,white)] bg-[var(--card-surface,#fff)] p-4 text-[#111827] [transition:border-color_300ms_ease,box-shadow_300ms_ease] hover:border-[color-mix(in_srgb,var(--card-accent)_42%,white)] hover:[box-shadow:0_8px_24px_color-mix(in_srgb,var(--card-accent)_10%,transparent)]"
      style={{ "--card-surface": surface, "--card-accent": accent, "--exam-image-background": imageBackground }}
      dir="rtl"
    >
      <div className="relative aspect-[4/3] overflow-visible">
        <div className="absolute inset-0 overflow-hidden rounded-[28px] [clip-path:inset(0_round_28px)] bg-[var(--exam-image-background)]">
          <Image
            src={backgroundImage}
            alt=""
            aria-hidden="true"
            fill
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 23vw"
            className="absolute inset-0 h-full w-full object-cover grayscale [transition:transform_250ms_ease,filter_250ms_ease] group-hover:[transform:scale(1.12)] group-hover:grayscale-0"
          />
          <Image
            src={image}
            alt={imageAlt || title}
            fill
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 23vw"
            className="absolute inset-0 z-[2] h-full w-full object-contain p-[22px]"
          />
          {
            badge &&
             <span className="absolute left-1/2 top-[14px] z-[3] -translate-x-1/2 whitespace-nowrap rounded-full bg-red-500 px-3 py-[5px] font-[var(--vazirb)] text-[11px] text-white backdrop-blur-[10px]">{badge}</span>
          }
        </div>

        <span className="absolute bottom-0 left-0 h-[78px] w-[78px] rounded-tr-[50px] bg-[var(--card-surface)]" aria-hidden="true" />
        <span className="absolute bottom-[78px] left-0 h-7 w-7 bg-[radial-gradient(circle_at_top_right,transparent_27px,var(--card-surface)_28px)]" aria-hidden="true" />
        <span className="absolute bottom-0 left-[78px] h-7 w-7 bg-[radial-gradient(circle_at_top_right,transparent_27px,var(--card-surface)_28px)]" aria-hidden="true" />
        <span className="absolute bottom-0 left-0 grid h-[58px] w-[58px] place-items-center rounded-full bg-[#f1f5f9] text-[#334155] [transition:transform_300ms_ease,filter_300ms_ease,background-color_300ms_ease,color_300ms_ease] group-hover:scale-[1.08] group-hover:bg-[var(--card-accent)] group-hover:text-white" aria-hidden="true">
          <ArrowUpLeft className="size-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:-translate-x-0.5" />
        </span>
      </div>

      <h3 className="font-[var(--vazirb)] text-[clamp(19px,1.8vw,24px)] leading-[1.4] text-[#111827]">{title}</h3>
      {description && <p className="font-[var(--vazirt)] font-semibold text-[15px] leading-[1.8] text-[#475569]">{description}</p>}
      {tags.length > 0 && (
        <ul className="flex list-none flex-wrap gap-[7px] p-0" aria-label={`جزئیات ${title}`}>
          {tags.map((tag, index) => <li className="rounded-lg bg-[#f1f5f9] px-[9px] py-[5px] font-[var(--vazirb)] text-[13px] text-[#475569] [transition:background-color_250ms_ease,color_250ms_ease] hover:bg-[var(--card-accent)] hover:text-white group-hover:bg-[var(--card-accent)] group-hover:text-white" key={index}>{tag}</li>)}
        </ul>
      )}
    </article>
  );
}
