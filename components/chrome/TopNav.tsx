"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { GiveButton } from "@/lib/giveMiamiDay";
import { noArrow } from "@/lib/label";

// Canonical top nav, ported 1:1 from the hand-copied block in the prototype.
// Active link is derived from the current path instead of a per-file .active.
export function TopNav({
  give,
  camp,
}: {
  give: GiveButton;
  camp: { label: string; href: string } | null;
}) {
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="topnav" role="banner">
      <div className="topnav-inner">
        <Link
          href="/"
          className="wordmark"
        >
          <Image
            className="pen"
            src="/assets/cgscic-logo.png"
            alt="CGSC Instructional Center logo"
            width={273}
            height={200}
            priority
          />
          <span className="text">
            <span className="top">Instructional Center</span>
            <span className="bot">Coconut Grove Sailing Club · 1946</span>
          </span>
        </Link>
        <nav className="topnav-links" aria-label="Primary">
          <Link href="/" className={isActive("/") ? "active" : undefined}>
            Home
          </Link>
          <Link
            href="/register"
            className={isActive("/register") ? "active" : undefined}
          >
            Register
          </Link>
          <Link
            href="/about"
            className={isActive("/about") ? "active" : undefined}
          >
            About Us
          </Link>
          <div className="nav-item">
            <Link
              href="/programs"
              className={isActive("/programs") ? "active" : undefined}
            >
              Programs
            </Link>
            <div className="nav-dropdown">
              <Link href="/programs/adult-sailing">Adult Sailing</Link>
              <Link href="/programs/race-team">Racing Teams</Link>
              <Link href="/programs/camps-coaching">Youth Sailing</Link>
              {camp ? <Link href={camp.href}>{camp.label}</Link> : null}
              <Link href="/programs/parent-guide">Parent Guide</Link>
              <Link href="/camp-policies">Camp Policies</Link>
            </div>
          </div>
          <Link
            href="/calendar"
            className={isActive("/calendar") ? "active" : undefined}
          >
            Calendar
          </Link>
          {/* The Give button follows the campaign date switch and can leave
              the site; this link always reaches the giving page itself. */}
          <Link
            href="/giving"
            className={isActive("/giving") ? "active" : undefined}
          >
            Giving
          </Link>
          <Link
            href="/contact"
            className={isActive("/contact") ? "active" : undefined}
          >
            Contact
          </Link>
        </nav>
        <a href={give.href} className="topnav-cta">
          {noArrow(give.label)}
        </a>
        <button
          className="topnav-burger"
          aria-label="Open menu"
          aria-expanded="false"
          aria-controls="mobile-drawer"
          data-action="open-drawer"
          type="button"
        >
          <span></span>
        </button>
      </div>
    </header>
  );
}
