"use client";

import { useMemo, useState } from "react";

export type PreferenceFormValues = {
  role: string;
  location: string;
  salary: number | "";
  workplace: "remote" | "hybrid" | "onsite" | "any";
  keywords: string;
};

export type PreferenceFormProps = {
  isLoading: boolean;
  onSubmit: (values: PreferenceFormValues) => Promise<void>;
};

const workplaceOptions: PreferenceFormValues["workplace"][] = ["any", "remote", "hybrid", "onsite"];

export function PreferenceForm({ isLoading, onSubmit }: PreferenceFormProps) {
  const [state, setState] = useState<PreferenceFormValues>({
    role: "",
    location: "remote",
    salary: "",
    workplace: "remote",
    keywords: ""
  });

  const disableSubmit = useMemo(() => {
    return !state.role.trim() && !state.keywords.trim();
  }, [state.keywords, state.role]);

  return (
    <form
      className="card card-highlight mb-8 grid gap-6 md:grid-cols-[1fr,1fr]"
      onSubmit={async (event) => {
        event.preventDefault();
        await onSubmit(state);
      }}
    >
      <div className="flex flex-col gap-3">
        <label className="text-sm font-medium text-slate-300" htmlFor="role">
          Target role
        </label>
        <input
          id="role"
          placeholder="e.g. Senior Frontend, ML Engineer"
          value={state.role}
          onChange={(event) => setState((prev) => ({ ...prev, role: event.target.value }))}
        />
        <p className="text-xs text-slate-500">The agent ranks matches higher when the title aligns exactly.</p>
      </div>

      <div className="flex flex-col gap-3">
        <label className="text-sm font-medium text-slate-300" htmlFor="location">
          Location preference
        </label>
        <input
          id="location"
          placeholder="Remote, Austin, Bay Area"
          value={state.location}
          onChange={(event) => setState((prev) => ({ ...prev, location: event.target.value }))}
        />
        <p className="text-xs text-slate-500">Leave blank to consider all locations.</p>
      </div>

      <div className="flex flex-col gap-3">
        <label className="text-sm font-medium text-slate-300" htmlFor="salary">
          Salary floor (USD)
        </label>
        <input
          id="salary"
          type="number"
          placeholder="150000"
          value={state.salary}
          onChange={(event) =>
            setState((prev) => ({
              ...prev,
              salary: event.target.value === "" ? "" : Number(event.target.value)
            }))
          }
          min={0}
        />
        <p className="text-xs text-slate-500">Used to filter out roles with lower compensation bands.</p>
      </div>

      <div className="flex flex-col gap-3">
        <label className="text-sm font-medium text-slate-300" htmlFor="workplace">
          Workplace style
        </label>
        <select
          id="workplace"
          value={state.workplace}
          onChange={(event) => setState((prev) => ({ ...prev, workplace: event.target.value as PreferenceFormValues["workplace"] }))}
        >
          {workplaceOptions.map((option) => (
            <option key={option} value={option}>
              {option === "any" ? "Any" : option.charAt(0).toUpperCase() + option.slice(1)}
            </option>
          ))}
        </select>
        <p className="text-xs text-slate-500">Remote prioritizes remote-first roles but may surface hybrid matches.</p>
      </div>

      <div className="md:col-span-2 flex flex-col gap-3">
        <label className="text-sm font-medium text-slate-300" htmlFor="keywords">
          Key skills or tools
        </label>
        <textarea
          id="keywords"
          rows={2}
          placeholder="TypeScript, design systems, AI, leadership"
          value={state.keywords}
          onChange={(event) => setState((prev) => ({ ...prev, keywords: event.target.value }))}
        />
        <p className="text-xs text-slate-500">
          Comma-separated skills help the agent reason about expertise overlap. More context improves matching quality.
        </p>
      </div>

      <div className="md:col-span-2 flex justify-end gap-3">
        <button
          type="submit"
          disabled={isLoading || disableSubmit}
        >
          {isLoading ? "Generating" : "Generate alerts"}
        </button>
        <button
          type="button"
          className="bg-transparent text-slate-400 hover:text-slate-100"
          onClick={() =>
            setState({
              role: "Senior Frontend Engineer",
              location: "remote",
              salary: 180000,
              workplace: "remote",
              keywords: "TypeScript, design systems, AI"
            })
          }
        >
          Load sample
        </button>
      </div>
    </form>
  );
}
