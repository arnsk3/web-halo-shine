import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Bot,
  ChevronDown,
  Cloud,
  Code2,
  Gauge,
  GitBranch,
  Network,
  Plug,
  Rocket,
  Search,
  Users,
} from "lucide-react";
import SectionIndex from "./SectionIndex";
import {
  SENIOR_FDE_DELIVERY_MODEL,
  SENIOR_FDE_FIT,
  SENIOR_FDE_HIGHLIGHTS,
  SENIOR_FDE_ROLE,
  type FitStatus,
} from "@/lib/senior-fde";

const WRAP = "mx-auto w-full max-w-[1600px] px-[clamp(1.5rem,5vw,5rem)]";
const FLOW_ICONS = [Search, Network, Code2, Plug, Gauge, Rocket];
const HIGHLIGHT_ICONS = [Users, Cloud, Bot];

const STATUS_LABEL: Record<FitStatus, string> = {
  client: "Client evidence",
  confirmed: "Confirmed experience",
  "self-directed": "Self-directed evidence",
  "not-claimed": "Not claimed",
};

function StatusBadge({ status }: { status: FitStatus }) {
  const styles = {
    client: "border-[rgb(var(--c-success-line))] bg-[rgb(var(--c-success-bg))] text-[rgb(var(--c-success))]",
    confirmed: "border-[rgb(var(--c-info-line))] bg-[rgb(var(--c-info-bg))] text-[rgb(var(--c-info))]",
    "self-directed": "border-dashed border-[rgb(var(--c-info-line))] bg-[rgb(var(--c-info-bg))] text-[rgb(var(--c-info))]",
    "not-claimed": "border-[rgb(var(--c-warn-line))] bg-[rgb(var(--c-warn-bg))] text-[rgb(var(--c-warn))]",
  }[status];
  return <span className={`inline-flex w-fit rounded-full border px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider ${styles}`}>{STATUS_LABEL[status]}</span>;
}

export default function SeniorFdeRoleFit() {
  return (
    <section id="senior-fde-fit" aria-labelledby="senior-fde-heading" className="bg-[rgb(var(--c-paper))] py-14">
      <div className={WRAP}>
        <SectionIndex n="02" label="Senior FDE Role Fit" />
        <div className="grid gap-8 lg:grid-cols-[2fr_1fr] lg:items-end">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[rgb(var(--c-accent-on-light))]">Role target · AI-first enterprise delivery</p>
            <h2 id="senior-fde-heading" className="mt-3 max-w-4xl font-display text-3xl font-bold leading-tight text-[rgb(var(--c-ink))] sm:text-4xl">From ambiguous enterprise requirements to working, supportable solutions</h2>
            <p className="mt-4 max-w-3xl text-[rgb(var(--c-copy))]">A requirement-by-requirement match for <strong className="text-[rgb(var(--c-ink))]">{SENIOR_FDE_ROLE.title}</strong> in {SENIOR_FDE_ROLE.domain}. The same evidence — discovery, research, accessibility, prototyping, evaluation, and deployment — also maps directly to senior Experience Design, UX Research, and AI governance roles. Evidence is separated into client work, confirmed hands-on experience, self-directed builds, and requirements I do not claim.</p>
          </div>
          <div className="rounded-2xl border-l-4 border-[rgb(var(--c-primary))] bg-[rgb(var(--c-tint-50))] p-5">
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[rgb(var(--c-accent-on-light))]">Targeting</p>
            <p className="mt-2 font-display text-xl font-bold text-[rgb(var(--c-ink))]">{SENIOR_FDE_ROLE.title}</p>
            <p className="mt-1 text-sm text-[rgb(var(--c-copy))]">{SENIOR_FDE_ROLE.domain}</p>
            <p className="mt-3 text-xs italic text-[rgb(var(--c-copy))]">{SENIOR_FDE_ROLE.note}</p>
            <div className="mt-3 border-t border-[rgb(var(--c-line))] pt-3 text-xs text-[rgb(var(--c-ink))]">
              <p className="font-semibold">Confirmed hands-on IDP experience · project details not yet published</p>
              <p className="mt-2"><strong>AI coding tools:</strong> Claude Code · GitHub Copilot · OpenAI Codex</p>
              <p className="mt-2"><strong>Deployment tools:</strong> Docker</p>
            </div>
          </div>
        </div>

        <ul className="mt-8 grid list-none gap-4 p-0 lg:grid-cols-3">
          {SENIOR_FDE_HIGHLIGHTS.map((item, index) => {
            const Icon = HIGHLIGHT_ICONS[index];
            return (
              <li key={item.id} className="flex flex-col rounded-2xl border border-[rgb(var(--c-line))] bg-[rgb(var(--c-tint-50))] p-6">
                <div className="flex items-start justify-between gap-4">
                  <Icon aria-hidden="true" className="h-7 w-7 shrink-0 text-[rgb(var(--c-accent-on-light))]" />
                  <StatusBadge status={item.status} />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-[rgb(var(--c-ink))]">{item.requirement}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[rgb(var(--c-copy))]">{item.evidence}</p>
                {item.href && <Link to={item.href} className="mt-auto inline-flex min-h-11 items-center gap-1 pt-4 font-semibold text-[rgb(var(--c-accent-on-light))] underline underline-offset-4">Inspect the evidence<ArrowUpRight aria-hidden="true" className="h-4 w-4" /></Link>}
              </li>
            );
          })}
        </ul>

        <figure className="m-0 mt-8 overflow-hidden rounded-2xl bg-[rgb(var(--c-hero-dark))] p-6 text-[rgb(var(--c-paper))] sm:p-8">
          <figcaption className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <span className="font-display text-xl font-bold">{SENIOR_FDE_DELIVERY_MODEL.label}</span>
            <span className="w-fit rounded-full border border-[rgb(var(--c-accent-on-dark)/0.5)] px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[rgb(var(--c-accent-on-dark))]">Illustrative · target approach</span>
          </figcaption>
          <ol className="mt-7 grid list-none gap-3 p-0 sm:grid-cols-2 lg:grid-cols-6">
            {SENIOR_FDE_DELIVERY_MODEL.steps.map((step, index) => {
              const Icon = FLOW_ICONS[index];
              return (
                <li key={step.label} className="relative rounded-xl border border-[rgb(var(--c-accent-on-dark)/0.35)] bg-[rgb(var(--c-hero-mid))] p-4">
                  <span className="flex items-center justify-between gap-2">
                    <Icon aria-hidden="true" className="h-5 w-5 text-[rgb(var(--c-accent-on-dark))]" />
                    <span className="font-mono text-[11px] text-[rgb(var(--c-accent-on-dark))]">0{index + 1}</span>
                  </span>
                  <p className="mt-4 font-display font-bold">{step.label}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[rgb(var(--c-paper)/0.8)]">{step.detail}</p>
                </li>
              );
            })}
          </ol>
          <p className="mt-5 flex items-start gap-2 border-t border-[rgb(var(--c-accent-on-dark)/0.3)] pt-5 text-sm text-[rgb(var(--c-paper)/0.9)]"><GitBranch aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[rgb(var(--c-accent-on-dark))]" />{SENIOR_FDE_DELIVERY_MODEL.governance}</p>
          <p className="mt-3 text-xs italic text-[rgb(var(--c-accent-on-dark))]">{SENIOR_FDE_DELIVERY_MODEL.note}</p>
        </figure>

        <details className="group mt-8 overflow-hidden rounded-2xl border border-[rgb(var(--c-line))] bg-[rgb(var(--c-tint-50))]">
          <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-4 px-5 py-4 font-display font-bold text-[rgb(var(--c-ink))] focus:outline-none focus-visible:ring-2 focus-visible:ring-[rgb(var(--c-primary))] focus-visible:ring-inset sm:px-6">
            <span>Open the complete role-to-evidence map <span className="ml-2 font-sans text-sm font-normal text-[rgb(var(--c-copy))]">{SENIOR_FDE_FIT.length} requirements, including explicit gaps</span></span>
            <ChevronDown aria-hidden="true" className="h-5 w-5 shrink-0 transition-transform group-open:rotate-180 motion-reduce:transition-none" />
          </summary>
          <ul className="list-none divide-y divide-[rgb(var(--c-line))] border-t border-[rgb(var(--c-line))] p-0">
            {SENIOR_FDE_FIT.map((item) => (
              <li key={item.id} className="grid gap-3 bg-[rgb(var(--c-paper))] p-5 sm:p-6 lg:grid-cols-[1fr_2fr_auto] lg:items-start lg:gap-6">
                <div>
                  <StatusBadge status={item.status} />
                  <h3 className="mt-3 font-display font-bold text-[rgb(var(--c-ink))]">{item.requirement}</h3>
                </div>
                <div>
                  <p className="text-sm leading-relaxed text-[rgb(var(--c-copy))]">{item.evidence}</p>
                  <p className="mt-2 text-xs font-semibold text-[rgb(var(--c-ink))]">Evidence source: {item.source}</p>
                </div>
                {item.href ? <Link to={item.href} className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-[rgb(var(--c-accent-on-light))] underline underline-offset-4">View work<ArrowUpRight aria-hidden="true" className="h-4 w-4" /></Link> : <span aria-hidden="true" className="hidden lg:block lg:w-16" />}
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  );
}
