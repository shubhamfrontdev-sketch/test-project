import Link from "next/link";

type ResearchEntryCardProps = {
  description: string;
  href: string;
  title: string;
};

export function ResearchEntryCard({ description, href, title }: ResearchEntryCardProps) {
  return (
    <Link
      className="group rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
      href={href}
    >
      <p className="mb-3 text-sm font-medium text-indigo-700">Explore</p>
      <h2 className="text-lg font-semibold text-slate-950 group-hover:text-indigo-700">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
      <span className="mt-5 inline-block text-sm font-semibold text-indigo-700">Get started →</span>
    </Link>
  );
}
