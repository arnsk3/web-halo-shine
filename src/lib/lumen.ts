import lumenHero from "@/assets/lumen-hero.jpg";

// Real artifacts for Lumen. Leave null until the owner supplies a working URL / real figures.
export const LUMEN_LINKS: { demo: string | null; repo: string | null } = { demo: null, repo: null };

export type LumenVisual = {
  /** "illustration" = drawn concept art; "screenshot" = a real capture of the running app. */
  kind: "illustration" | "screenshot";
  src: string;
  alt: string;
  caption: string;
};

/**
 * The Lumen page's hero image. When a real screenshot of the running app exists,
 * upload it, point `src` at the new pointer, set `kind` to "screenshot", and rewrite
 * `alt`/`caption` to describe what the capture actually shows. The labelling rule
 * below is checked by src/test/lumen-rules.test.ts.
 */
export const LUMEN_VISUAL: LumenVisual = {
  kind: "illustration",
  src: lumenHero,
  alt: "Illustration: stacks of documents broken into connected nodes that converge into one answer, with threads linking back to source pages",
  caption: "Concept illustration · not a product screenshot",
};

/** An illustration must never read as product evidence; a screenshot must never read as a drawing. */
export const lumenVisualIsHonestlyLabelled = (v: LumenVisual = LUMEN_VISUAL) =>
  v.kind === "illustration"
    ? /not a product screenshot/i.test(v.caption) && /^Illustration:/i.test(v.alt)
    : !/illustration/i.test(v.caption) && /screenshot/i.test(v.caption);

export type EvalRow = { set: string; hitRate: string | null; groundedness: string | null; notes: string };
export const LUMEN_EVAL: EvalRow[] = [
  { set: "Answerable questions (in-corpus)", hitRate: null, groundedness: null, notes: "Questions whose answer exists in the document set." },
  { set: "Unanswerable questions (out-of-corpus)", hitRate: null, groundedness: null, notes: "Should return “insufficient evidence”, not a guess." },
];

export const LUMEN_FAILURES: { title: string; handling: string | null }[] = [
  { title: "Failure case 1", handling: null },
  { title: "Failure case 2", handling: null },
  { title: "Failure case 3", handling: null },
];

/** "Deployed" is only allowed when both a live demo and a code repository exist. */
export const lumenStatus = (links = LUMEN_LINKS) => (links.demo && links.repo ? "Deployed" : "In Build");
