"use client";

import {
  Wifi,
  Tv,
  UtensilsCrossed,
  Coffee,
  WashingMachine,
  Car,
  Snowflake,
  Flame,
  Bath,
  Bed,
  Sofa,
  Moon,
  DoorOpen,
  LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  wifi: Wifi,
  tv: Tv,
  kitchen: UtensilsCrossed,
  coffee: Coffee,
  washer: WashingMachine,
  parking: Car,
  ac: Snowflake,
  heating: Flame,
  bath: Bath,
  bed: Bed,
  sofa: Sofa,
  quiet: Moon,
  private: DoorOpen,
};

interface AmenityIconProps {
  icon: string;
  size?: number;
  className?: string;
}

export default function AmenityIcon({ icon, size = 20, className = "" }: AmenityIconProps) {
  const IconComponent = iconMap[icon] || Wifi;
  
  return (
    <IconComponent 
      size={size} 
      className={`text-primary ${className}`}
    />
  );
}
