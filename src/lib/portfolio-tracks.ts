export type PortfolioTrack = "AI / FDE" | "UX / HFE" | "Both";
export type WorkFilter = "all" | "ai" | "ux";

export const WORK_FILTERS: { value: WorkFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "ai", label: "Forward-Deployed AI" },
  { value: "ux", label: "UX / Human Factors" },
];

export function readWorkFilter(value: string | null): WorkFilter {
  return value === "ai" || value === "ux" ? value : "all";
}

export function matchesWorkTrack(track: PortfolioTrack, filter: WorkFilter): boolean {
  return filter === "all" || track === "Both" || track === (filter === "ai" ? "AI / FDE" : "UX / HFE");
}

export function workHref(filter: WorkFilter, search = ""): string {
  const params = new URLSearchParams(search);
  if (filter === "all") params.delete("track");
  else params.set("track", filter);
  const query = params.toString();
  return `/${query ? `?${query}` : ""}#work`;
}