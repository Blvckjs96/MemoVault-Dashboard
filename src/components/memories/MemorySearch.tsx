import { useState } from "react";
import { Search } from "lucide-react";
import { useSearchMemories } from "@/hooks/useMemovault";
import { MemoryCard } from "./MemoryCard";

interface MemorySearchProps {
  onDelete: (id: string) => void;
}

export function MemorySearch({ onDelete }: MemorySearchProps) {
  const [query, setQuery] = useState("");
  const search = useSearchMemories();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      search.mutate({ query, topK: 10 });
    }
  };

  return (
    <div className="space-y-4">
      <form onSubmit={handleSearch} className="flex gap-2">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search memories..."
            className="w-full bg-zinc-900 border border-zinc-800 rounded-lg pl-10 pr-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50"
          />
        </div>
        <button
          type="submit"
          className="px-4 py-2 text-sm rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition-colors"
        >
          Search
        </button>
      </form>

      {search.data && (
        <div className="space-y-2">
          <p className="text-xs text-zinc-500">{search.data.total} results</p>
          {search.data.memories.map((mem) => (
            <MemoryCard key={mem.id} memory={mem} onDelete={onDelete} />
          ))}
        </div>
      )}
    </div>
  );
}
