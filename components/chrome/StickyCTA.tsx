"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import type { GiveButton } from "@/lib/giveMiamiDay";
import { noArrow } from "@/lib/label";

const NAV_HEIGHT = 68;
const BAR_HEIGHT = 90;
const PAGE_REGISTER = 'main a[href*="theclubspot.com"], main a[href="/register"]';

/**
 * Phone bar with Register and Give. Requires <body class="has-sticky-cta">.
 * It makes way for the page's own Register buttons, so Give never covers one:
 *   button fully in view  -> hide the bar
 *   button under the bar  -> show Register only
 *   otherwise             -> show both
 */
export function StickyCTA({
  give,
  registerTargets,
}: {
  give: GiveButton;
  registerTargets: Record<string, string>;
}) {
  const pathname = usePathname();
  const [show, setShow] = useState<"both" | "register" | "none">("both");
  const href = registerTargets[pathname] ?? "/register";
  const external = href.startsWith("http");

  useEffect(() => {
    const update = () => {
      const buttons = [...document.querySelectorAll(PAGE_REGISTER)]
        .map((link) => link.getBoundingClientRect())
        .filter((box) => box.width > 0);
      if (buttons.some((b) => b.top >= NAV_HEIGHT && b.bottom <= innerHeight + 1)) {
        setShow("none");
      } else if (buttons.some((b) => b.bottom > innerHeight - BAR_HEIGHT && b.top < innerHeight)) {
        setShow("register");
      } else {
        setShow("both");
      }
    };
    // Also runs once on start, and when the program finder changes the page height.
    const resize = new ResizeObserver(update);
    resize.observe(document.getElementById("main") ?? document.body);
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => {
      resize.disconnect();
      removeEventListener("scroll", update);
      removeEventListener("resize", update);
    };
  }, [pathname]);

  return (
    <div
      className={`mobile-sticky-cta${show === "none" ? " away" : ""}`}
      role="region"
      aria-label="Quick actions"
    >
      <a
        href={href}
        className="sticky-register"
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        Register
      </a>
      {show === "register" ? null : (
        <a href={give.href} className="sticky-give">
          {noArrow(give.label)}
        </a>
      )}
    </div>
  );
}
