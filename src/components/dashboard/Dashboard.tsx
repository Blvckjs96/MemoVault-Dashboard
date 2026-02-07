import { useStats, useMemories } from "@/hooks/useMemovault";
import { StatsCards } from "./StatsCards";
import { TypeDistributionChart, TypeBarChart } from "./Charts";
import { truncate, formatDate } from "@/lib/utils";
import { Loader2 } from "lucide-react";

export function Dashboard() {
  const { data: stats, isLoading: statsLoading, error: statsError } = useStats();
  const { data: memoriesData, isLoading: memoriesLoading, error: memoriesError } = useMemories(5);

  if (statsLoading || memoriesLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-6 h-6 animate-spin text-zinc-500" />
      </div>
    );
  }

  if (statsError || memoriesError) {
    return (
      <div className="flex flex-col items-center justify-center h-64 gap-3">
        <p className="text-sm text-red-400">Failed to load dashboard data</p>
        <p className="text-xs text-zinc-500">
          {(statsError || memoriesError)?.message || "Check that the MemoVault API server is running (memovault api)"}
        </p>
      </div>
    );
  }

  if (!stats) return null;

  return (
    <div className="space-y-6">
      <StatsCards stats={stats} />

      <div className="grid grid-cols-2 gap-4">
        <TypeDistributionChart stats={stats} />
        <TypeBarChart stats={stats} />
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-6">
        <h3 className="text-sm font-medium text-zinc-400 mb-4">Recent Memories</h3>
        {memoriesData && memoriesData.memories.length > 0 ? (
          <div className="space-y-3">
            {memoriesData.memories.map((mem) => (
              <div
                key={mem.id}
                className="flex items-start justify-between p-3 rounded-lg bg-zinc-800/50 border border-zinc-800"
              >
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-zinc-200">{truncate(mem.memory, 120)}</p>
                  <div className="flex items-center gap-2 mt-1.5">
                    {mem.type && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-brand-500/15 text-brand-400 font-medium">
                        {mem.type}
                      </span>
                    )}
                    {mem.created_at && (
                      <span className="text-[10px] text-zinc-500">{formatDate(mem.created_at)}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-zinc-500 text-sm">No memories stored yet</p>
        )}
      </div>
    </div>
  );
}
