import { useState } from "react";
import { MemoryList } from "@/components/memories/MemoryList";
import { MemorySearch } from "@/components/memories/MemorySearch";
import { AddMemoryModal } from "@/components/memories/AddMemoryModal";
import { useDeleteMemory, useConsolidate } from "@/hooks/useMemovault";
import { Plus, Combine } from "lucide-react";

export function MemoriesPage() {
  const [showAdd, setShowAdd] = useState(false);
  const [tab, setTab] = useState<"all" | "search">("all");
  const deleteMem = useDeleteMemory();
  const consolidate = useConsolidate();

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-semibold text-zinc-100">Memories</h1>
        <div className="flex gap-2">
          <button
            onClick={() => consolidate.mutate(undefined)}
            disabled={consolidate.isPending}
            className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg bg-zinc-800 border border-zinc-700 text-zinc-300 hover:bg-zinc-700 transition-colors disabled:opacity-50"
          >
            <Combine className="w-4 h-4" />
            Consolidate
          </button>
          <button
            onClick={() => setShowAdd(true)}
            className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Memory
          </button>
        </div>
      </div>

      {consolidate.data && (
        <div className="mb-4 p-3 rounded-lg bg-emerald-950/50 border border-emerald-800/50 text-sm text-emerald-300">
          Consolidated: {consolidate.data.merged_groups} groups merged,{" "}
          {consolidate.data.total_removed} memories removed.
        </div>
      )}

      <div className="flex gap-1 mb-4 p-1 bg-zinc-900 rounded-lg w-fit">
        <button
          onClick={() => setTab("all")}
          className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
            tab === "all"
              ? "bg-zinc-800 text-zinc-100"
              : "text-zinc-500 hover:text-zinc-300"
          }`}
        >
          All Memories
        </button>
        <button
          onClick={() => setTab("search")}
          className={`px-3 py-1.5 text-sm rounded-md transition-colors ${
            tab === "search"
              ? "bg-zinc-800 text-zinc-100"
              : "text-zinc-500 hover:text-zinc-300"
          }`}
        >
          Search
        </button>
      </div>

      {tab === "all" ? (
        <MemoryList />
      ) : (
        <MemorySearch onDelete={(id) => deleteMem.mutate(id)} />
      )}

      <AddMemoryModal open={showAdd} onClose={() => setShowAdd(false)} />
    </div>
  );
}
