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
      className={`destination-card-item group relative isolate block aspect-[2/3] w-[clamp(220px,20vw,290px)] [flex:0_0_clamp(220px,20vw,290px)] cursor-pointer overflow-hidden rounded-[18px] border border-[rgba(255,255,255,.7)] bg-[#101827] font-[var(--vazirt)] text-white no-underline [box-shadow:0_9px_18px_rgba(15,23,42,.16),0_0_20px_-14px_hsl(var(--theme-color)/.52)] [transition:transform_500ms_cubic-bezier(.2,.8,.2,1),box-shadow_500ms_ease,filter_400ms_ease] hover:z-[2] hover:[transform:scale(1.055)_translateY(-8px)] focus-visible:z-[2] focus-visible:[transform:scale(1.055)_translateY(-8px)] hover:[box-shadow:0_14px_26px_rgba(15,23,42,.2),0_0_34px_-14px_hsl(var(--theme-color)/.68)] focus-visible:[box-shadow:0_14px_26px_rgba(15,23,42,.2),0_0_34px_-14px_hsl(var(--theme-color)/.68)] focus-visible:[outline:3px_solid_hsl(var(--theme-color))] focus-visible:[outline-offset:4px] max-[640px]:w-[min(68vw,260px)] max-[640px]:[flex-basis:min(68vw,260px)] motion-reduce:transition-none ${className}`}
      style={{ "--theme-color": themeColor }}
    >
      <Image
        src={imageUrl}
        alt=""
        fill
        sizes="(max-width: 640px) 70vw, 260px"
        className="absolute inset-0 h-full w-full object-cover [transition:transform_700ms_cubic-bezier(.2,.8,.2,1),filter_500ms_ease] group-hover:scale-[1.1] group-hover:saturate-[1.12] group-focus-visible:scale-[1.1] group-focus-visible:saturate-[1.12] motion-reduce:transition-none"
      />
      <span className="absolute inset-0 z-[1] bg-[linear-gradient(to_top,hsl(var(--theme-color)/.96),hsl(var(--theme-color)/.62)_34%,rgba(4,10,22,.08)_72%,transparent)]" aria-hidden="true" />

      <span className="absolute inset-0 z-[2] flex flex-col justify-end p-[clamp(15px,1.6vw,21px)] text-white [text-shadow:0_2px_12px_rgba(0,0,0,.28)]" dir="rtl">
        <span className="mb-[10px] self-start rounded-full border border-[rgba(15,23,42,.14)] bg-white px-[9px] py-1 text-[11px] font-semibold text-[#111827] [font-family:var(--vazirt)] [text-shadow:none]">دوره ی ویژه</span>
        <span className="text-[clamp(23px,2.2vw,30px)] font-(family-name:--vazirb) font-extrabold leading-[1.25]">{title}</span>
        <span className="mt-[7px] min-h-8 text-[13px] leading-[1.65] text-[rgba(255,255,255,.92)] [font-family:var(--vazirt)]">{description}</span>
        <span className="mt-[10px] flex items-center justify-between rounded-xl border border-[hsl(var(--theme-color)/.55)] bg-[hsl(var(--theme-color)/.28)] px-3 py-[10px] text-[13px] font-bold backdrop-blur-[12px] [font-family:var(--vazirt)] [transition:background-color_300ms_ease,border-color_300ms_ease] group-hover:border-[rgba(255,255,255,.55)] group-hover:bg-[hsl(var(--theme-color)/.5)] group-focus-visible:border-[rgba(255,255,255,.55)] group-focus-visible:bg-[hsl(var(--theme-color)/.5)]">
          <span>مشاهده ی دوره</span>
          <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true" />
        </span>
      </span>
    </Link>
  );
}
