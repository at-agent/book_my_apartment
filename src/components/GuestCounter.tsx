"use client";

import { Minus, Plus } from "lucide-react";

interface GuestCounterProps {
  label: string;
  sublabel?: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
}

export default function GuestCounter({
  label,
  sublabel,
  value,
  onChange,
  min = 0,
  max = 10,
}: GuestCounterProps) {
  const decrease = () => {
    if (value > min) onChange(value - 1);
  };

  const increase = () => {
    if (value < max) onChange(value + 1);
  };

  return (
    <div className="flex items-center justify-between py-3">
      <div>
        <p className="font-medium text-text">{label}</p>
        {sublabel && <p className="text-sm text-text-secondary">{sublabel}</p>}
      </div>
      <div className="flex items-center gap-4">
        <button
          onClick={decrease}
          disabled={value <= min}
          className="w-8 h-8 rounded-full border border-border flex items-center justify-center hover:bg-primary-light hover:border-primary disabled:opacity-30 disabled:cursor-not-allowed transition-all"
        >
          <Minus size={16} />
        </button>
        <span className="w-8 text-center font-semibold text-lg text-primary">
          {value.toString().padStart(2, "0")}
        </span>
        <button
          onClick={increase}
          disabled={value >= max}
          className="w-8 h-8 rounded-full border border-border flex items-center justify-center hover:bg-primary-light hover:border-primary disabled:opacity-30 disabled:cursor-not-allowed transition-all"
        >
          <Plus size={16} />
        </button>
      </div>
    </div>
  );
}
