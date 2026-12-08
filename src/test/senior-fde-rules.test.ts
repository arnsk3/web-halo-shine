import { describe, expect, it } from "vitest";
import { SENIOR_FDE_DELIVERY_MODEL, SENIOR_FDE_FIT, SENIOR_FDE_ROLE } from "@/lib/senior-fde";

describe("Senior FDE role-fit evidence rules", () => {
  it("keeps unconfirmed named-platform and container experience unclaimed", () => {
    const ids = ["named-platform-migration", "kubernetes"];
    for (const id of ids) {
      expect(SENIOR_FDE_FIT.find((item) => item.id === id)?.status).toBe("not-claimed");
    }
  });

  it("records confirmed hands-on IDP experience without inventing a client context", () => {
    const idp = SENIOR_FDE_FIT.find((item) => item.id === "internal-developer-platforms");
    expect(idp?.status).toBe("confirmed");
    expect(idp?.source).toContain("detailed case study not yet published");
  });

  it("records Docker experience without turning it into a Kubernetes or production-outcome claim", () => {
    const docker = SENIOR_FDE_FIT.find((item) => item.id === "docker");
    expect(docker?.status).toBe("confirmed");
    expect(docker?.evidence).toContain("hands-on Docker experience");
    expect(docker?.evidence).toContain("No client, project scale, or production outcome");
    expect(SENIOR_FDE_FIT.find((item) => item.id === "kubernetes")?.status).toBe("not-claimed");
  });

  it("lists only the three confirmed AI coding tools without claiming universal advanced proficiency", () => {
    const tools = SENIOR_FDE_FIT.find((item) => item.id === "ai-coding-tools");
    expect(tools?.status).toBe("confirmed");
    expect(tools?.evidence).toContain("Claude Code, GitHub Copilot, and OpenAI Codex");
    expect(tools?.evidence).toContain("not a claim of advanced proficiency in every tool");
    expect(tools?.evidence).toContain("Cursor is not listed");
  });

  it("labels the target role and illustrative delivery model without implying past IDP employment", () => {
    expect(SENIOR_FDE_ROLE.note).toContain("Target role");
    expect(SENIOR_FDE_DELIVERY_MODEL.note).toContain("not a diagram of a past IDP deployment");
  });

  it("gives every requirement a named evidence source and an explicit evidence status", () => {
    expect(SENIOR_FDE_FIT).toHaveLength(12);
    for (const item of SENIOR_FDE_FIT) {
      expect(item.source.length).toBeGreaterThan(0);
      expect(["client", "confirmed", "self-directed", "not-claimed"]).toContain(item.status);
    }
  });
});
