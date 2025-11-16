import type { AgentMatch } from "@/lib/jobAgent";

export type JobMatchesProps = {
  matches: AgentMatch[];
};

export function JobMatches({ matches }: JobMatchesProps) {
  if (!matches.length) {
    return (
      <div className="card border-dashed border-slate-700 text-slate-400">
        No matches yet. Adjust your filters or add more skills to guide the agent.
      </div>
    );
  }

  return (
    <div className="grid gap-6">
      {matches.map((match) => (
        <article key={match.job.id} className="card hover:border-sky-500/50 transition-colors">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="text-xl font-semibold tracking-tight text-slate-100">
                {match.job.title}
              </h3>
              <p className="text-sm text-slate-400">
                {match.job.company} · {match.job.location} · {match.job.workplace.toUpperCase()}
              </p>
            </div>
            <div className="rounded-full border border-sky-500/40 bg-sky-500/10 px-4 py-1 text-sm font-medium text-sky-300">
              Score {match.score.toFixed(1)}
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-300">
            {match.job.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-2 text-xs uppercase tracking-wide text-slate-400">
            {match.job.tags.map((tag) => (
              <span key={tag} className="rounded-full border border-slate-700 bg-slate-900/40 px-3 py-1">
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-5 grid gap-2 text-sm text-slate-400">
            <span>
              Compensation band: ${match.job.minSalary.toLocaleString()} - ${match.job.maxSalary.toLocaleString()} USD
            </span>
            <span>Posted {match.job.postedDaysAgo} days ago</span>
          </div>

          <div className="mt-5 grid gap-2 rounded-xl border border-slate-800 bg-slate-900/50 p-4 text-sm text-slate-300">
            <p className="font-medium text-slate-200">Why this surfaced</p>
            <ul className="grid gap-2 text-slate-400">
              {match.reasons.map((reason, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="mt-1 inline-block h-1.5 w-1.5 rounded-full bg-sky-400" />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </div>
  );
}
