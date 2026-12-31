import Image from "next/image";
import Link from "next/link";
import { ProgramFinder } from "@/components/ProgramFinder";
import { RegisterCta } from "@/components/RegisterCta";
import { FALL_YOUTH_CONTENT } from "@/lib/content/fallYouth";
import {
  FALL,
  canRegister,
  fallCta,
  fallLine,
  formatDates,
  openCampSessions,
} from "@/lib/seasons";
import { YOUTH_PROGRAMS } from "@/lib/youthPrograms";
import { noArrow } from "@/lib/label";

/**
 * 2026 Fall Youth Sailing — the full body of the Youth Sailing page.
 * Copy lives in lib/content/fallYouth.ts; styles are shared with the
 * Summer Camp / Adult Sailing card systems (.camp-* / .course-* in globals.css).
 */

export function FallYouth2026() {
  const {
    header,
    familyNote,
    pathwayImage,
    optiSection,
    beyondSection,
    faq,
    readyToRace,
    registration,
    contact,
  } = FALL_YOUTH_CONTENT;
  const open = canRegister(FALL);
  const campDates = openCampSessions().map(formatDates).join(" and ");

  return (
    <>
      {/* Header card + note to families */}
      <section className="panel grey" id="fall-youth">
        {/* Legacy anchor — old links to /programs/camps-coaching#summer-camp
            (emails, socials, search results) land here instead of page top. */}
        <span id="summer-camp" aria-hidden="true" />
        <div className="container">
          <div className="camp-hero">
            <h2 className="camp-hero-title">{open ? header.title : "Youth Sailing"}</h2>
            <div className="chips-row camp-hero-chips">
              <span className="chip accent">{open ? formatDates(FALL) : fallLine()}</span>
            </div>
            <p className="camp-hero-cta">
              <RegisterCta
                cta={fallCta(header.ctaLabel)}
                className={open ? "btn-register" : "btn-ghost"}
              />
              {open ? <small>{header.ctaNote}</small> : null}
            </p>
            {campDates ? (
              <p className="camp-hero-cta">
                <Link href="/winter-camp" className={open ? "btn-ghost" : "btn-light"}>
                  Winter Break Camp: {campDates}
                </Link>
              </p>
            ) : null}
            <p className="camp-guide-link">
              <Link href={header.parentGuideHref} className="link-more">
                {header.parentGuideLabel}
              </Link>
            </p>
            <p className="camp-guide-link">
              <Link href={header.campPoliciesHref} className="link-more">
                {header.campPoliciesLabel}
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Programs come first, then the background reading. */}
      <section className="panel" id="programs">
        {/* Old section links land on the list that replaced those sections. */}
        <span id="opti" aria-hidden="true" />
        <span id="more-ways" aria-hidden="true" />
        <div className="container">
          <h2 className="section-headline">Find a program</h2>
          <p className="section-sub">
            {open
              ? "Prices are for the fall 2026 season."
              : "These are the fall 2026 programs and prices. Ask us what runs next."}
          </p>
          <ProgramFinder
            programs={YOUTH_PROGRAMS}
            registerHref={open ? FALL.registrationUrl : null}
          />
        </div>
      </section>

      {/* The letter is about the fall season, so it leaves with it. */}
      {open ? (
        <section className="panel grey">
          <div className="container">
            <div className="camp-block">
              <h3 className="camp-sub">{familyNote.headline}</h3>
              {familyNote.paragraphs.map((para, i) => (
                <p key={i} className="intro-prose">
                  {para}
                </p>
              ))}
              <p className="intro-prose">
                <b>{familyNote.signature.name}</b>
                <br />
                {familyNote.signature.role}
                <br />
                {familyNote.signature.org}
              </p>
            </div>
          </div>
        </section>
      ) : null}

      {/* The Pathway Beyond Opti */}
      <section className={open ? "panel" : "panel grey"} id="beyond-opti">
        <div className="container">
          <h2 className="section-headline">{optiSection.headline}</h2>
          <p className="camp-lead">{optiSection.sub}</p>
          <p className="intro-prose" style={{ marginBottom: 48 }}>
            {optiSection.intro}
          </p>
          <h2 className="section-headline">{beyondSection.headline}</h2>
          <p className="intro-prose">{beyondSection.intro}</p>
          <Image
            src={pathwayImage.src}
            alt={pathwayImage.alt}
            width={1440}
            height={1080}
            className="camp-photo"
            sizes="(max-width: 960px) 100vw, 880px"
          />
          <h3 className="camp-sub" style={{ marginTop: 40 }}>
            {beyondSection.windsurfingLead.headline}
          </h3>
          <p className="intro-prose">{beyondSection.windsurfingLead.body}</p>
        </div>
      </section>

      {/* FAQ */}
      <section className={open ? "panel grey" : "panel"} id="faq">
        <div className="container">
          <h2 className="section-headline">{faq.headline}</h2>
          <div className="faq-accordion">
            {faq.items.map((item, i) => (
              <details key={i} className="faq-item">
                <summary>{item.question}</summary>
                <div className="faq-body">
                  <p>{item.answer}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Ready to Race? */}
      <section className={open ? "panel" : "panel grey"} id="racing">
        <div className="container">
          <h2 className="section-headline">{readyToRace.headline}</h2>
          <p className="intro-prose">{readyToRace.intro}</p>
          <p className="camp-lead">{readyToRace.listLead}</p>
          <ul className="camp-list">
            {readyToRace.fleets.map((fleet, i) => (
              <li key={i}>
                <b>{fleet.name}:</b> {fleet.detail}
              </li>
            ))}
          </ul>
          <p className="camp-hero-cta">
            <Link href={readyToRace.ctaHref} className="btn-register">
              {noArrow(readyToRace.ctaLabel)}
            </Link>
          </p>
        </div>
      </section>

      {/* Registration + contact */}
      <section className="panel charcoal" id="register">
        <div className="container">
          <h2 className="section-headline">{registration.headline}</h2>
          <p className="camp-hero-cta">
            <RegisterCta cta={fallCta(registration.ctaLabel)} className="btn-register" />
          </p>
          <p className="section-sub">
            {contact.headline}
            <br />
            <b>{contact.name}</b>, {contact.role}
            <br />
            <a href={contact.emailHref}>{contact.emailText}</a> |{" "}
            <a href={contact.phoneHref}>{contact.phoneText}</a>
          </p>
        </div>
      </section>
    </>
  );
}
