interface AgentInsightsProps {
  headline: string;
  summary: string;
  insights: string[];
}

export function AgentInsights({ headline, summary, insights }: AgentInsightsProps) {
  return (
    <section className="card border-slate-800/80 bg-slate-900/60">
      <h2 className="text-lg font-semibold text-slate-100">{headline}</h2>
      <p className="mt-2 text-sm text-slate-400">{summary}</p>
      <ul className="mt-4 grid gap-3 text-sm text-slate-300">
        {insights.map((insight, index) => (
          <li key={index} className="flex gap-3 rounded-xl border border-slate-800 bg-slate-950/60 p-3">
            <span className="text-sky-300">#{index + 1}</span>
            <span>{insight}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
