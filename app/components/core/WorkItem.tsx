import type { ReactNode } from "react";
import { formatDuration, formatYears, type Period } from "@/lib/period";

type WorkItemProps = {
  role: string;
  org: string;
  period: Period;
  desc: ReactNode;
  href?: string;
};

export function WorkItem({ role, org, period, desc, href }: WorkItemProps) {
  return (
    <div className="text-sm/relaxed text-black">
      <p className="font-medium">{role}</p>
      <p className="text-muted">
        {href ? (
          <a
            href={href}
            className="underline decoration-stone-300 underline-offset-2 transition-colors duration-100 ease-linear hover:text-black"
          >
            {org}
          </a>
        ) : (
          org
        )}
        <span aria-hidden="true">&nbsp;·</span>{" "}
        <span className="whitespace-nowrap text-black">{formatDuration(period)}</span>
        <span aria-hidden="true">&nbsp;·</span>{" "}
        <span className="whitespace-nowrap">{formatYears(period)}</span>
      </p>
      <p className="mt-2 w-full text-pretty text-stone-600">{desc}</p>
    </div>
  );
}
