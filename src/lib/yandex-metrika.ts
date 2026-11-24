export const METRIKA_GOALS = {
  LEAD_FORM: "lead_form",
  EVA_OPEN: "eva_open",
  EVA_LEAD: "eva_lead",
} as const;

const DEFAULT_METRIKA_COUNTER_ID = 110560113;

export function getMetrikaCounterId(): number | null {
  const raw = process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID;
  if (!raw) return DEFAULT_METRIKA_COUNTER_ID;
  if (!/^\d+$/.test(raw)) return null;
  return Number(raw);
}

export function reachMetrikaGoal(
  goal: string,
  params?: Record<string, unknown>,
): void {
  const counterId = getMetrikaCounterId();
  if (!counterId || typeof window === "undefined") return;

  const ym = window.ym;
  if (typeof ym !== "function") return;

  ym(counterId, "reachGoal", goal, params);
}

export function trackLeadForm(params?: Record<string, unknown>): void {
  reachMetrikaGoal(METRIKA_GOALS.LEAD_FORM, params);
}

export function trackEvaOpen(params?: Record<string, unknown>): void {
  reachMetrikaGoal(METRIKA_GOALS.EVA_OPEN, params);
}

export function trackEvaLead(params?: Record<string, unknown>): void {
  reachMetrikaGoal(METRIKA_GOALS.EVA_LEAD, params);
}

declare global {
  interface Window {
    ym?: (counterId: number, method: string, ...args: unknown[]) => void;
  }
}

export {};
