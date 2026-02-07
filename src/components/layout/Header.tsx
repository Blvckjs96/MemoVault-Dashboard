import { useStats } from "@/hooks/useMemovault";
import { Activity } from "lucide-react";

export function Header() {
  const { data: stats } = useStats();

  return (
    <header className="h-14 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-sm flex items-center justify-between px-6 sticky top-0 z-10">
      <div />
      <div className="flex items-center gap-4">
        {stats && (
          <div className="flex items-center gap-2 text-sm text-zinc-400">
            <Activity className="w-3.5 h-3.5 text-green-500" />
            <span>{stats.memory_count} memories</span>
            <span className="text-zinc-600">|</span>
            <span className="capitalize">{stats.backend}</span>
          </div>
        )}
      </div>
    </header>
  );
}
