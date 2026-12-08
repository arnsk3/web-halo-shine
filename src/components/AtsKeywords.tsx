import SectionIndex from "@/components/SectionIndex";

/**
 * Machine-readable skills index. Grouped, plain-language keyword lists so both
 * a human reader and an applicant-tracking scan can find the same terms.
 */
const GROUPS: { h: string; items: string[] }[] = [
  {
    h: "Forward Deployed Engineering (FDE)",
    items: [
      "Forward Deployed Engineering (FDE)",
      "Forward Deployed Engineer",
      "Solutions Engineering (AI / Data / Platforms)",
      "Implementation Engineering",
      "Customer-facing engineering",
      "Field engineering",
      "Enterprise AI deployment",
      "Production deployment",
      "Embedded delivery teams",
      "Stakeholder & executive communication",
    ],
  },
  {
    h: "Applied AI systems",
    items: [
      "Applied AI engineering",
      "AI systems engineering",
      "AI Systems Implementation",
      "Human-in-the-loop AI systems",
      "Systems architecture for AI products",
      "LLM application design",
      "RAG pipelines",
      "RAG pipelines (retrieval-augmented generation)",
      "Vector search & embeddings",
      "Prompt engineering & orchestration",
      "AI copilots & assistants",
      "Human-in-the-loop systems",
      "Model evaluation & golden sets",
      "Guardrails, filtering & prompt controls",
    ],
  },
  {
    h: "Enterprise platform & software delivery · evidence-qualified",
    items: [
      "Enterprise platform transformation — target role focus",
      "Internal Developer Platforms (IDP) — confirmed hands-on experience",
      "Application lifecycle ownership — client delivery + self-directed builds",
      "Full-stack AI application development — self-directed",
      "React / TypeScript — self-hosted prototype",
      "Python / RAG — Lumen in build",
      "AI-assisted accessibility validation — SSA client work",
      "Claude Code · GitHub Copilot · OpenAI Codex — confirmed working-software use",
      "AI agents & intelligent automation — Lab concepts / in build",
      "AWS GovCloud migration leadership — SAMHSA client work",
      "Docker — confirmed hands-on experience",
      "Git workflows & code reviews",
      "User-story acceptance criteria & backlog prioritization — SSA client work",
      "Technical troubleshooting & post-release stabilization — client work",
    ],
  },
  {
    h: "Systems & integration",
    items: [
      "System design",
      "Distributed system architecture",
      "Workflow automation",
      "Enterprise system integration",
      "APIs & service integration (REST, webhooks, event queues)",
      "CI/CD pipelines & pre-merge gates",
      "Data pipelines & lineage",
      "Legacy system modernization",
      "SSO & role-scoped access",
      "Observability & telemetry",
      "Failure-mode analysis & containment design",
      "Runbooks & production handoff",
    ],
  },
  {
    h: "Human Systems Integration & safety-critical systems",
    items: [
      "Human Systems Integration (HSI)",
      "Human factors engineering",
      "Cognitive workload analysis",
      "Safety-critical UX engineering",
      "Accessibility Engineering (WCAG 2.2 / Section 508)",
      "Risk reduction systems",
      "Decision support systems",
      "IEC 62366 · MIL-STD-1472H",
      "WCAG 2.2 AAA · Section 508",
    ],
  },
  {
    h: "AI governance & compliance",
    items: [
      "Model Risk Management (NIST AI RMF)",
      "ISO/IEC 42001",
      "EU AI Act readiness",
      "Explainable AI (XAI)",
      "Bias, drift & degradation monitoring",
      "AI inventory & third-party/shadow AI",
      "Audit evidence & data lineage",
      "Responsible AI program leadership",
    ],
  },
  {
    h: "Domains",
    items: [
      "Federal & public sector",
      "Healthcare & clinical workflows",
      "Financial services & revenue cycle",
      "Regulated enterprise platforms",
      "Mission-critical operations",
      "Program & team leadership",
    ],
  },
];

export default function AtsKeywords({ n = "15" }: { n?: string }) {
  return (
    <section
      id="skills-keywords"
      aria-labelledby="skills-keywords-heading"
      className="w-full max-w-[1600px] mx-auto px-[clamp(1.5rem,5vw,5rem)] py-[clamp(2rem,4vw,3.5rem)]"
    >
      <SectionIndex n={n} label="Core Expertise" />
      <h2
        id="skills-keywords-heading"
        className="text-3xl md:text-4xl font-extrabold text-[rgb(var(--c-ink))] mb-2 tracking-tight"
      >
        Core expertise
      </h2>
      <p className="text-[rgb(var(--c-copy))] text-base mb-8 max-w-3xl">
        A complete, scannable index of the systems, frameworks, and practices behind the
        deployments above — for recruiters, hiring managers, and automated screening alike.
      </p>

      <div className="grid gap-4 [grid-template-columns:repeat(auto-fit,minmax(min(100%,18rem),1fr))]">
        {GROUPS.map((g) => (
          <article key={g.h} className="rounded-xl border border-[rgb(var(--c-line))] bg-[rgb(var(--c-paper))] p-5">
            <h3 className="text-base font-bold text-[rgb(var(--c-ink))] mb-3">{g.h}</h3>
            <ul className="list-none p-0 m-0 flex flex-wrap gap-1.5">
              {g.items.map((i) => (
                <li
                  key={i}
                  className="rounded-full border border-[rgb(var(--c-line))] bg-[rgb(var(--c-tint-50))] px-2.5 py-1 text-[11px] font-semibold text-[rgb(var(--c-ink))]"
                >
                  {i}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
