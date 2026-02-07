import { SessionHistory } from "@/components/sessions/SessionHistory";

export function SessionsPage() {
  return (
    <div>
      <h1 className="text-xl font-semibold text-zinc-100 mb-6">Sessions</h1>
      <SessionHistory />
    </div>
  );
}
