import { describe, expect, it } from "vitest";
import { SENIOR_FDE_DELIVERY_MODEL, SENIOR_FDE_FIT, SENIOR_FDE_ROLE } from "@/lib/senior-fde";

describe("Senior FDE role-fit evidence rules", () => {
  it("keeps unconfirmed IDP, container, and AI-coding-tool experience unclaimed", () => {
    const ids = ["idp-platform-migration", "containers-orchestration", "ai-coding-tools"];
    for (const id of ids) {
      expect(SENIOR_FDE_FIT.find((item) => item.id === id)?.status).toBe("not-claimed");
    }
  });

  it("labels the target role and illustrative delivery model without implying past IDP employment", () => {
    expect(SENIOR_FDE_ROLE.note).toContain("Target role");
    expect(SENIOR_FDE_DELIVERY_MODEL.note).toContain("not a diagram of a past IDP deployment");
  });

  it("gives every requirement a named evidence source and an explicit evidence status", () => {
    expect(SENIOR_FDE_FIT).toHaveLength(10);
    for (const item of SENIOR_FDE_FIT) {
      expect(item.source.length).toBeGreaterThan(0);
      expect(["client", "self-directed", "not-claimed"]).toContain(item.status);
    }
  });
});
