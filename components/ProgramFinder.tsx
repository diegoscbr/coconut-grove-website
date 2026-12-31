"use client";

import { useState } from "react";
import type { YouthProgram } from "@/lib/youthPrograms";

const BANDS = [
  { label: "All ages", from: 0, to: 99 },
  { label: "6–8", from: 6, to: 8 },
  { label: "9–11", from: 9, to: 11 },
  { label: "12–17", from: 12, to: 17 },
];

/** Programs open to any age in the band. Those that suit the whole band come first. */
function programsFor(programs: YouthProgram[], band: (typeof BANDS)[number]) {
  const upTo = (p: YouthProgram) => p.maxAge ?? 99;
  const suitsAll = (p: YouthProgram) => p.minAge <= band.from && upTo(p) >= band.to;
  const fits = programs.filter((p) => p.minAge <= band.to && upTo(p) >= band.from);
  return band === BANDS[0] ? fits : [...fits.filter(suitsAll), ...fits.filter((p) => !suitsAll(p))];
}

/** Every youth program with its age, price and register button. Works as a full list without JavaScript. */
export function ProgramFinder({
  programs,
  registerHref,
}: {
  programs: YouthProgram[];
  /** null when registration is closed */
  registerHref: string | null;
}) {
  const [band, setBand] = useState(BANDS[0]);
  const shown = programsFor(programs, band);

  return (
    <>
      <p className="finder-question" id="finder-question">
        How old is your child?
      </p>
      <div className="finder-ages" role="group" aria-labelledby="finder-question">
        {BANDS.map((option) => (
          <button
            key={option.label}
            type="button"
            aria-pressed={option === band}
            onClick={() => setBand(option)}
          >
            {option.label}
          </button>
        ))}
      </div>
      <p className="finder-count" role="status">
        {shown.length} programs
      </p>
      <ul className="finder-list">
        {shown.map((program) => (
          <li key={program.name} className="finder-row">
            <h3>{program.name}</h3>
            <p className="finder-facts">
              <b>Ages {program.ageLabel}</b> · {program.nonMemberFee}
              {program.memberFee === program.nonMemberFee ? null : (
                <span> (members {program.memberFee})</span>
              )}
            </p>
            <div className="finder-actions">
              {registerHref ? (
                <a
                  href={registerHref}
                  className="finder-register"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Register for ${program.name}`}
                >
                  Register
                </a>
              ) : null}
              <details>
                <summary>Schedule and details</summary>
                {program.description ? (
                  <p className="course-desc">{program.description}</p>
                ) : null}
                {program.options.map((option, i) => (
                  <div key={i} className="finder-option">
                    {option.label ? <p className="camp-lead">{option.label}</p> : null}
                    {option.description ? (
                      <p className="course-desc">{option.description}</p>
                    ) : null}
                    <dl className="course-meta">
                      {option.when.map((when) => (
                        <div key={when}>
                          <dt>When</dt>
                          <dd>{when}</dd>
                        </div>
                      ))}
                      <div>
                        <dt>Season Fee</dt>
                        <dd>{option.fee}</dd>
                      </div>
                    </dl>
                  </div>
                ))}
              </details>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
