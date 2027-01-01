/** A month ("2025-06"), or a bare year ("2016") when the month isn't known. */
export type PeriodDate = `${number}-${number}` | `${number}`;

export type Period = {
  start: PeriodDate;
  /** Leave out while ongoing. */
  end?: PeriodDate;
};

function toMonths(date: PeriodDate) {
  const [year, month = 1] = date.split("-").map(Number);
  return year * 12 + month - 1;
}

function plural(count: number, unit: string) {
  return `${count} ${unit}${count === 1 ? "" : "s"}`;
}

/** Elapsed time, such as "4 years 1 month". */
export function formatDuration({ start, end }: Period, now = new Date()) {
  const endMonths = end
    ? toMonths(end)
    : now.getUTCFullYear() * 12 + now.getUTCMonth();
  const total = Math.max(1, endMonths - toMonths(start));
  const years = Math.floor(total / 12);
  const months = total % 12;

  return [years && plural(years, "year"), months && plural(months, "month")]
    .filter(Boolean)
    .join(" ");
}

/** Years only, such as "2021 to 2025", "2025 to present" or "2019". */
export function formatYears({ start, end }: Period) {
  const from = start.slice(0, 4);
  const to = end?.slice(0, 4) ?? "present";
  return from === to ? from : `${from} to ${to}`;
}
