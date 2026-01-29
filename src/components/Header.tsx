"use client";

import { MapPin, Home } from "lucide-react";
import Link from "next/link";
import { UserButton } from '@clerk/nextjs';

interface HeaderProps {
  showBack?: boolean;
  title?: string;
}

export default function Header({ showBack = false, title }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      <div className="max-w-lg mx-auto px-4 py-3 flex items-center justify-between">
        {showBack ? (
          <Link
            href="/"
            className="w-9 h-9 rounded-lg bg-surface border border-border flex items-center justify-center hover:bg-primary-light transition-colors"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-text"
            >
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </Link>
        ) : (
          <div className="flex items-center gap-2">
            <span className="text-xs text-text-secondary font-medium">Location</span>
          </div>
        )}

        {title ? (
          <h1 className="font-semibold text-base font-[family-name:var(--font-display)]">
            {title}
          </h1>
        ) : (
          <div className="flex items-center gap-1.5">
            <MapPin size={14} className="text-primary" />
            <span className="font-medium text-sm">San Francisco, CA</span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-text-secondary"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>
        )}

        <div className="flex items-center gap-2">
          {/* User profile - always shown since auth is required */}
          <UserButton 
            appearance={{
              elements: {
                avatarBox: "w-9 h-9"
              }
            }}
          />
          
          {showBack && (
            <Link
              href="/"
              className="w-9 h-9 rounded-lg bg-surface border border-border flex items-center justify-center hover:bg-primary-light transition-colors"
            >
              <Home size={18} className="text-text" />
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
