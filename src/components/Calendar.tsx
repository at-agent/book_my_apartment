"use client";

import { useState, useEffect } from "react";
import { DayPicker, DateRange } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { format, addDays, isWeekend, isBefore, startOfToday } from "date-fns";

interface CalendarProps {
  selected: DateRange | undefined;
  onSelect: (range: DateRange | undefined) => void;
  bookedDates?: Date[];
}

export default function Calendar({ selected, onSelect, bookedDates = [] }: CalendarProps) {
  const [mounted, setMounted] = useState(false);
  const today = startOfToday();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Disable past dates and booked dates
  const disabledDays = [
    { before: today },
    ...bookedDates.map((date) => new Date(date)),
  ];

  if (!mounted) {
    return (
      <div className="flex items-center justify-center h-[300px] bg-surface rounded-[var(--radius-card)]">
        <div className="animate-pulse text-text-secondary">Loading calendar...</div>
      </div>
    );
  }

  return (
    <div className="bg-surface rounded-[var(--radius-card)] p-4 shadow-[var(--shadow-card)]">
      <style jsx global>{`
        .rdp {
          --rdp-cell-size: 40px;
          --rdp-accent-color: #DA7756 !important;
          --rdp-accent-background-color: #FDF4F0 !important;
          --rdp-background-color: #FDF4F0 !important;
          margin: 0;
          width: 100%;
        }
        .rdp-months {
          width: 100%;
          justify-content: center;
        }
        .rdp-month {
          width: 100%;
        }
        .rdp-table {
          width: 100%;
          max-width: 100%;
        }
        .rdp-head_cell {
          font-weight: 600;
          color: var(--color-text-secondary);
          font-size: 0.75rem;
          text-transform: uppercase;
        }
        .rdp-cell {
          padding: 2px;
        }
        .rdp-day {
          border-radius: 50%;
          font-weight: 500;
          transition: all 0.2s ease;
        }
        .rdp-day:hover:not(.rdp-day_disabled):not(.rdp-day_selected) {
          background-color: #FDF4F0 !important;
        }
        .rdp-day_selected,
        .rdp-day_selected:hover,
        .rdp-day_selected:focus {
          background-color: #DA7756 !important;
          color: white !important;
          font-weight: 600;
        }
        .rdp-day_range_middle {
          background-color: #DA7756 !important;
          color: white !important;
          border-radius: 0;
          opacity: 1 !important;
        }
        .rdp-day_range_start,
        .rdp-day_range_end {
          background-color: #DA7756 !important;
          color: white !important;
        }
        .rdp-day_range_start {
          border-radius: 50% 0 0 50%;
        }
        .rdp-day_range_end {
          border-radius: 0 50% 50% 0;
        }
        .rdp-day_range_start.rdp-day_range_end {
          border-radius: 50%;
        }
        .rdp-day_disabled {
          opacity: 0.3;
        }
        .rdp-nav_button,
        .rdp-nav button,
        .rdp-button_previous,
        .rdp-button_next,
        .rdp-chevron,
        .rdp button[name="previous-month"],
        .rdp button[name="next-month"] {
          color: #DA7756 !important;
          border-radius: 50%;
          width: 32px;
          height: 32px;
        }
        .rdp-nav_button:hover,
        .rdp-nav button:hover,
        .rdp-button_previous:hover,
        .rdp-button_next:hover {
          background-color: #FDF4F0 !important;
          color: #DA7756 !important;
        }
        .rdp-chevron,
        .rdp svg {
          color: #DA7756 !important;
          fill: #DA7756 !important;
          stroke: #DA7756 !important;
        }
        .rdp-caption_label {
          font-family: var(--font-display);
          font-weight: 600;
          font-size: 1.1rem;
          color: var(--color-text);
        }
        .rdp-day_today,
        .rdp-day_today:not(.rdp-day_selected),
        .rdp [aria-current="date"] {
          color: #DA7756 !important;
          font-weight: 700 !important;
        }
        .rdp-day_today:not(.rdp-day_selected):not(.rdp-day_range_middle) {
          border: 2px solid #DA7756 !important;
          background-color: transparent !important;
        }
        .rdp-day:focus {
          outline-color: #DA7756 !important;
        }
        @media (max-width: 400px) {
          .rdp {
            --rdp-cell-size: 36px;
          }
        }
      `}</style>
      <DayPicker
        mode="range"
        selected={selected}
        onSelect={onSelect}
        numberOfMonths={1}
        disabled={disabledDays}
        fromDate={today}
        toDate={addDays(today, 365)}
        modifiersClassNames={{
          selected: "rdp-day_selected",
          range_middle: "rdp-day_range_middle",
          range_start: "rdp-day_range_start",
          range_end: "rdp-day_range_end",
        }}
      />
    </div>
  );
}
