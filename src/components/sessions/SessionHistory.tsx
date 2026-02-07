import { useState } from "react";
import { useStartSession, useEndSession } from "@/hooks/useMemovault";
import { Play, Square, Loader2, AlertCircle } from "lucide-react";

export function SessionHistory() {
  const startSession = useStartSession();
  const endSession = useEndSession();
  const [context, setContext] = useState<{
    profile: string;
    recap: string[];
    relevant_facts: string[];
  } | null>(null);
  const [summary, setSummary] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleStart = async () => {
    try {
      setError(null);
      const result = await startSession.mutateAsync(undefined);
      setContext(result);
      setSummary(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to start session. Is the API server running?");
    }
  };

  const handleEnd = async () => {
    try {
      setError(null);
      const result = await endSession.mutateAsync();
      setSummary(result.summary || result.message);
      setContext(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to end session. Is the API server running?");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-3">
        <button
          onClick={handleStart}
          disabled={startSession.isPending}
          className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-50 transition-colors"
        >
          {startSession.isPending ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Play className="w-4 h-4" />
          )}
          Start Session
        </button>
        <button
          onClick={handleEnd}
          disabled={endSession.isPending}
          className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg bg-red-600 text-white hover:bg-red-700 disabled:opacity-50 transition-colors"
        >
          {endSession.isPending ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <Square className="w-4 h-4" />
          )}
          End Session
        </button>
      </div>

      {error && (
        <div className="flex items-center gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/20">
          <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
          <p className="text-sm text-red-400">{error}</p>
        </div>
      )}

      {context && (
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 space-y-4">
          <h3 className="text-sm font-medium text-zinc-400">Session Context</h3>
          {context.profile && (
            <div>
              <p className="text-xs text-zinc-500 mb-1">Profile</p>
              <p className="text-sm text-zinc-300 whitespace-pre-line">{context.profile}</p>
            </div>
          )}
          {context.recap.length > 0 && (
            <div>
              <p className="text-xs text-zinc-500 mb-1">Recent Sessions</p>
              <ul className="space-y-1">
                {context.recap.map((s, i) => (
                  <li key={i} className="text-sm text-zinc-300 pl-3 border-l-2 border-zinc-700">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {context.relevant_facts.length > 0 && (
            <div>
              <p className="text-xs text-zinc-500 mb-1">Relevant Facts</p>
              <ul className="space-y-1">
                {context.relevant_facts.map((f, i) => (
                  <li key={i} className="text-sm text-zinc-300 pl-3 border-l-2 border-brand-500/30">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {summary && (
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
          <h3 className="text-sm font-medium text-zinc-400 mb-2">Session Summary</h3>
          <p className="text-sm text-zinc-300">{summary}</p>
        </div>
      )}
    </div>
  );
}
