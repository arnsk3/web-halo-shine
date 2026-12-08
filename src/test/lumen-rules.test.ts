import { describe, it, expect } from "vitest";
import { lumenStatus, lumenVisualIsHonestlyLabelled, LUMEN_LINKS, LUMEN_VISUAL } from "@/lib/lumen";
describe("Lumen status", () => {
  it("is In Build without both links", () => {
    expect(lumenStatus({ demo: "https://x", repo: null })).toBe("In Build");
    expect(lumenStatus({ demo: null, repo: "https://y" })).toBe("In Build");
  });
  it("is Deployed only with demo and repo", () => expect(lumenStatus({ demo: "https://x", repo: "https://y" })).toBe("Deployed"));
  it("has no fake links today", () => expect(LUMEN_LINKS).toEqual({ demo: null, repo: null }));
});

describe("Lumen hero visual labelling", () => {
  it("labels the current concept illustration as not a product screenshot", () => {
    expect(LUMEN_VISUAL.kind).toBe("illustration");
    expect(lumenVisualIsHonestlyLabelled()).toBe(true);
  });
  it("accepts a real screenshot only when it is captioned as one", () => {
    expect(lumenVisualIsHonestlyLabelled({ kind: "screenshot", src: "x", alt: "The Lumen answer panel with three cited sources", caption: "Screenshot of my own build" })).toBe(true);
    expect(lumenVisualIsHonestlyLabelled({ kind: "screenshot", src: "x", alt: "x", caption: "Concept illustration · not a product screenshot" })).toBe(false);
    expect(lumenVisualIsHonestlyLabelled({ kind: "illustration", src: "x", alt: "x", caption: "Product screenshot" })).toBe(false);
  });
});
