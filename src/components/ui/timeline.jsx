"use client";

import { useEffect, useMemo, useRef, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText);
}

const monthOrder = {
  مارس: 3,
  آوریل: 4,
  مه: 5,
  سپتامبر: 9,
  اکتبر: 10,
  نوامبر: 11,
  ژوئیه: 7,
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
).concat({
  id: "journey-finish",
  year: "ادامه مسیر",
  month: "",
  content: "مسیر یادگیری شما در غزل ادامه دارد.",
  isFinish: true,
});
const alternatingTopJourneyData = allJourneyItems.filter((_, index) => index % 2 === 0);
const alternatingBottomJourneyData = allJourneyItems.filter((_, index) => index % 2 === 1);
const milestoneSlotClass = "w-[50vw] shrink-0 px-[3vw] max-[600px]:w-[100vw] max-[600px]:px-[7vw]";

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
  title = "چرا موسسه زبان غزل؟",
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
      // Keep the end of the track inside the viewport so the last milestones
      // cannot slide past the reader before their reveal completes.
      const slidePercent = isMobile ? 74 : 65;
      const lineWidth = "82%";
      const lineStart = isMobile ? "top 30%" : "top 25%";
      const lineEnd = "bottom bottom";
      const trackFollowDelay = 0.16;

      if (reducedMotion) {
        const reducedTimeline = gsap.timeline({
          scrollTrigger: { trigger: section, start: lineStart, end: lineEnd, scrub: true },
          defaults: { ease: "none" },
        });
        reducedTimeline
          .fromTo(".journey-line", { width: 0 }, { width: lineWidth }, 0)
          .fromTo(sliderRef.current, { xPercent: 0 }, { xPercent: slidePercent, duration: 1 - trackFollowDelay }, trackFollowDelay);
        items.forEach((item) => {
          reducedTimeline.fromTo(`.jl-${item.id}`, { scaleY: 0 }, { scaleY: 1 }, 0);
        });
        return;
      }

      items.forEach((item) => {
        gsap.set(`.jl-${item.id}`, {
          scaleY: 0,
          transformOrigin: alternatingTopJourneyData.some((topItem) => topItem.id === item.id) ? "bottom bottom" : "top top",
        });
        // Keep Persian letters in their original text runs so Arabic shaping
        // can join glyphs correctly; only wrap whole lines for the reveal.
        titleSplits[item.id] = new SplitText(`.title-${item.id}`, { type: "lines", mask: "lines" });
        descriptionSplits[item.id] = new SplitText(`.description-${item.id}`, { type: "lines", mask: "lines" });
      });

      const horizontalTrack = section.querySelector(".journey-line")?.parentElement;
      if (horizontalTrack) {
        // Keep the horizontal movement tied to the entire scroll interval.
        // Milestone reveals are short events placed along that same interval.
        const horizontalDuration = 1;
        const connectorDuration = 0.025;
        const textDuration = Math.min(0.05, animationDuration * 0.08);
        const firstRevealAt = Math.max(0.08, trackFollowDelay - 0.04);
        const lastRevealAt = 0.72;
        const lineLead = 0.015;
        const progressTimeline = gsap.timeline({
          scrollTrigger: { trigger: section, start: lineStart, end: lineEnd, scrub: true },
        });

        // The data order alternates between the visual top and bottom rows.
        const visualJourneyItems = allJourneyItems;
        visualJourneyItems.forEach((item, index) => {
          // Reveal the closing label early enough to be fully visible when the
          // line reaches its endpoint.
          const regularMilestoneCount = visualJourneyItems.length - 1;
          const passedAt = item.isFinish
            ? lastRevealAt
            : firstRevealAt +
              (index / (regularMilestoneCount - 1)) * (lastRevealAt - firstRevealAt);
          const connectorStart = Math.max(0, passedAt - lineLead);
          const textStart = connectorStart + connectorDuration;

          const connector = section.querySelector(`.jl-${item.id}`);
          if (item.isFinish) {
            progressTimeline
              .fromTo(titleSplits[item.id].lines, { y: 100 }, {
                y: 0,
                duration: textDuration,
                stagger: 0.02,
                ease: "power2.out",
              }, connectorStart)
              .fromTo(descriptionSplits[item.id].lines, { y: 100 }, {
                y: 0,
                duration: textDuration,
                stagger: 0.02,
                ease: "power2.out",
              }, connectorStart);
            return;
          }

          progressTimeline
            .to(connector, { scaleY: 1, duration: connectorDuration, ease: "none" }, connectorStart)
            .fromTo(titleSplits[item.id].lines, { y: 100 }, {
              y: 0,
              duration: textDuration,
              stagger: 0.02,
              ease: "power2.out",
            }, textStart)
            .fromTo(descriptionSplits[item.id].lines, { y: 100 }, {
              y: 0,
              duration: textDuration,
              stagger: 0.02,
              ease: "power2.out",
            }, textStart);
        });

        progressTimeline
          .fromTo(section.querySelector(".journey-line"), { width: 0 }, { width: lineWidth, duration: horizontalDuration, ease: "none" }, 0)
          .fromTo(sliderRef.current, { xPercent: 0 }, {
            xPercent: slidePercent,
            duration: horizontalDuration - trackFollowDelay,
            ease: "none",
          }, trackFollowDelay);
      }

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
      className="relative h-[420vw] w-full text-right font-(family-name:--vazirt) max-[600px]:h-[800vh]"
      style={{ color: textColor, backgroundColor }}
    >
      <div dir="rtl" className="sticky top-0 h-screen w-screen overflow-hidden pt-[10%] max-[600px]:top-[5%]">
        <div
          ref={sliderRef}
          className="mr-[2vw] flex h-[30vw] w-[400vw] items-center gap-[5vw] px-[5vw] max-[600px]:h-[80vh] max-[600px]:w-[950vw] max-[600px]:px-[7vw]"
        >
          <div
            aria-hidden="true"
            className="h-full w-[7vw] shrink-0 rounded-[1vw] bg-gradient-to-b from-[#ff005d] via-[#e000d2] to-[#8c00ff] shadow-[0_0_40px_rgba(180,0,255,0.22)] max-[600px]:h-[65vw] max-[600px]:w-[12vw] max-[600px]:rounded-[4vw]"
          />

          <div className="relative h-full w-[360vw] max-[600px]:w-[800vw]">
            <div className="absolute left-[20.5vw] top-[49%] flex h-fit w-[calc(100%-20.5vw)] -translate-y-1/2 items-center">
              <div className="journey-line h-px w-0 rounded-full" style={activeStyle} />
            </div>

              <div className="flex h-1/2 w-full items-center justify-start">
              <div className="h-full w-[36vw] shrink-0 pt-[2vw] max-[600px]:h-fit max-[600px]:w-[82vw] max-[600px]:pt-[5vw]">
                <h2 className="w-full font-(family-name:--vazirb) text-[3vw] leading-[.95] max-[600px]:text-[6vw]">{title}</h2>
              </div>
              <div className="flex h-full w-full">
                {alternatingTopJourneyData.map((item) => (
                  <div key={item.id} className={`relative h-full ${milestoneSlotClass} max-[600px]:flex max-[600px]:flex-col`}>
                    <div className="absolute bottom-0 left-0 top-0 h-full w-full">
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
              <div className="h-full w-[71.5vw] pt-[2vw] max-[600px]:w-[135vw] max-[600px]:pt-[5vw]">
                <p className="text-[1.65vw] leading-none max-[600px]:text-[4.2vw]" style={mutedTextStyle}>{periodLabel}</p>
              </div>
              <div className="flex h-full w-full">
                {alternatingBottomJourneyData.filter((item) => !item.isFinish).map((item) => (
                  <div key={item.id} className={`relative h-full ${milestoneSlotClass}`}>
                    <div className="absolute bottom-[-1%] left-0 h-full w-full">
                      <div className={`jl-${item.id} absolute right-0 top-0 h-[94%] w-px origin-top rounded-full max-[600px]:h-[94%]`} style={activeStyle} />
                    </div>
                    <div className="flex h-full w-full flex-col justify-end space-y-[1vw]">
                      <h3 className={`title-${item.id} font-(family-name:--vazirb) text-[2.5vw] leading-none max-[600px]:text-[6.4vw]`}>{toPersianDigits(item.year)} {item.month}</h3>
                      <p className={`description-${item.id} w-[90%] text-[1.5vw] leading-[1.15] max-[600px]:text-[4.8vw]`} style={mutedTextStyle}>{item.content}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {allJourneyItems.filter((item) => item.isFinish).map((item) => (
              <div
                key={item.id}
                className="absolute left-[60vw] top-[49%] z-10 w-[45vw] -translate-y-full px-[3vw] pb-[1vw] max-[600px]:left-[55vw] max-[600px]:w-[100vw] max-[600px]:px-[7vw] max-[600px]:pb-[3vw]"
              >
                <div className="flex w-full flex-col space-y-[1vw]">
                  <h3 className={`title-${item.id} font-(family-name:--vazirb) text-[2.5vw] leading-none max-[600px]:text-[6.4vw]`}>{item.year}</h3>
                  <p className={`description-${item.id} w-[90%] text-[1.5vw] leading-[1.15] max-[600px]:text-[4.8vw]`} style={mutedTextStyle}>{item.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
