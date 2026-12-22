import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { CASE_STUDIES } from "@/lib/case-studies";
import { matchesWorkTrack, readWorkFilter, workHref } from "@/lib/portfolio-tracks";
import { PortfolioWork } from "@/components/PortfolioPaths";

vi.mock("@/components/RoleMatcher", () => ({ default: () => <div>Role matcher retained</div> }));

describe("two-path Work rules", () => {
  it("tags every existing case with one of the three tracks", () => {
    expect(CASE_STUDIES).toHaveLength(10);
    for (const study of CASE_STUDIES) expect(["AI / FDE", "UX / HFE", "Both"]).toContain(study.track);
  });
  it("shows every track in All by default", () => {
    expect(readWorkFilter(null)).toBe("all");
    expect(readWorkFilter("unknown")).toBe("all");
    for (const track of ["AI / FDE", "UX / HFE", "Both"] as const) expect(matchesWorkTrack(track, "all")).toBe(true);
  });
  it("includes Both and AI / FDE, but excludes UX-only work in the AI path", () => {
    expect(matchesWorkTrack("Both", "ai")).toBe(true);
    expect(matchesWorkTrack("AI / FDE", "ai")).toBe(true);
    expect(matchesWorkTrack("UX / HFE", "ai")).toBe(false);
  });
  it("includes Both and UX / HFE, but excludes AI-only work in the UX path", () => {
    expect(matchesWorkTrack("Both", "ux")).toBe(true);
    expect(matchesWorkTrack("UX / HFE", "ux")).toBe(true);
    expect(matchesWorkTrack("AI / FDE", "ux")).toBe(false);
  });
  it("path navigation sets the filter and Work anchor without dropping other URL state", () => {
    expect(workHref("ai", "?campaign=portfolio")).toBe("/?campaign=portfolio&track=ai#work");
    expect(workHref("ux")).toBe("/?track=ux#work");
    expect(workHref("all", "?track=ai&campaign=portfolio")).toBe("/?campaign=portfolio#work");
  });
  it("manual filters update visible work and All restores every case", () => {
    render(<MemoryRouter><PortfolioWork /></MemoryRouter>);
    const results = screen.getByRole("list", { name: "Case studies by track" });
    expect(within(results).getAllByRole("listitem")).toHaveLength(10);
    fireEvent.click(screen.getByRole("button", { name: "UX / Human Factors" }));
    expect(within(results).getAllByRole("listitem")).toHaveLength(6);
    expect(within(results).queryByText("Lumen — Source-Grounding & Transparency UX for Enterprise Knowledge AI")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Forward-Deployed AI" }));
    expect(within(results).getAllByRole("listitem")).toHaveLength(8);
    fireEvent.click(screen.getByRole("button", { name: "All" }));
    expect(within(results).getAllByRole("listitem")).toHaveLength(10);
  });
  it("opening the UX path initializes the same manual filter", () => {
    render(<MemoryRouter initialEntries={["/?track=ux#work"]}><PortfolioWork /></MemoryRouter>);
    expect(screen.getByRole("button", { name: "UX / Human Factors" })).toHaveAttribute("aria-pressed", "true");
    expect(within(screen.getByRole("list", { name: "Case studies by track" })).getAllByRole("listitem")).toHaveLength(6);
  });
});