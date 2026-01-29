"use client";

import { SpotType } from "@/lib/spots";
import Card from "./ui/Card";
import Badge from "./ui/Badge";
import { Star, Users, Check } from "lucide-react";

interface SpotCardProps {
  spot: SpotType;
  selected?: boolean;
  onSelect?: () => void;
}

export default function SpotCard({ spot, selected = false, onSelect }: SpotCardProps) {
  return (
    <Card
      variant={selected ? "elevated" : "bordered"}
      padding="none"
      className={`cursor-pointer transition-all duration-200 hover:shadow-[var(--shadow-elevated)] hover:border-primary/30 ${
        selected ? "ring-2 ring-dark" : ""
      }`}
      onClick={onSelect}
    >
      {/* Actual image - adjusted for vertical (9:16) photos */}
      <div className="relative aspect-[4/3] bg-primary-light overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={spot.image}
          alt={spot.name}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        {/* Comfort level badge */}
        <div className="absolute top-3 right-3">
          <Badge variant={spot.comfortLevel >= 4 ? "dark" : "outline"}>
            <Star size={10} className="mr-1" />
            {spot.comfortLevel >= 4 ? "Premium" : "Standard"}
          </Badge>
        </div>
        {/* Availability */}
        {!spot.available && (
          <div className="absolute inset-0 bg-dark/60 flex items-center justify-center">
            <span className="text-white font-medium text-sm">Not Available</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex justify-between items-start mb-1.5">
          <h3 className="font-semibold text-base text-text font-[family-name:var(--font-display)]">
            {spot.name}
          </h3>
          <div className="flex items-center gap-1 text-text-secondary">
            <Users size={13} />
            <span className="text-xs">{spot.capacity}</span>
          </div>
        </div>

        <p className="text-sm text-text-secondary mb-3 line-clamp-2 leading-relaxed">
          {spot.description}
        </p>

        {/* Amenities - Anthropic subtle style */}
        <div className="flex flex-wrap gap-1.5">
          {spot.amenities.slice(0, 3).map((amenity) => (
            <span
              key={amenity}
              className="text-xs bg-background text-text-secondary px-2 py-0.5 rounded border border-border"
            >
              {amenity}
            </span>
          ))}
          {spot.amenities.length > 3 && (
            <span className="text-xs text-text-secondary">
              +{spot.amenities.length - 3} more
            </span>
          )}
        </div>

        {/* Selection indicator */}
        {selected && (
          <div className="mt-3 pt-3 border-t border-border">
            <span className="text-dark font-medium text-sm flex items-center gap-1.5">
              <Check size={14} /> Selected
            </span>
          </div>
        )}
      </div>
    </Card>
  );
}
