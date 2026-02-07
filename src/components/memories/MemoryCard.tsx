import { Trash2 } from "lucide-react";
import { formatDate } from "@/lib/utils";
import type { Memory } from "@/api/client";

interface MemoryCardProps {
  memory: Memory;
  onDelete: (id: string) => void;
}

export function MemoryCard({ memory, onDelete }: MemoryCardProps) {
  return (
    <div className="group p-4 rounded-xl bg-zinc-900 border border-zinc-800 hover:border-zinc-700 transition-colors">
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm text-zinc-200 flex-1">{memory.memory}</p>
        <button
          onClick={() => onDelete(memory.id)}
          className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-red-500/10 text-zinc-500 hover:text-red-400 transition-all"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>
      </div>
      <div className="flex items-center gap-2 mt-2.5">
        {memory.type && (
          <span className="text-[10px] px-1.5 py-0.5 rounded bg-brand-500/15 text-brand-400 font-medium">
            {memory.type}
          </span>
        )}
        {memory.created_at && (
          <span className="text-[10px] text-zinc-500">{formatDate(memory.created_at)}</span>
        )}
        <span className="text-[10px] text-zinc-600 font-mono">{memory.id.slice(0, 8)}</span>
      </div>
    </div>
  );
}
