import type { Issue, SolidRefusal as Refusal } from "./types";

/** No file is made: `issues` holds the reasons (at least one stop) and the warnings beside them. */
export class SolidRefusal extends Error implements Refusal {
  readonly name = "SolidRefusal" as const;
  constructor(readonly issues: Issue[]) {
    super(issues.filter((issue) => issue.level === "stop").map((issue) => issue.message).join(" "));
  }
}

/** Also true for one that came through a worker as plain data. */
export const isSolidRefusal = (error: any): error is Refusal => error?.name === "SolidRefusal" && Array.isArray(error.issues);
