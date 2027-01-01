import type { ReactNode } from "react";
import { ProjectItem, type BranchStatus } from "./components/core/ProjectItem";
import { SectionTitle } from "./components/core/SectionTitle";
import { WorkItem } from "./components/core/WorkItem";
import type { Period } from "@/lib/period";
import { JOB_TITLE } from "@/lib/site";

// Rebuild daily so the current job's duration keeps counting.
export const revalidate = 86400;

function Tech({ children }: { children: ReactNode }) {
  return <span className="font-medium text-black">{children}</span>;
}

type Job = {
  role: string;
  org: string;
  period: Period;
  desc: ReactNode;
  href?: string;
};

const work: Job[] = [
  {
    role: JOB_TITLE,
    org: "VM Tech",
    period: { start: "2025-06" },
    href: "https://oddy.al",
    desc: (
      <>
        Builds the Oddy app in <Tech>React Native</Tech> and{" "}
        <Tech>Expo</Tech>, shipped through <Tech>EAS</Tech>. Runs its
        merchant site on <Tech>Next.js</Tech>, <Tech>TanStack Query</Tech>,
        and <Tech>Zustand</Tech>.
      </>
    ),
  },
  {
    role: "web developer",
    org: "Eurostep",
    period: { start: "2021-05", end: "2025-06" },
    desc: (
      <>
        Four years of <Tech>React</Tech> on{" "}
        <Tech>Oracle Commerce Cloud</Tech> builds. Tutored junior developers
        through Eurostep Academy.
      </>
    ),
  },
  {
    role: "web developer",
    org: "WowDigital",
    period: { start: "2020-05", end: "2021-05" },
    desc: (
      <>
        <Tech>React</Tech> and <Tech>Redux</Tech> for client apps, plus{" "}
        <Tech>WordPress</Tech> and <Tech>OpenCart</Tech> for branding and
        e-commerce sites.
      </>
    ),
  },
  {
    role: "data analyst intern",
    org: "Deloitte Albania & Kosova",
    period: { start: "2019-07", end: "2019-11" },
    desc: "Studied how clients used their software and found places to cut licensing costs.",
  },
];

const education: Job = {
  role: "bsc software engineering",
  org: "Canadian Institute of Technology",
  period: { start: "2016", end: "2019" },
  desc: (
    <>
      Thesis: a <Tech>Java</Tech> tool that migrated <Tech>SQL</Tech>{" "}
      schemas and data into <Tech>MongoDB</Tech>.
    </>
  ),
};

type Branch = {
  name: string;
  desc: string;
  href: string;
  status: BranchStatus;
};

const projects: Branch[] = [
  {
    name: "medium",
    desc: "appointment assistant for WhatsApp",
    href: "https://medium.dingu.org",
    status: "growing",
  },
  {
    name: "umbra",
    desc: "mindfulness through museum art",
    href: "https://umbra.dingu.org",
    status: "growing",
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="mx-auto w-full max-w-xl flex-1 px-6 py-24">
        <svg aria-hidden="true" viewBox="0 0 340 220" className="mb-5 h-8 w-auto">
          <mask id="cut">
            <rect x="-300" y="-300" width="1400" height="900" fill="white" />
            <circle cx="110" cy="110" r="106" fill="black" />
          </mask>
          <circle cx="230" cy="110" r="100" fill="#171717" mask="url(#cut)" />
          <circle cx="110" cy="110" r="100" fill="#171717" />
          <text
            x="110"
            y="144"
            textAnchor="middle"
            fontFamily="Geist, Helvetica, Arial, sans-serif"
            fontWeight="600"
            fontSize="96"
            fill="#FFFFFF"
          >
            k<tspan fill="#D9482B">.</tspan>
          </text>
        </svg>

        <h1 className="text-sm/relaxed text-black">
          <span className="font-medium">klaidi.dingu.org</span>
          <span aria-hidden="true" className="mx-2 text-muted">
            ·
          </span>
          <span className="text-muted">
            still growing
            <span
              aria-hidden="true"
              className="cursor-blink ml-1 inline-block h-[0.9em] w-[0.5ch] translate-y-[0.12em] bg-black align-baseline"
            />
          </span>
        </h1>

        <div className="mt-4 max-w-[560px] space-y-3 pb-12 text-sm/relaxed text-pretty text-black">
          <p>
            I&rsquo;m Klaidi, a {JOB_TITLE} based in Tirana, Albania. I build
            small, practical software, mostly through dingu.org, where side
            projects get planted and some grow into real tools.
          </p>
          <p>
            By day it&rsquo;s React and React Native, 6+ years in, most
            recently a location-based marketplace built end to end.
          </p>
        </div>

        <SectionTitle>Work</SectionTitle>
        <ul className="mt-6 space-y-8">
          {work.map((job) => (
            <li key={`${job.role}-${job.org}`}>
              <WorkItem {...job} />
            </li>
          ))}
        </ul>

        <div className="mt-12">
          <SectionTitle>Education</SectionTitle>
          <ul className="mt-6">
            <li>
              <WorkItem {...education} />
            </li>
          </ul>
        </div>

        <div className="mt-12">
          <SectionTitle>Projects</SectionTitle>
          <ul className="mt-6 space-y-8">
            {projects.map((p) => (
              <li key={p.name}>
                <ProjectItem {...p} />
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-4">
          <a
            href="mailto:klaididingu@gmail.com"
            className="rounded-md border border-stone-300 px-3 py-1.5 text-center text-sm text-black transition-colors duration-100 ease-linear hover:bg-wash"
          >
            get in touch
          </a>
          <a
            href="https://github.com/kdingu"
            className="text-sm text-muted transition-colors duration-100 ease-linear hover:text-black"
          >
            github
          </a>
          <a
            href="https://linkedin.com/in/klaidi-dingu-092880108"
            className="text-sm text-muted transition-colors duration-100 ease-linear hover:text-black"
          >
            linkedin
          </a>
          <a
            href="https://dingu.org"
            className="text-sm text-muted transition-colors duration-100 ease-linear hover:text-black"
          >
            dingu.org
          </a>
        </div>
      </main>
    </div>
  );
}
