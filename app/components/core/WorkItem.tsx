import type { ReactNode } from "react";

type WorkItemProps = {
  role: string;
  org: string;
  dates: string;
  desc: ReactNode;
  href?: string;
};

export function WorkItem({ role, org, dates, desc, href }: WorkItemProps) {
  return (
    <div className="text-sm/relaxed text-black">
      <p className="font-medium">{role}</p>
      <p className="text-stone-500">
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
        <span aria-hidden="true" className="mx-2 text-stone-400">
          ·
        </span>
        <span className="text-stone-400">{dates}</span>
      </p>
      <p className="mt-2 w-full text-pretty text-stone-600">{desc}</p>
    </div>
  );
}
