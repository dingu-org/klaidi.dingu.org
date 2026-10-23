type WorkItemProps = {
  role: string;
  org: string;
  dates: string;
  desc: string;
  href?: string;
};

export function WorkItem({ role, org, dates, desc, href }: WorkItemProps) {
  return (
    <div className="flex flex-col gap-0.5 text-sm/relaxed text-black sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
      <div className="min-w-0">
        <p>
          <span className="font-medium">{role}</span>
          <span aria-hidden="true" className="mx-2 text-stone-400">
            ·
          </span>
          {href ? (
            <a
              href={href}
              className="text-stone-500 underline decoration-stone-300 underline-offset-2 transition-colors duration-100 ease-linear hover:text-black"
            >
              {org}
            </a>
          ) : (
            <span className="text-stone-500">{org}</span>
          )}
        </p>
        <p className="mt-0.5 text-pretty text-stone-600">{desc}</p>
      </div>
      <p className="flex-none text-stone-400 sm:text-right">{dates}</p>
    </div>
  );
}
