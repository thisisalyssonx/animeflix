"use client";

import { WatchStatus, WATCH_STATUS_LABELS } from "../types/anime";

interface WatchStatusSelectorProps {
  status: WatchStatus;
  onChange: (status: WatchStatus) => void;
}

const STATUS_CONFIG: { value: WatchStatus; icon: string; color: string; bg: string }[] = [
  {
    value: "watching",
    icon: "▶",
    color: "text-blue-400",
    bg: "bg-blue-500/10 border-blue-500/30 hover:bg-blue-500/20",
  },
  {
    value: "watched",
    icon: "✓",
    color: "text-green-400",
    bg: "bg-green-500/10 border-green-500/30 hover:bg-green-500/20",
  },
  {
    value: "plan_to_watch",
    icon: "☆",
    color: "text-amber-400",
    bg: "bg-amber-500/10 border-amber-500/30 hover:bg-amber-500/20",
  },
];

export function WatchStatusSelector({ status, onChange }: WatchStatusSelectorProps) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs text-neutral-400 uppercase tracking-wider font-semibold">Status</span>
      <div className="flex flex-wrap gap-2">
        {STATUS_CONFIG.map((item) => {
          const isActive = status === item.value;
          return (
            <button
              key={item.value}
              onClick={() => onChange(isActive ? "none" : item.value)}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-sm font-medium transition-all duration-200 ${
                isActive
                  ? `${item.bg} ${item.color} border-current shadow-lg scale-[1.02]`
                  : "bg-neutral-800/50 border-neutral-700/50 text-neutral-400 hover:text-neutral-300 hover:border-neutral-600"
              }`}
            >
              <span className="text-base">{item.icon}</span>
              <span>{WATCH_STATUS_LABELS[item.value]}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
