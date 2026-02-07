import { useState } from "react";
import { useStats } from "@/hooks/useMemovault";
import { Loader2 } from "lucide-react";

export function SettingsPanel() {
  const { data: stats, isLoading, error } = useStats();
  const [apiUrl, setApiUrl] = useState(
    localStorage.getItem("memovault_api_url") || "http://localhost:8080"
  );

  const saveApiUrl = () => {
    localStorage.setItem("memovault_api_url", apiUrl);
    window.location.reload();
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-32">
        <Loader2 className="w-5 h-5 animate-spin text-zinc-500" />
      </div>
    );
  }

  if (error && !stats) {
    return (
      <div className="space-y-6 max-w-2xl">
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 space-y-4">
          <h3 className="text-sm font-medium text-zinc-400">API Connection</h3>
          <div className="flex gap-2">
            <input
              value={apiUrl}
              onChange={(e) => setApiUrl(e.target.value)}
              className="flex-1 bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-zinc-100 font-mono focus:outline-none focus:ring-2 focus:ring-brand-500/50"
            />
            <button
              onClick={saveApiUrl}
              className="px-4 py-2 text-sm rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition-colors"
            >
              Save
            </button>
          </div>
          <p className="text-xs text-red-400">Cannot connect to API. Run: memovault api</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 space-y-4">
        <h3 className="text-sm font-medium text-zinc-400">API Connection</h3>
        <div className="flex gap-2">
          <input
            value={apiUrl}
            onChange={(e) => setApiUrl(e.target.value)}
            className="flex-1 bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-zinc-100 font-mono focus:outline-none focus:ring-2 focus:ring-brand-500/50"
          />
          <button
            onClick={saveApiUrl}
            className="px-4 py-2 text-sm rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition-colors"
          >
            Save
          </button>
        </div>
      </div>

      {stats && (
        <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 space-y-3">
          <h3 className="text-sm font-medium text-zinc-400">System Info</h3>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div className="flex justify-between p-2 rounded bg-zinc-800/50">
              <span className="text-zinc-500">Status</span>
              <span className="text-emerald-400">{stats.status}</span>
            </div>
            <div className="flex justify-between p-2 rounded bg-zinc-800/50">
              <span className="text-zinc-500">Backend</span>
              <span className="text-zinc-200">{stats.backend}</span>
            </div>
            <div className="flex justify-between p-2 rounded bg-zinc-800/50">
              <span className="text-zinc-500">Auto Score</span>
              <span className="text-zinc-200">{stats.auto_score ? "Enabled" : "Disabled"}</span>
            </div>
            <div className="flex justify-between p-2 rounded bg-zinc-800/50">
              <span className="text-zinc-500">Threshold</span>
              <span className="text-zinc-200">{stats.importance_threshold}/10</span>
            </div>
          </div>
        </div>
      )}

      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
        <h3 className="text-sm font-medium text-zinc-400 mb-2">About</h3>
        <p className="text-sm text-zinc-500">
          MemoVault Desktop v0.1.0 — A personal memory system for AI assistants.
        </p>
      </div>
    </div>
  );
}
