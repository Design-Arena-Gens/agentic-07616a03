"use client";

import { useState } from "react";
import { AgentInsights } from "./components/AgentInsights";
import { JobMatches } from "./components/JobMatches";
import { PreferenceForm, type PreferenceFormValues } from "./components/PreferenceForm";
import type { AgentMatch } from "@/lib/jobAgent";

type AgentResponse = {
  headline: string;
  summary: string;
  matches: AgentMatch[];
  insights: string[];
};

const initialResponse: AgentResponse = {
  headline: "Begin with your ideal role",
  summary: "Tell the agent about the team, skills, and compensation that excite you. We'll synthesize signals from the market to surface the strongest fits.",
  matches: [],
  insights: [
    "Share at least a role and one skill to unlock higher-quality scoring.",
    "Run the agent daily to stay ahead of new openings.",
    "Dismiss roles that feel off so we can tune future alerts."
  ]
};

export default function Page() {
  const [response, setResponse] = useState<AgentResponse>(initialResponse);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (values: PreferenceFormValues) => {
    const payload = {
      ...values,
      salary: typeof values.salary === "number" ? values.salary : null,
      keywords: values.keywords
        .split(",")
        .map((keyword) => keyword.trim())
        .filter(Boolean)
    };

    setIsLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        throw new Error("Failed to generate alerts");
      }

      const data = (await res.json()) as AgentResponse;
      setResponse(data);
    } catch (err) {
      console.error(err);
      setError("We hit an unexpected snag. Try again in a moment.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid gap-8">
      <PreferenceForm isLoading={isLoading} onSubmit={submit} />

      {error ? (
        <div className="card border-red-500/30 bg-red-500/10 text-sm text-red-200">
          {error}
        </div>
      ) : null}

      <AgentInsights headline={response.headline} summary={response.summary} insights={response.insights} />

      <section className="grid gap-4">
        <h2 className="text-lg font-semibold text-slate-100">Curated Matches</h2>
        <JobMatches matches={response.matches} />
      </section>
    </div>
  );
}
