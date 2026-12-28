import Image from "next/image";
import Link from "next/link";
import type { GiveButton } from "@/lib/giveMiamiDay";
import { noArrow } from "@/lib/label";

// Canonical mobile drawer, ported 1:1. Open/close is wired by SiteScripts via
// the data-action / data-drawer-link attributes (same as the prototype).
export function MobileDrawer({
  give,
  camp,
}: {
  give: GiveButton;
  camp: { label: string; href: string } | null;
}) {
  return (
    <div className="mobile-drawer" id="mobile-drawer" role="dialog" aria-modal="true" aria-label="Menu" aria-hidden="true">
      <div className="mobile-drawer-head">
        <div className="wordmark">
          <Image
            className="pen"
            src="/assets/cgscic-logo.png"
            alt="CGSC Instructional Center logo"
            width={273}
            height={200}
          />
          <span className="text">
            <span className="top">Instructional Center</span>
            <span className="bot">Coconut Grove Sailing Club · 1946</span>
          </span>
        </div>
        <button
          className="mobile-drawer-close"
          data-action="close-drawer"
          aria-label="Close menu"
          type="button"
        >
          ×
        </button>
      </div>
      <nav aria-label="Mobile">
        <Link href="/" data-drawer-link>
          Home
        </Link>
        <Link href="/register" data-drawer-link>
          Register
        </Link>
        <Link href="/about" data-drawer-link>
          About Us
        </Link>
        <Link href="/programs" data-drawer-link>
          Programs
        </Link>
        <Link href="/programs/adult-sailing" className="drawer-sub" data-drawer-link>
          Adult Sailing
        </Link>
        <Link href="/programs/race-team" className="drawer-sub" data-drawer-link>
          Racing Teams
        </Link>
        <Link
          href="/programs/camps-coaching"
          className="drawer-sub"
          data-drawer-link
        >
          Youth Sailing
        </Link>
        {camp ? (
          <Link href={camp.href} className="drawer-sub" data-drawer-link>
            {camp.label}
          </Link>
        ) : null}
        <Link href="/programs/parent-guide" className="drawer-sub" data-drawer-link>
          Parent Guide
        </Link>
        <Link href="/camp-policies" className="drawer-sub" data-drawer-link>
          Camp Policies
        </Link>
        <Link href="/calendar" data-drawer-link>
          Calendar
        </Link>
        <Link href="/giving" data-drawer-link>
          Giving
        </Link>
        <Link href="/contact" data-drawer-link>
          Contact
        </Link>
      </nav>
      <a href={give.href} className="drawer-cta" data-drawer-link>
        {noArrow(give.label)}
      </a>
    </div>
  );
}
