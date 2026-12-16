"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

function NavItemRenderer({ item, pathname, activeHref, depth }) {
  const hasChildren = item.items?.length > 0;
  const isActive = item.href.startsWith("#") ? activeHref === item.href : pathname === item.href;

  if (hasChildren) {
    return (
      <div className="w-full space-y-1">
        <div className={cn("flex items-center gap-2 text-sm", depth === 0 ? "py-2 font-semibold text-foreground" : "py-1.5 font-medium text-muted-foreground")}>
          {item.icon && <item.icon className={cn(depth === 0 ? "h-4 w-4" : "h-3.5 w-3.5")} />}
          {item.title}
        </div>
        <div className="space-y-1 border-r border-black/30 pr-2">
          {item.items.map((subItem, index) => (
            <NavItemRenderer key={subItem.href !== "#" ? subItem.href : `${subItem.title}-${index}`} item={subItem} pathname={pathname} activeHref={activeHref} depth={depth + 1} />
          ))}
        </div>
      </div>
    );
  }

  return (
    <a href={item.href} onClick={item.href.startsWith("#") ? (event) => {
      const target = document.getElementById(item.href.slice(1));
      if (!target) return;
      event.preventDefault();
      window.__courseMenuScroll = true;
      window.clearTimeout(window.__courseMenuScrollTimer);
      window.__courseMenuScrollTimer = window.setTimeout(() => { window.__courseMenuScroll = false; }, 2200);
      window.history.replaceState(null, "", item.href);
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    } : undefined} className={cn("w-fit flex items-center gap-2 rounded-md text-sm transition-colors", depth === 0 ? "px-3 py-2" : "px-3 py-1.5", isActive ? "bg-muted font-medium text-foreground" : "text-muted-foreground hover:bg-muted/50 hover:text-foreground")}>
      {item.icon && <item.icon className={cn(depth === 0 ? "h-4 w-4" : "h-3.5 w-3.5")} />}
      {item.title}
    </a>
  );
}

export function SidebarLight({ items, className }) {
  const [pathname, setPathname] = React.useState("");
  const [activeHref, setActiveHref] = React.useState("");

  React.useEffect(() => {
    setPathname(window.location.pathname);

    const scrollContainer = document.querySelector("[data-course-content]");
    if (!scrollContainer) return;

    const links = items.flatMap((item) => item.items?.length ? item.items : [item]);
    const targets = links
      .filter((item) => item.href.startsWith("#"))
      .map((item) => ({ href: item.href, element: document.getElementById(item.href.slice(1)) }))
      .filter(({ element }) => element);

    const updateActiveItem = () => {
      const containerTop = scrollContainer.getBoundingClientRect().top;
      const activationLine = containerTop + Math.min(140, scrollContainer.clientHeight * 0.25);
      let activeTarget = targets[0];

      for (const target of targets) {
        if (target.element.getBoundingClientRect().top <= activationLine) activeTarget = target;
        else break;
      }

      if (activeTarget) setActiveHref(activeTarget.href);
    };

    updateActiveItem();
    scrollContainer.addEventListener("scroll", updateActiveItem, { passive: true });
    window.addEventListener("resize", updateActiveItem);

    return () => {
      scrollContainer.removeEventListener("scroll", updateActiveItem);
      window.removeEventListener("resize", updateActiveItem);
    };
  }, [items]);

  return (
    <aside dir="rtl" className={cn("w-full", className)}>
      <nav aria-label="فهرست اطلاعات دوره" className="space-y-5">
        {items.map((item, index) => <NavItemRenderer key={item.href !== "#" ? item.href : `${item.title}-${index}`} item={item} pathname={pathname} activeHref={activeHref} depth={0} />)}
      </nav>
    </aside>
  );
}

export default SidebarLight;
