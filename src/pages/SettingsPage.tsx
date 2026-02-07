import { SettingsPanel } from "@/components/settings/SettingsPanel";

export function SettingsPage() {
  return (
    <div>
      <h1 className="text-xl font-semibold text-zinc-100 mb-6">Settings</h1>
      <SettingsPanel />
    </div>
  );
}
