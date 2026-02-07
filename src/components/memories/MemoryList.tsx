import { useMemories, useDeleteMemory } from "@/hooks/useMemovault";
import { MemoryCard } from "./MemoryCard";
import { Loader2 } from "lucide-react";

export function MemoryList() {
  const { data, isLoading, error } = useMemories(100);
  const deleteMem = useDeleteMemory();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-32">
        <Loader2 className="w-5 h-5 animate-spin text-zinc-500" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-32 gap-2">
        <p className="text-sm text-red-400">Failed to load memories</p>
        <p className="text-xs text-zinc-500">{error.message || "Check that the MemoVault API server is running"}</p>
      </div>
    );
  }

  if (!data || data.memories.length === 0) {
    return <p className="text-sm text-zinc-500">No memories stored yet.</p>;
  }

  return (
    <div className="space-y-2">
      <p className="text-xs text-zinc-500">{data.total} total memories</p>
      {data.memories.map((mem) => (
        <MemoryCard
          key={mem.id}
          memory={mem}
          onDelete={(id) => deleteMem.mutate(id)}
        />
      ))}
    </div>
  );
}
