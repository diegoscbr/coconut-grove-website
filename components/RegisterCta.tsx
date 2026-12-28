import type { RegisterLink } from "@/lib/seasons";
import { noArrow } from "@/lib/label";

/** A register button. Clubspot opens in a new tab; our own pages do not. */
export function RegisterCta({ cta, className }: { cta: RegisterLink; className: string }) {
  return (
    <a
      href={cta.href}
      className={className}
      {...(cta.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {noArrow(cta.label)}
    </a>
  );
}
