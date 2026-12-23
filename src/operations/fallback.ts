import type { SlateOperationPlan } from "./contract";

// (a file of its own: only slateboxjs/operations has it, so no page that shows a slate loads it)
export function naturalOperationFallback(plan: Partial<SlateOperationPlan> | undefined): string {
  if (typeof plan?.message === "string" && plan.message.trim()) return plan.message.trim();
  const count = (plan?.operations || []).reduce(
    (total, operation: any) => total + (operation.kind === "add_nodes" ? operation.count || 0 : 1),
    0,
  );
  return `Done — I applied ${count} ${count === 1 ? "change" : "changes"} to the slate.`;
}
