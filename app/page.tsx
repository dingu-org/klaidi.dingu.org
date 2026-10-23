import { ProjectItem, type BranchStatus } from "./components/core/ProjectItem";
import { SectionTitle } from "./components/core/SectionTitle";
import { WorkItem } from "./components/core/WorkItem";

const showcase = ["tools", "notes"];

type Job = {
  role: string;
  org: string;
  dates: string;
  desc: string;
  href?: string;
};

const work: Job[] = [
  {
    role: "web engineer",
    org: "VM Tech",
    dates: "jun 2025 to present",
    href: "https://oddy.al",
    desc: "Owns Oddy end to end: the React Native marketplace app, its Next.js merchant site, and the EAS pipeline that ships both. Took map rendering from 30 to 60 fps by swapping component markers for plain images.",
  },
  {
    role: "web developer",
    org: "Eurostep",
    dates: "may 2021 to jun 2025",
    desc: "Four years on Oracle Commerce Cloud e-commerce builds in React and Express. Tutored junior developers through Eurostep Academy.",
  },
  {
    role: "web developer",
    org: "WowDigital",
    dates: "may 2020 to may 2021",
    desc: "Built client React apps on Redux, plus branding and e-commerce sites on WordPress and OpenCart.",
  },
  {
    role: "data analyst intern",
    org: "Deloitte Albania & Kosova",
    dates: "jul 2019 to nov 2019",
    desc: "Studied how clients used their software and found places to cut licensing costs.",
  },
];

const education: Job = {
  role: "bsc software engineering",
  org: "Canadian Institute of Technology",
  dates: "2016 to 2019",
  desc: "Thesis: a Java tool that migrated SQL schemas and data into MongoDB.",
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
    name: "sql to nosql migrator",
    desc: "schema and data migration, SQL Server to MongoDB",
    href: "https://github.com/kdingu/sql-nosql-migrator",
    status: "dormant",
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
          <span aria-hidden="true" className="mx-2 text-stone-400">
            ·
          </span>
          <span className="text-stone-500">
            still growing
            <span
              aria-hidden="true"
              className="cursor-blink ml-1 inline-block h-[0.9em] w-[0.5ch] translate-y-[0.12em] bg-black align-baseline"
            />
          </span>
        </h1>

        <div className="mt-4 max-w-[560px] space-y-3 pb-12 text-sm/relaxed text-pretty text-black">
          <p>
            I&rsquo;m Klaidi, a developer based in Tirana, Albania. I build
            small, practical software, mostly through dingu.org, where side
            projects get planted and some grow into real tools.
          </p>
          <p>
            By day it&rsquo;s React and React Native, 6+ years in, most
            recently a location-based marketplace built end to end.
          </p>
        </div>

        <SectionTitle>work</SectionTitle>
        <ul className="mt-6 space-y-8">
          {work.map((job) => (
            <li key={`${job.role}-${job.org}`}>
              <WorkItem {...job} />
            </li>
          ))}
        </ul>

        <div className="mt-12">
          <SectionTitle>education</SectionTitle>
          <ul className="mt-6">
            <li>
              <WorkItem {...education} />
            </li>
          </ul>
        </div>

        <div className="mt-12">
          <SectionTitle>projects</SectionTitle>
          <ul className="mt-6 space-y-8">
            {projects.map((p) => (
              <li key={p.name}>
                <ProjectItem {...p} />
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12">
          <h2 className="text-sm font-medium text-black">
            what&rsquo;s coming
          </h2>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-stone-500">
            {showcase.map((item) => (
              <li key={item}>{item}</li>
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
            className="text-sm text-stone-500 transition-colors duration-100 ease-linear hover:text-black"
          >
            github
          </a>
          <a
            href="https://linkedin.com/in/klaidi-dingu-092880108"
            className="text-sm text-stone-500 transition-colors duration-100 ease-linear hover:text-black"
          >
            linkedin
          </a>
          <a
            href="https://dingu.org"
            className="text-sm text-stone-500 transition-colors duration-100 ease-linear hover:text-black"
          >
            dingu.org
          </a>
        </div>
      </main>
    </div>
  );
}
