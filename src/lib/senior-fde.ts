export const SENIOR_FDE_ROLE = {
  title: "Senior Forward Deployed Engineer",
  domain: "Enterprise Platform Engineering & AI-Driven Transformation",
  note: "Target role — not a previous job title.",
};

export type FitStatus = "client" | "confirmed" | "self-directed" | "not-claimed";

export type RoleFitItem = {
  id: string;
  requirement: string;
  evidence: string;
  source: string;
  status: FitStatus;
  href?: string;
};

export const SENIOR_FDE_FIT: RoleFitItem[] = [
  {
    id: "stakeholder-interface",
    requirement: "Primary technical interface & requirements translation",
    evidence: "At SSA, I translated recurring accessibility failures into CI/CD gate criteria, a human-review workflow, and remediation priorities with engineering. Engineering integrated the gate.",
    source: "SSA / Leidos",
    status: "client",
    href: "/ai-deployment-ssa",
  },
  {
    id: "enterprise-migration",
    requirement: "Enterprise migration & modernization",
    evidence: "At SAMHSA, I provided delivery leadership for migrating TEDS datasets to AWS GovCloud, with validated ETL, reporting parity, and accessibility gates. This is migration leadership, not a claim of hands-on container orchestration.",
    source: "SAMHSA / HHS",
    status: "client",
    href: "/work/samhsa",
  },
  {
    id: "full-stack-ai",
    requirement: "Full-stack applications, REST integration & independent builds",
    evidence: "I built a self-hosted visual-assistance web app with React/TypeScript and a serverless proxy to an LLM vision API. Lumen extends this evidence with Python retrieval and evaluation, but remains in build.",
    source: "Visual-assistance app + Lumen",
    status: "self-directed",
    href: "/lab/lumen",
  },
  {
    id: "agents-automation",
    requirement: "AI agents, agentic workflows & intelligent automation",
    evidence: "Lumen is an in-build RAG assistant and TrustLens is a human-oversight concept. Neither is presented as a production client agent or an adopted enterprise automation.",
    source: "AI Product Lab",
    status: "self-directed",
    href: "/lab/lumen",
  },
  {
    id: "engineering-governance",
    requirement: "Git, CI/CD, user stories, backlog & engineering quality",
    evidence: "At SSA, I defined acceptance and release-gate criteria, used defect evidence to prioritize remediation, and worked with engineering inside the existing delivery pipeline.",
    source: "SSA / Leidos",
    status: "client",
    href: "/ai-deployment-ssa",
  },
  {
    id: "troubleshooting-stabilization",
    requirement: "Troubleshooting, issue resolution & post-release stabilization",
    evidence: "I traced 65% of SSA accessibility defects to eight reused components, enabling component-level remediation. At Best Buy Health, drop-off monitoring informed iteration after validation.",
    source: "SSA + Best Buy Health",
    status: "client",
    href: "/ai-deployment-ssa",
  },
  {
    id: "technical-leadership",
    requirement: "Technical leadership, mentoring & code review",
    evidence: "My background includes code reviews, mentoring, and cross-functional delivery leadership. No specific claim of reviewing AI-generated code in a client engineering organization is made.",
    source: "GE HealthCare + earlier leadership roles",
    status: "client",
    href: "/about",
  },
  {
    id: "internal-developer-platforms",
    requirement: "Internal Developer Platforms (IDP)",
    evidence: "I have personally built or migrated capabilities into a centralized Internal Developer Platform. The client, project context, and production outcomes are not stated here because those details have not been supplied.",
    source: "Confirmed hands-on experience; detailed case study not yet published",
    status: "confirmed",
  },
  {
    id: "named-platform-migration",
    requirement: "Slack / Grafana / ServiceNow capability migration",
    evidence: "Hands-on IDP experience is confirmed, but no Slack, Grafana, or ServiceNow capability migration is claimed. Those named platforms remain requirements to discuss separately.",
    source: "No named-platform migration case published",
    status: "not-claimed",
  },
  {
    id: "docker",
    requirement: "Docker containerization",
    evidence: "I have hands-on Docker experience. No client, project scale, or production outcome is attributed here because those details were not supplied.",
    source: "Confirmed hands-on experience; detailed case study not yet published",
    status: "confirmed",
  },
  {
    id: "kubernetes",
    requirement: "Kubernetes orchestration",
    evidence: "Docker experience is confirmed; hands-on Kubernetes engineering is not claimed here. AWS GovCloud migration leadership under SAMHSA is not presented as Kubernetes experience.",
    source: "No hands-on Kubernetes case published",
    status: "not-claimed",
  },
  {
    id: "ai-coding-tools",
    requirement: "AI-assisted software development tools",
    evidence: "I have personally used Claude Code, GitHub Copilot, and OpenAI Codex to build working software. This confirms hands-on use, not a claim of advanced proficiency in every tool; Cursor is not listed because it was not confirmed.",
    source: "Confirmed working-software use; no client attribution implied",
    status: "confirmed",
  },
];

export const SENIOR_FDE_HIGHLIGHTS: RoleFitItem[] = [
  SENIOR_FDE_FIT[0],
  SENIOR_FDE_FIT[1],
  SENIOR_FDE_FIT[2],
];

export const SENIOR_FDE_DELIVERY_MODEL = {
  label: "Target Senior FDE delivery model",
  note: "Illustrative approach for the target role — not a diagram of a past IDP deployment.",
  steps: [
    { label: "Frame", detail: "Stakeholder needs, constraints & success criteria" },
    { label: "Architect", detail: "System boundaries, technology choices & migration path" },
    { label: "Build", detail: "Applications, agents & AI-assisted implementation" },
    { label: "Integrate", detail: "APIs, enterprise data & existing workflows" },
    { label: "Validate", detail: "Testing, evaluation, security & human review" },
    { label: "Stabilize", detail: "Deployment, monitoring, issues & iteration" },
  ],
  governance: "Engineering governance throughout: Git workflows · user stories · code review · quality · security",
};
