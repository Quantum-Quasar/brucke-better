"use client";

import React from "react";
import type { LucideIcon } from "lucide-react";
import type { SettingId, SettingsSearch } from "./settings-search";

export interface SettingItemProps {
  id: SettingId;
  icon: LucideIcon;
  title: string;
  description: React.ReactNode;
  children: React.ReactNode;
  matches: SettingsSearch["matches"];
}

export const SettingItem: React.FC<SettingItemProps> = ({
  id,
  icon: Icon,
  title,
  description,
  children,
  matches,
}) => {
  if (!matches(id)) return null;

  return (
    <div
      id={`setting-${id}`}
      data-setting-id={id}
      className="py-4 border-b border-[var(--sub-color)]/15 last:border-b-0 transition-colors"
    >
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
        {/* Left column: Title & Description */}
        <div className="space-y-1 md:max-w-[55%]">
          <div className="flex items-center gap-2">
            <Icon className="w-4 h-4 text-[var(--main-color)] shrink-0" />
            <h3 id={`setting-title-${id}`} className="font-mono text-sm font-semibold text-[var(--text-color)] lowercase tracking-tight">
              {title}
            </h3>
          </div>
          <div id={`setting-description-${id}`} className="text-[13px] text-[var(--sub-color)] leading-relaxed">
            {description}
          </div>
        </div>

        {/* Right column: Interactive Controls */}
        <div
          role="group"
          aria-labelledby={`setting-title-${id}`}
          aria-describedby={`setting-description-${id}`}
          className="flex min-w-0 items-center justify-start md:justify-end flex-wrap gap-1.5"
        >
          {children}
        </div>
      </div>
    </div>
  );
};
