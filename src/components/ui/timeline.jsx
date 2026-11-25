"use client";

import { useEffect, useMemo, useRef, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText);
}

const monthOrder = {
  ژانویه: 1,
  فوریه: 2,
  مارس: 3,
  آوریل: 4,
  مه: 5,
  ژوئن: 6,
  ژوئیه: 7,
  اوت: 8,
  سپتامبر: 9,
  اکتبر: 10,
  نوامبر: 11,
  دسامبر: 12,
};

const topJourneyData = [
  { id: "2020-march", year: "2020", month: "مارس", content: "با تعیین سطح زبان و مشخص کردن نمره ی هدف، مسیر مناسب آمادگی آزمون انتخاب می شود." },
  { id: "2021-july", year: "2021", month: "ژوئیه", content: "برنامه ی آموزشی متناسب با آزمون و زمان بندی زبان آموز آغاز می شود." },
  { id: "2023-april", year: "2023", month: "آوریل", content: "مهارت های آزمون با تمرین هدفمند و بازخورد منظم تقویت می شوند." },
  { id: "2026-may", year: "2026", month: "مه", content: "با مرور نهایی و آزمون های آزمایشی برای روز آزمون آماده می شوید." },
];

const bottomJourneyData = [
  { id: "2020-november", year: "2020", month: "نوامبر", content: "با نمونه سوال ها و قالب آزمون آشنا می شوید و تکنیک های پاسخ گویی را تمرین می کنید." },
  { id: "2022-october", year: "2022", month: "اکتبر", content: "پیشرفت شما بررسی می شود تا نقاط ضعف شناسایی و برنامه ی مطالعه به روز شود." },
  { id: "2025-september", year: "2025", month: "سپتامبر", content: "آزمون آزمایشی شرایط روز آزمون را شبیه سازی می کند و میزان آمادگی را می سنجد." },
];

const allJourneyItems = [...topJourneyData, ...bottomJourneyData].sort((a, b) =>
  Number(a.year) - Number(b.year) || monthOrder[a.month] - monthOrder[b.month],
);

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(callback) {
  if (typeof window === "undefined") return () => {};
  const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return typeof window !== "undefined" && window.matchMedia(REDUCED_MOTION_QUERY).matches;
}

function getServerReducedMotionSnapshot() {
  return false;
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    getReducedMotionSnapshot,
    getServerReducedMotionSnapshot,
  );
}

export default function Timeline({
  title = "مسیر آمادگی برای آزمون های بین المللی",
  periodLabel = "از تعیین سطح تا روز آزمون",
  textColor = "var(--color-foreground, #000000)",
  mutedTextColor = "var(--color-muted-foreground, #3f3f46)",
  activeColor = "#8c00ff",
  backgroundColor = "var(--color-background, #ffffff)",
  imageUrl = "https://cdn.21st.dev/assets/mirror/b0/b0c41784074f76ac5fb6b447da87780c901135841317a096241371f24bc13ddd.jpg",
  imageAlt = "فضای آموزشی برای یادگیری زبان",
  duration,
  scrollDuration = 1.2,
}) {
  const sectionRef = useRef(null);
  const sliderRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const animationDuration = Math.max(0.2, duration ?? scrollDuration);
  const items = useMemo(() => allJourneyItems, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;
    const titleSplits = {};
    const descriptionSplits = {};
    let handleResize;

    const context = gsap.context(() => {
      const isMobile = window.innerWidth < 600;
      const slidePercent = isMobile ? 57 : 65;
      const lineWidth = isMobile ? "65%" : "98%";
      const lineStart = isMobile ? "top 30%" : "top 25%";
      const slideEnd = isMobile ? "82% 50%" : "92% bottom";
      const lineEnd = isMobile ? "80% 50%" : "92% bottom";

      gsap.timeline({
        scrollTrigger: { trigger: section, start: "top top", end: slideEnd, scrub: true },
        defaults: { ease: "none" },
      }).fromTo(sliderRef.current, { xPercent: 0 }, { xPercent: slidePercent });

      if (reducedMotion) {
        gsap.set(".journey-line", { width: lineWidth });
        items.forEach((item) => {
          gsap.set(`.jl-${item.id}`, { scaleY: 1 });
          gsap.set(`.jd-${item.id}`, { scale: 1 });
        });
        return;
      }

      gsap.to(".journey-line", {
        width: lineWidth,
        ease: "none",
        scrollTrigger: { trigger: section, start: lineStart, end: lineEnd, scrub: true },
      });

      items.forEach((item) => {
        gsap.set(`.jl-${item.id}`, {
          scaleY: 0,
          transformOrigin: topJourneyData.some((topItem) => topItem.id === item.id) ? "bottom bottom" : "top top",
        });
        gsap.set(`.jd-${item.id}`, { scale: 0 });
        // Keep Persian letters in their original text runs so Arabic shaping
        // can join glyphs correctly; only wrap whole lines for the reveal.
        titleSplits[item.id] = new SplitText(`.title-${item.id}`, { type: "lines", mask: "lines" });
        descriptionSplits[item.id] = new SplitText(`.description-${item.id}`, { type: "lines", mask: "lines" });
      });

      const positions = isMobile
        ? [[22, 32], [28, 38], [36, 46], [45, 55], [52, 62], [60, 70], [69, 79]]
        : [[6, 26], [16, 36], [26, 46], [35, 55], [45, 65], [55, 75], [65, 85]];

      items.forEach((item, index) => {
        const [start, end] = positions[index];
        const isTop = topJourneyData.some((topItem) => topItem.id === item.id);
        const timeline = gsap.timeline({
          scrollTrigger: { trigger: section, start: `${start}% 30%`, end: `${end}% 50%`, scrub: true },
        });

        timeline
          .to(`.jl-${item.id}`, { scaleY: 1, duration: animationDuration * 0.4 })
          .to(`.jd-${item.id}`, { scale: 1, duration: animationDuration * 0.4 }, "<")
          .fromTo(titleSplits[item.id].lines, { y: 100 }, {
            y: 0,
            delay: isTop ? -0.8 * animationDuration : 0,
            duration: animationDuration,
            stagger: 0.02,
            ease: "power2.out",
          })
          .fromTo(descriptionSplits[item.id].lines, { y: 100 }, {
            y: 0,
            duration: animationDuration,
            stagger: 0.02,
            ease: "power2.out",
          }, "<");
      });

      handleResize = () => ScrollTrigger.refresh();
      window.addEventListener("resize", handleResize);
    }, section);

    return () => {
      Object.values(titleSplits).forEach((split) => split.revert());
      Object.values(descriptionSplits).forEach((split) => split.revert());
      if (handleResize) window.removeEventListener("resize", handleResize);
      context.revert();
    };
  }, [animationDuration, items, reducedMotion]);

  const activeStyle = { backgroundColor: activeColor };
  const mutedTextStyle = { color: mutedTextColor };
  const toPersianDigits = (value) => value.replace(/[0-9]/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[digit]);

  return (
    <section
      ref={sectionRef}
      id="journey"
      dir="rtl"
      className="relative h-[200vw] w-full text-right font-(family-name:--vazirt) max-[600px]:h-[400vh]"
      style={{ color: textColor, backgroundColor }}
    >
      <div dir="rtl" className="sticky top-0 h-screen w-screen overflow-hidden pt-[10%] max-[600px]:top-[5%]">
        <div
          ref={sliderRef}
          className="mr-[2vw] flex h-[30vw] w-[240vw] items-center gap-[5vw] px-[5vw] max-[600px]:h-[80vh] max-[600px]:w-[800vw] max-[600px]:px-[7vw]"
        >
          <div className="h-full w-[30vw] overflow-hidden rounded-[1vw] max-[600px]:h-[65vw] max-[600px]:w-[85vw] max-[600px]:rounded-[5vw]">
            <img src={imageUrl} alt={imageAlt} draggable={false} className="h-full w-full object-cover" />
          </div>

          <div className="relative h-full w-full">
            <div className="absolute left-0 top-[49%] flex h-fit w-full -translate-y-1/2 items-center">
              <div className="h-[.8vw] w-[.8vw] rounded-full max-[600px]:size-[2vw]" style={activeStyle} />
              <div className="journey-line h-px w-0 rounded-full" style={activeStyle} />
              <div className="h-[.8vw] w-[.8vw] rounded-full max-[600px]:size-[2vw]" style={activeStyle} />
            </div>

            <div className="flex h-1/2 w-full items-center justify-start gap-[.5vw]">
              <div className="h-full w-[20%] pt-[2vw] max-[600px]:h-fit max-[600px]:pt-[5vw]">
                <h2 className="w-[65%] font-(family-name:--vazirb) text-[3vw] leading-[.95] max-[600px]:text-[8.5vw]">{title}</h2>
              </div>
              <div className="flex h-full w-full gap-x-[15vw] max-[600px]:gap-x-[40vw]">
                {topJourneyData.map((item) => (
                  <div key={item.id} className="relative h-full w-[30vw] px-[3vw] max-[600px]:flex max-[600px]:w-[70vw] max-[600px]:flex-col max-[600px]:px-[7vw]">
                    <div className="absolute bottom-0 left-0 top-0 h-full w-full">
                      <div className={`jd-${item.id} absolute right-0 top-0 z-10 aspect-square !h-[1vw] !w-[1vw] translate-x-1/2 -translate-y-1/2 rounded-full max-[600px]:!h-[2.5vw] max-[600px]:!w-[2.5vw]`} style={activeStyle} />
                      <div className={`jl-${item.id} absolute right-0 top-0 h-[94%] w-px origin-bottom rounded-full`} style={activeStyle} />
                    </div>
                    <div className="mt-[-1vw] space-y-[1vw] max-[600px]:mt-[-2vw]">
                      <h3 className={`title-${item.id} font-(family-name:--vazirb) text-[2.5vw] leading-none max-[600px]:text-[6.4vw]`}>{toPersianDigits(item.year)} {item.month}</h3>
                      <p className={`description-${item.id} w-[90%] text-[1.5vw] leading-[1.15] max-[600px]:text-[4.8vw]`} style={mutedTextStyle}>{item.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex h-1/2 w-full items-center justify-start">
              <div className="h-full w-[34%] pt-[2vw] max-[600px]:w-[30%] max-[600px]:pt-[5vw]">
                <p className="text-[1.65vw] leading-none max-[600px]:text-[4.2vw]" style={mutedTextStyle}>{periodLabel}</p>
              </div>
              <div className="ml-[7vw] flex h-full w-full gap-x-[20vw] max-[600px]:ml-[7vw] max-[600px]:gap-x-[40vw]">
                {bottomJourneyData.map((item) => (
                  <div key={item.id} className="relative h-full w-[25vw] px-[3vw] max-[600px]:w-[70vw] max-[600px]:px-[7vw]">
                    <div className="absolute bottom-[-1%] left-0 h-full w-full">
                      <div className={`jl-${item.id} absolute right-0 top-0 h-[94%] w-px origin-top rounded-full max-[600px]:h-[94%]`} style={activeStyle} />
                      <div className={`jd-${item.id} absolute right-0 top-[94%] z-10 aspect-square !h-[1vw] !w-[1vw] translate-x-1/2 -translate-y-1/2 rounded-full max-[600px]:!h-[2.5vw] max-[600px]:!w-[2.5vw]`} style={activeStyle} />
                    </div>
                    <div className="flex h-full w-full flex-col justify-end space-y-[1vw]">
                      <h3 className={`title-${item.id} font-(family-name:--vazirb) text-[2.5vw] leading-none max-[600px]:text-[6.4vw]`}>{toPersianDigits(item.year)} {item.month}</h3>
                      <p className={`description-${item.id} w-[90%] text-[1.5vw] leading-[1.15] max-[600px]:text-[4.8vw]`} style={mutedTextStyle}>{item.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
