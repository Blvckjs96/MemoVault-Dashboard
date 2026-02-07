import { Brain, MessageSquare, User, Zap } from "lucide-react";
import type { Stats } from "@/api/client";

interface StatsCardsProps {
  stats: Stats;
}

export function StatsCards({ stats }: StatsCardsProps) {
  const profileFields = Object.values(stats.profile).filter(
    (v) => v !== null && v !== "" && !(Array.isArray(v) && v.length === 0) && !(typeof v === "object" && !Array.isArray(v) && Object.keys(v as object).length === 0)
  ).length;
  const profileTotal = Object.keys(stats.profile).length;
  const profilePct = profileTotal > 0 ? Math.round((profileFields / profileTotal) * 100) : 0;

  const cards = [
    {
      label: "Total Memories",
      value: stats.memory_count,
      icon: Brain,
      color: "text-brand-400",
      bg: "bg-brand-500/10",
    },
    {
      label: "Memory Types",
      value: Object.keys(stats.memory_types).length,
      icon: Zap,
      color: "text-amber-400",
      bg: "bg-amber-500/10",
    },
    {
      label: "Profile",
      value: `${profilePct}%`,
      icon: User,
      color: "text-emerald-400",
      bg: "bg-emerald-500/10",
    },
    {
      label: "Threshold",
      value: `${stats.importance_threshold}/10`,
      icon: MessageSquare,
      color: "text-violet-400",
      bg: "bg-violet-500/10",
    },
  ];

  return (
    <div className="grid grid-cols-4 gap-4">
      {cards.map((card) => (
        <div
          key={card.label}
          className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 flex items-center gap-4"
        >
          <div className={`w-10 h-10 rounded-lg ${card.bg} flex items-center justify-center`}>
            <card.icon className={`w-5 h-5 ${card.color}`} />
          </div>
          <div>
            <p className="text-2xl font-semibold">{card.value}</p>
            <p className="text-xs text-zinc-500">{card.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
