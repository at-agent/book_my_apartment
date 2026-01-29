"use client";

import { DateRange } from "react-day-picker";
import { format } from "date-fns";
import { ArrowRight } from "lucide-react";

interface DateDisplayProps {
  dateRange: DateRange | undefined;
}

export default function DateDisplay({ dateRange }: DateDisplayProps) {
  const hasFrom = dateRange?.from;
  const hasTo = dateRange?.to;

  return (
    <div className="bg-surface rounded-[var(--radius-card)] p-6 shadow-[var(--shadow-card)]">
      <h3 className="text-lg font-semibold font-[family-name:var(--font-display)] text-center mb-6">
        Book a Room
      </h3>
      
      <div className="flex items-center justify-between">
        {/* Check In */}
        <div className="text-center flex-1">
          <p className="text-xs text-text-secondary uppercase tracking-wide mb-1">Check In</p>
          {hasFrom ? (
            <>
              <p className="text-2xl font-bold text-primary font-[family-name:var(--font-display)]">
                {format(dateRange.from!, "EEE d")}
              </p>
              <p className="text-sm text-text-secondary">
                {format(dateRange.from!, "MMMM")}
              </p>
            </>
          ) : (
            <p className="text-lg text-text-secondary">Select date</p>
          )}
        </div>

        {/* Arrow */}
        <div className="flex-shrink-0 mx-4">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
            <ArrowRight size={20} className="text-white" />
          </div>
        </div>

        {/* Check Out */}
        <div className="text-center flex-1">
          <p className="text-xs text-text-secondary uppercase tracking-wide mb-1">Check Out</p>
          {hasTo ? (
            <>
              <p className="text-2xl font-bold text-primary font-[family-name:var(--font-display)]">
                {format(dateRange.to!, "EEE d")}
              </p>
              <p className="text-sm text-text-secondary">
                {format(dateRange.to!, "MMMM")}
              </p>
            </>
          ) : (
            <p className="text-lg text-text-secondary">Select date</p>
          )}
        </div>
      </div>
    </div>
  );
}
