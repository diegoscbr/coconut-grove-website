"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Client-side chrome behavior, ported 1:1 from prototype/js/site.js:
 * mobile drawer and in-page scrollspy.
 * Runs against the same markup/attributes the prototype used. Re-binds on
 * route change so it works across the App Router.
 */
export function SiteScripts() {
  const pathname = usePathname();

  useEffect(() => {
    const drawer = document.getElementById("mobile-drawer");
    const openBtn = document.querySelector<HTMLElement>('[data-action="open-drawer"]');
    const closeBtn = document.querySelector<HTMLElement>('[data-action="close-drawer"]');
    const behind = document.querySelectorAll<HTMLElement>(
      ".skip-link, .topnav, #main, .site-footer, .mobile-sticky-cta",
    );

    const setDrawer = (open: boolean) => {
      if (!drawer || drawer.classList.contains("open") === open) return;
      drawer.classList.toggle("open", open);
      drawer.setAttribute("aria-hidden", open ? "false" : "true");
      document.body.style.overflow = open ? "hidden" : "";
      // Keep Tab inside the menu, and return focus to the menu button on close.
      openBtn?.setAttribute("aria-expanded", String(open));
      behind.forEach((el) => {
        el.inert = open;
      });
      (open ? closeBtn : openBtn)?.focus();
    };

    const onOpen = () => setDrawer(true);
    const onClose = () => setDrawer(false);
    openBtn?.addEventListener("click", onOpen);
    closeBtn?.addEventListener("click", onClose);

    const drawerLinks = Array.from(
      document.querySelectorAll("[data-drawer-link]"),
    );
    drawerLinks.forEach((link) => link.addEventListener("click", onClose));

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && drawer?.classList.contains("open")) {
        setDrawer(false);
      }
    };
    document.addEventListener("keydown", onKey);

    // In-page anchor scrollspy for long interior pages
    let observer: IntersectionObserver | undefined;
    const scrollspy = document.querySelector("[data-scrollspy]");
    if (scrollspy && "IntersectionObserver" in window) {
      const links = Array.from(scrollspy.querySelectorAll('a[href^="#"]'));
      const byHash = new Map<string, Element[]>();
      links.forEach((a) => {
        const hash = a.getAttribute("href");
        if (!hash) return;
        if (!byHash.has(hash)) byHash.set(hash, []);
        byHash.get(hash)!.push(a);
      });
      const targets = Array.from(byHash.keys())
        .map((h) => document.getElementById(h.slice(1)))
        .filter((el): el is HTMLElement => Boolean(el));
      if (targets.length) {
        observer = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              const id = `#${entry.target.id}`;
              links.forEach((a) => a.classList.remove("active"));
              (byHash.get(id) || []).forEach((a) => a.classList.add("active"));
            });
          },
          { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
        );
        targets.forEach((el) => observer!.observe(el));
      }
    }


    return () => {
      setDrawer(false);
      openBtn?.removeEventListener("click", onOpen);
      closeBtn?.removeEventListener("click", onClose);
      drawerLinks.forEach((link) => link.removeEventListener("click", onClose));
      document.removeEventListener("keydown", onKey);
      observer?.disconnect();
    };
  }, [pathname]);

  return null;
}
