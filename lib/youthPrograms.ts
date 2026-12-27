// Ages, days and fees for every youth program, read from the youth page's own
// content. The program finder and the parent guide table both use this list, so
// they cannot disagree.
import { FALL_YOUTH_CONTENT, type FallYouthProgram } from "@/lib/content/fallYouth";

export type YouthProgram = FallYouthProgram & {
  ageLabel: string;
  memberFee: string;
  nonMemberFee: string;
};

const MEMBER_FEE_RE = /Member \$([\d,]+)\s*\|\s*Non-Member \$([\d,]+)/;
const FLAT_FEE_RE = /^\$([\d,]+)$/;

const toNumber = (text: string) => Number(text.replace(/,/g, ""));
const money = (n: number) => `$${n.toLocaleString("en-US")}`;

function range(values: number[]): string {
  const low = Math.min(...values);
  const high = Math.max(...values);
  return low === high ? money(low) : `${money(low)}–${money(high)}`;
}

/**
 * Throws on a fee it cannot read. Every route is prerendered, so a bad fee
 * fails `npm run build` instead of misquoting a price to a parent.
 */
function withFacts(program: FallYouthProgram): YouthProgram {
  const member: number[] = [];
  const nonMember: number[] = [];
  for (const { fee } of program.options) {
    const split = MEMBER_FEE_RE.exec(fee);
    // One price for everyone, e.g. Home School Sailing.
    const flat = FLAT_FEE_RE.exec(fee.trim());
    if (!split && !flat) {
      throw new Error(
        `[youth-programs] "${program.name}": fee "${fee}" does not match ` +
          `"Member $X | Non-Member $Y" or "$X". Update the parser or the fee copy.`,
      );
    }
    member.push(toNumber((split ?? flat)![1]));
    nonMember.push(toNumber(split ? split[2] : flat![1]));
  }
  return {
    ...program,
    ageLabel: program.maxAge ? `${program.minAge}–${program.maxAge}` : `${program.minAge}+`,
    memberFee: range(member),
    nonMemberFee: range(nonMember),
  };
}

// Reading order of the youth page.
export const YOUTH_PROGRAMS: YouthProgram[] = [
  ...FALL_YOUTH_CONTENT.optiSection.programs,
  ...FALL_YOUTH_CONTENT.beyondSection.programs,
  ...FALL_YOUTH_CONTENT.moreWaysSection.programs,
].map(withFacts);
