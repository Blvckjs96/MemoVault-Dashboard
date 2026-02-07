import { useState } from "react";
import { X } from "lucide-react";
import { useAddMemory } from "@/hooks/useMemovault";

interface AddMemoryModalProps {
  open: boolean;
  onClose: () => void;
}

const TYPES = ["fact", "preference", "event", "opinion", "procedure", "personal"];

export function AddMemoryModal({ open, onClose }: AddMemoryModalProps) {
  const [content, setContent] = useState("");
  const [type, setType] = useState("");
  const [skipScoring, setSkipScoring] = useState(false);
  const addMemory = useAddMemory();

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    await addMemory.mutateAsync({ content, type: type || undefined, skipScoring });
    setContent("");
    setType("");
    setSkipScoring(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-lg bg-zinc-900 border border-zinc-800 rounded-2xl p-6 shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold">Add Memory</h2>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-zinc-800 text-zinc-400">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What should I remember?"
            rows={4}
            className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 resize-none"
            autoFocus
          />

          <div className="flex items-center gap-3">
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:ring-2 focus:ring-brand-500/50"
            >
              <option value="">Auto-classify</option>
              {TYPES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>

            <label className="flex items-center gap-2 text-sm text-zinc-400 cursor-pointer">
              <input
                type="checkbox"
                checked={skipScoring}
                onChange={(e) => setSkipScoring(e.target.checked)}
                className="rounded border-zinc-600 bg-zinc-800"
              />
              Skip scoring
            </label>
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm rounded-lg border border-zinc-700 text-zinc-400 hover:bg-zinc-800 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!content.trim() || addMemory.isPending}
              className="px-4 py-2 text-sm rounded-lg bg-brand-600 text-white hover:bg-brand-700 disabled:opacity-50 transition-colors"
            >
              {addMemory.isPending ? "Saving..." : "Save Memory"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
