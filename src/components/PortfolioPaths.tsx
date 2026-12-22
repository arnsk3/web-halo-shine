import { Link, useLocation, useSearchParams } from "react-router-dom";
import { ArrowDown, ArrowUpRight, Bot, Users } from "lucide-react";
import { CASE_STUDIES } from "@/lib/case-studies";
import { matchesWorkTrack, readWorkFilter, workHref, WORK_FILTERS } from "@/lib/portfolio-tracks";
import RoleMatcher from "./RoleMatcher";

const WRAP = "mx-auto w-full max-w-[1600px] px-[clamp(1.5rem,5vw,5rem)]";
const FOCUS = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[rgb(var(--c-primary))]";

export function PathChooser() {
  const { search } = useLocation();
  return (
    <section aria-labelledby="paths-heading" className="bg-[rgb(var(--c-paper))] py-14">
      <div className={WRAP}>
        <h2 id="paths-heading" className="font-display text-3xl font-bold text-[rgb(var(--c-ink))]">Choose your path</h2>
        <p className="mt-3 text-[rgb(var(--c-copy))]">Two perspectives on the same work. Explore either path, or see them together.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {[
            { filter: "ai" as const, title: "Forward-Deployed AI Engineering", subtitle: "LLMs · RAG · Agentic workflows · Production AI · AI governance.", Icon: Bot },
            { filter: "ux" as const, title: "UX, Human Factors & Accessibility", subtitle: "Experience design · UX research · Accessibility (CPACC + WAS) · Design systems · Human systems integration.", Icon: Users },
          ].map(({ filter, title, subtitle, Icon }) => (
            <Link key={filter} to={workHref(filter, search)} aria-label={`${title} — explore filtered work`}
              className={`group flex flex-col rounded-2xl border border-[rgb(var(--c-line))] bg-[rgb(var(--c-tint-50))] p-7 text-[rgb(var(--c-ink))] transition-colors hover:border-[rgb(var(--c-primary))] hover:bg-[rgb(var(--c-tint-100))] motion-reduce:transition-none ${FOCUS}`}>
              <Icon aria-hidden="true" className="h-8 w-8 text-[rgb(var(--c-accent-on-light))]" />
              <h3 className="mt-5 font-display text-2xl font-bold">{title}</h3>
              <p className="mt-3 leading-relaxed text-[rgb(var(--c-copy))]">{subtitle}</p>
              <span className="mt-auto flex items-center gap-2 pt-7 font-semibold text-[rgb(var(--c-accent-on-light))]">Explore this path <ArrowDown aria-hidden="true" className="h-4 w-4" /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PortfolioWork() {
  const [params, setParams] = useSearchParams();
  const filter = readWorkFilter(params.get("track"));
  const cases = CASE_STUDIES.filter((study) => matchesWorkTrack(study.track, filter));
  return (
    <section id="work" aria-labelledby="work-heading" className="bg-[rgb(var(--c-paper))] py-14">
      <div className={WRAP}>
        <h2 id="work-heading" tabIndex={-1} className={`font-display text-3xl font-bold text-[rgb(var(--c-ink))] ${FOCUS}`}>Work — two paths, one portfolio</h2>
        <p className="mt-3 max-w-3xl text-[rgb(var(--c-copy))]">Explore every case study by track. “Both” appears in either path; track labels describe the subject, not deployment status. Program outcomes and personal contributions remain distinguished inside each case.</p>
        <div role="group" aria-label="Filter work by track" className="mt-6 flex flex-wrap gap-3">
          {WORK_FILTERS.map(({ value, label }) => (
            <button key={value} type="button" aria-pressed={filter === value} aria-controls="track-results"
              onClick={() => setParams((previous) => { const next = new URLSearchParams(previous); if (value === "all") next.delete("track"); else next.set("track", value); return next; }, { preventScrollReset: true, state: { manualWorkFilter: true } })}
              className={`min-h-11 rounded-full border px-5 py-2 font-semibold ${FOCUS} ${filter === value ? "border-[rgb(var(--c-primary))] bg-[rgb(var(--c-primary))] text-[rgb(var(--c-paper))]" : "border-[rgb(var(--c-line))] bg-[rgb(var(--c-paper))] text-[rgb(var(--c-accent-on-light))] hover:bg-[rgb(var(--c-tint-100))]"}`}>
              {label}
            </button>
          ))}
        </div>
        <p role="status" className="mt-4 text-sm text-[rgb(var(--c-copy))]">Showing {cases.length} of {CASE_STUDIES.length} case studies · {WORK_FILTERS.find((item) => item.value === filter)?.label}</p>
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
          {(filter !== "ux") && <a href="#the-loop" className={`inline-flex min-h-11 items-center gap-2 font-semibold text-[rgb(var(--c-accent-on-light))] underline underline-offset-4 ${FOCUS}`}>Explore the FDE approach <ArrowDown aria-hidden="true" className="h-4 w-4" /></a>}
          {(filter !== "ai") && <a href="#ux-approach" className={`inline-flex min-h-11 items-center gap-2 font-semibold text-[rgb(var(--c-accent-on-light))] underline underline-offset-4 ${FOCUS}`}>Explore the UX / research approach <ArrowDown aria-hidden="true" className="h-4 w-4" /></a>}
        </div>
      </div>
      <div className="my-8"><RoleMatcher /></div>
      <div className={WRAP}>
        <ul id="track-results" aria-label="Case studies by track" className="grid list-none gap-6 p-0 md:grid-cols-2 xl:grid-cols-3">
          {cases.map((study) => (
            <li key={study.id} data-track={study.track} className="flex flex-col overflow-hidden rounded-2xl border border-[rgb(var(--c-line))] bg-[rgb(var(--c-tint-50))]">
              <img src={study.image} alt="" loading="lazy" className="aspect-[16/9] w-full object-cover" />
              <div className="flex flex-1 flex-col p-6">
                <p className="font-mono text-xs font-bold text-[rgb(var(--c-accent-on-light))]">Track: {study.track}</p>
                <p className="mt-2 text-xs font-semibold text-[rgb(var(--c-copy))]">{study.org.includes("In-House") ? "Self-directed · not client work" : "Client evidence · program scope"}</p>
                <h3 className="mt-3 font-display text-xl font-bold text-[rgb(var(--c-ink))]">{study.title}</h3>
                <p className="mt-3 text-sm text-[rgb(var(--c-copy))]">{study.role}</p>
                <Link to={`/work/${study.id}`} className={`mt-auto inline-flex min-h-11 items-center gap-2 pt-5 font-semibold text-[rgb(var(--c-accent-on-light))] underline underline-offset-4 ${FOCUS}`}>Read the case study<span className="sr-only">: {study.title}</span><ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" /></Link>
              </div>
            </li>
          ))}
        </ul>
        {filter !== "ux" && <div className="mt-6 rounded-2xl border border-[rgb(var(--c-line))] bg-[rgb(var(--c-tint-50))] p-6">
          <p className="text-xs font-semibold text-[rgb(var(--c-accent-on-light))]">Track: AI / FDE · In-house governance framework · NDA-safe synthesis</p>
          <Link to="/ai-governance" className={`mt-2 inline-flex min-h-11 items-center gap-2 font-display text-xl font-bold text-[rgb(var(--c-accent-on-light))] underline underline-offset-4 ${FOCUS}`}>Designing the Last Mile of AI Governance <ArrowUpRight aria-hidden="true" className="h-5 w-5 shrink-0" /></Link>
        </div>}
      </div>
    </section>
  );
}

export function UxResearchApproach() {
  return (
    <section id="ux-approach" aria-labelledby="ux-approach-heading" className="bg-[rgb(var(--c-tint-50))] py-14">
      <div className={WRAP}>
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-[rgb(var(--c-accent-on-light))]">UX / Human Factors approach</p>
        <h2 id="ux-approach-heading" className="mt-3 font-display text-3xl font-bold text-[rgb(var(--c-ink))]">How I work across UX and research</h2>
        <p className="mt-3 max-w-3xl text-[rgb(var(--c-copy))]">A companion view of the discovery, Human Factors, and accessibility methods already evidenced in this portfolio — not a new claim of delivery.</p>
        <ol aria-label="UX and research stages" className="mt-8 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-5">
          {[
            ["Discovery", "Frame the workflow, user needs, constraints, and use risks.", "SSA workflow analysis; Best Buy Health task analysis."],
            ["Research", "Understand tasks and where people need support.", "Best Buy Health task analysis and usability testing."],
            ["Design", "Translate findings into accessible interactions and shared patterns.", "SSA component remediation; Best Buy Health companion experiences."],
            ["Validate", "Check usability, accessibility, and use-related risk.", "Best Buy Health Human Factors validation; SSA accessibility checks."],
            ["Iterate", "Use findings and feedback to improve the experience.", "Best Buy Health drop-off monitoring; SSA recurring-defect remediation."],
          ].map(([label, text, evidence], i) => (
            <li key={label} className="rounded-xl border border-[rgb(var(--c-line))] bg-[rgb(var(--c-paper))] p-5">
              <span aria-hidden="true" className="font-mono text-xs font-bold text-[rgb(var(--c-accent-on-light))]">0{i + 1}</span>
              <h3 className="mt-3 font-display text-xl font-bold text-[rgb(var(--c-ink))]">{label}</h3>
              <p className="mt-3 text-sm text-[rgb(var(--c-copy))]">{text}</p>
              <p className="mt-4 text-xs text-[rgb(var(--c-ink))]"><strong>Client evidence:</strong> {evidence}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}