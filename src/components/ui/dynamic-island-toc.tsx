"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";

type TOCItem = {
  title: string;
  href: string;
  items?: TOCItem[];
};

type DynamicIslandTOCProps = {
  items: readonly TOCItem[];
};

export function DynamicIslandTOC({ items }: DynamicIslandTOCProps) {
  const [activeHref, setActiveHref] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);
  const [progress, setProgress] = useState(0);

  const entries = useMemo(
    () => items.flatMap((item) => [
      { ...item, isGroup: true },
      ...(item.items ?? []).map((child) => ({ ...child, isGroup: false })),
    ]),
    [items],
  );

  useEffect(() => {
    const scrollContainer = document.querySelector<HTMLElement>("[data-course-content]");
    const targets = entries
      .map((item) => ({ ...item, element: document.getElementById(item.href.slice(1)) }))
      .filter((item): item is typeof item & { element: HTMLElement } => item.element !== null);

    if (!scrollContainer || targets.length === 0) return;

    const update = () => {
      const activationLine = scrollContainer.getBoundingClientRect().top + 140;
      let active = targets[0];
      for (const target of targets) {
        if (target.element.getBoundingClientRect().top <= activationLine) active = target;
        else break;
      }
      setActiveHref(active.href);
      const maxScroll = scrollContainer.scrollHeight - scrollContainer.clientHeight;
      setProgress(maxScroll > 0 ? (scrollContainer.scrollTop / maxScroll) * 100 : 0);
    };

    update();
    scrollContainer.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      scrollContainer.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [entries]);

  const activeItem = entries.find((item) => item.href === activeHref);
  const radius = 10.75;
  const circumference = 2 * Math.PI * radius;

  return (
    <>
      <AnimatePresence>
        {isExpanded && (
          <motion.button
            type="button"
            aria-label="بستن فهرست"
            className="fixed inset-0 z-[998] bg-black/20 backdrop-blur-[4px] sm:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsExpanded(false)}
          />
        )}
      </AnimatePresence>
      <div className="fixed bottom-5 left-1/2 z-[999] -translate-x-1/2 sm:hidden">
      <motion.div
        layout
        onClick={() => !isExpanded && setIsExpanded(true)}
        animate={{ width: isExpanded ? 320 : 280, height: isExpanded ? 360 : 54, borderRadius: 26 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
        className="overflow-hidden border border-black/10 bg-white text-black shadow-2xl"
      >
        {!isExpanded ? (
          <button type="button" className="flex h-full w-full items-center gap-4 px-5 text-right" aria-label="باز کردن فهرست دوره">
            <span className="h-2 w-2 shrink-0 rounded-full bg-fuchsia-700" />
            <span className="flex-1 truncate text-xs font-normal text-neutral-500">{activeItem?.title ?? "فهرست دوره"}</span>
            <svg width="24" height="24" className="-rotate-90 shrink-0">
              <circle cx="12" cy="12" r={radius} fill="none" stroke="#e5e7eb" strokeWidth="2.5" />
              <circle cx="12" cy="12" r={radius} fill="none" stroke="#a21caf" strokeWidth="2.5" strokeDasharray={circumference} strokeDashoffset={circumference * (1 - progress / 100)} strokeLinecap="round" />
            </svg>
          </button>
        ) : (
          <div dir="rtl" className="flex h-full flex-col">
            <div className="flex items-center justify-between px-5 pb-3 pt-4">
              <span className="text-[10px] font-medium text-neutral-400">فهرست دوره</span>
              <button type="button" aria-label="بستن فهرست" onClick={() => setIsExpanded(false)} className="p-1 text-neutral-500"><X className="size-5" /></button>
            </div>
            <nav aria-label="فهرست محتوای دوره" className="flex-1 overflow-y-auto px-3 pb-3" data-lenis-prevent>
              {entries.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(event) => {
                    const target = document.getElementById(item.href.slice(1));
                    if (!target) return;
                    event.preventDefault();
                    target.scrollIntoView({ behavior: "smooth", block: "start" });
                    setIsExpanded(false);
                  }}
                  className={`block rounded-lg py-2.5 transition-colors ${item.isGroup ? "px-3 text-xs font-medium text-neutral-400" : "pr-6 pl-3 text-sm"} ${activeHref === item.href ? "bg-fuchsia-50 font-medium text-fuchsia-800" : item.isGroup ? "" : "text-neutral-600 hover:bg-neutral-50"}`}
                >
                  {item.title}
                </a>
              ))}
            </nav>
          </div>
        )}
      </motion.div>
      </div>
    </>
  );
}
