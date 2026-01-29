"use client";

import { apartmentInfo, spots, SpotType } from "@/lib/spots";
import Badge from "./ui/Badge";
import { Star, MapPin, Home, Users } from "lucide-react";

interface ApartmentHeroProps {
  onSpotClick?: (spot: SpotType) => void;
}

export default function ApartmentHero({ onSpotClick }: ApartmentHeroProps) {
  return (
    <div className="relative animate-fade-in-up">
      {/* Header */}
      <div className="text-center mb-4">
        <Badge variant="secondary" className="mb-2">
          <Home size={11} className="mr-1" />
          Friend&apos;s Place • Free Stay
        </Badge>
        <h2 className="text-2xl font-semibold text-text font-[family-name:var(--font-display)] mb-1">
          {apartmentInfo.name}
        </h2>
        <div className="flex items-center justify-center gap-3 text-sm">
          <div className="flex items-center gap-1 text-text-secondary">
            <MapPin size={13} />
            <span>{apartmentInfo.neighborhood}</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={12}
                  className={i < Math.floor(apartmentInfo.rating) ? "text-primary fill-primary" : "text-border"}
                />
              ))}
            </div>
            <span className="text-text font-medium ml-0.5">
              {apartmentInfo.rating}
            </span>
          </div>
        </div>
      </div>

      {/* 5 Sleeping Spots - Horizontal Scroll */}
      <div className="flex gap-3 overflow-x-auto pb-3 -mx-4 px-4 scrollbar-hide snap-x snap-mandatory">
        {spots.map((spot) => (
          <button 
            key={spot.id} 
            onClick={() => onSpotClick?.(spot)} 
            className="flex-shrink-0 w-[70%] snap-center text-left"
          >
            <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-primary-light border border-border">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={spot.image}
                alt={spot.name}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/20 to-transparent"></div>
              
              {/* Content overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-white font-semibold text-lg mb-1 font-[family-name:var(--font-display)]">
                  {spot.name}
                </h3>
                <div className="flex items-center gap-2 text-white/80 text-sm mb-2">
                  <Users size={14} />
                  <span>{spot.capacity} {spot.capacity === 1 ? 'guest' : 'guests'}</span>
                </div>
                <Badge 
                  variant={spot.comfortLevel >= 4 ? "dark" : "outline"} 
                  className="text-xs"
                >
                  <Star size={10} className="mr-1" />
                  {spot.comfortLevel >= 4 ? "Premium" : "Standard"}
                </Badge>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Scroll indicator */}
      <div className="flex justify-center gap-1.5 mt-2">
        {spots.map((spot, i) => (
          <div 
            key={spot.id}
            className={`w-1.5 h-1.5 rounded-full ${i === 0 ? 'bg-primary' : 'bg-border'}`}
          />
        ))}
      </div>
    </div>
  );
}
