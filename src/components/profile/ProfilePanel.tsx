import { useState, useEffect } from "react";
import { useProfile, useUpdateProfile } from "@/hooks/useMemovault";
import { Save, Loader2 } from "lucide-react";

const FIELDS = [
  { key: "name", label: "Name", type: "text" },
  { key: "timezone", label: "Timezone", type: "text" },
  { key: "language", label: "Language", type: "text" },
  { key: "style", label: "Communication Style", type: "text" },
] as const;

export function ProfilePanel() {
  const { data: profile, isLoading } = useProfile();
  const updateProfile = useUpdateProfile();
  const [form, setForm] = useState<Record<string, string>>({});
  const [projectInput, setProjectInput] = useState("");

  useEffect(() => {
    if (profile) {
      setForm({
        name: profile.name || "",
        timezone: profile.timezone || "",
        language: profile.language || "",
        style: profile.style || "",
      });
    }
  }, [profile]);

  if (isLoading || !profile) {
    return (
      <div className="flex items-center justify-center h-32">
        <Loader2 className="w-5 h-5 animate-spin text-zinc-500" />
      </div>
    );
  }

  const handleSave = async (field: string) => {
    await updateProfile.mutateAsync({ field, value: form[field] });
  };

  const addProject = async () => {
    if (!projectInput.trim()) return;
    const updated = [...profile.projects, projectInput.trim()];
    await updateProfile.mutateAsync({ field: "projects", value: updated });
    setProjectInput("");
  };

  const removeProject = async (idx: number) => {
    const updated = profile.projects.filter((_, i) => i !== idx);
    await updateProfile.mutateAsync({ field: "projects", value: updated });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        {FIELDS.map(({ key, label }) => (
          <div key={key} className="space-y-1.5">
            <label className="text-xs font-medium text-zinc-400">{label}</label>
            <div className="flex gap-2">
              <input
                value={form[key] || ""}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                className="flex-1 bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:ring-2 focus:ring-brand-500/50"
              />
              <button
                onClick={() => handleSave(key)}
                className="p-2 rounded-lg bg-zinc-800 border border-zinc-700 hover:bg-zinc-700 text-zinc-400 hover:text-white transition-colors"
              >
                <Save className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-2">
        <label className="text-xs font-medium text-zinc-400">Projects</label>
        <div className="flex flex-wrap gap-2">
          {profile.projects.map((p, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-zinc-800 border border-zinc-700 text-sm"
            >
              {p}
              <button
                onClick={() => removeProject(i)}
                className="text-zinc-500 hover:text-red-400 ml-1"
              >
                &times;
              </button>
            </span>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            value={projectInput}
            onChange={(e) => setProjectInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addProject())}
            placeholder="Add project..."
            className="flex-1 bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:ring-2 focus:ring-brand-500/50"
          />
          <button
            onClick={addProject}
            className="px-3 py-2 text-sm rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition-colors"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
