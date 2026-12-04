"use client";

import React, { useState } from "react";
import { TemplateCard } from "@/components/catalog/TemplateCard";
import { SAMPLE_TEMPLATES, CATEGORIES } from "@/data/templates";
import {
  filterTemplatesByLanguage,
  TemplateLanguage,
} from "@/lib/template-filters";
import { Search, LayoutGrid, Grid3X3, Globe } from "lucide-react";

const SHORT_CATEGORY_LABELS: Record<string, string> = {
  all: "All",
  wedding: "Wedding",
  birthday: "Birthday",
  "baby-shower": "Baby Shower",
  housewarming: "Griha Pravesh",
  "naming-ceremony": "Naming Ceremony",
};

const LANGUAGE_OPTIONS: { id: TemplateLanguage; label: string }[] = [
  { id: "english", label: "English" },
  { id: "marathi", label: "Marathi" },
  { id: "hindi", label: "Hindi" },
  { id: "all", label: "All Languages" },
];

export const TemplatesCatalogClient: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedLang, setSelectedLang] = useState<TemplateLanguage>("english");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isCompact, setIsCompact] = useState<boolean>(true);

  const langFiltered = filterTemplatesByLanguage(SAMPLE_TEMPLATES, selectedLang);

  const filteredTemplates = langFiltered.filter((t) => {
    const matchesCat = selectedCategory === "all" || t.category === selectedCategory;
    const matchesSearch =
      searchQuery.trim() === "" ||
      t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
      t.categoryName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <>
      {/* Category Pills + Search + Language Filter Bar */}
      <div className="flex flex-col gap-3.5 mb-8">
        {/* Wrapped Mobile-Friendly Category Pills */}
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.slug)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                selectedCategory === cat.slug
                  ? "bg-amber-500 text-white shadow-md shadow-amber-500/20 font-semibold"
                  : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-amber-500/40"
              }`}
            >
              <span className="sm:hidden">{SHORT_CATEGORY_LABELS[cat.slug] || cat.name}</span>
              <span className="hidden sm:inline">{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Second Row: Language Filter (Default English) + Search & View Toggle */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Language Pills */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground mr-1">
              <Globe className="w-3.5 h-3.5 text-amber-500" />
              <span>Language:</span>
            </span>
            {LANGUAGE_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setSelectedLang(opt.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all ${
                  selectedLang === opt.id
                    ? "bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/40 font-semibold"
                    : "bg-card border border-border text-muted-foreground hover:text-foreground"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Search Box & View Density Toggle */}
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search templates, themes..."
                className="w-full pl-9 pr-3 py-2 bg-card border border-border rounded-xl text-xs text-foreground placeholder-muted-foreground focus:outline-none focus:border-amber-500 transition-colors"
              />
            </div>

            <div className="flex items-center bg-card border border-border rounded-xl p-1 shrink-0">
              <button
                type="button"
                onClick={() => setIsCompact(true)}
                title="Small Compact View"
                className={`p-1.5 rounded-lg text-xs transition-colors ${
                  isCompact ? "bg-amber-500 text-white shadow-sm" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsCompact(false)}
                title="Detailed View"
                className={`p-1.5 rounded-lg text-xs transition-colors ${
                  !isCompact ? "bg-amber-500 text-white shadow-sm" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Templates Grid */}
      {filteredTemplates.length > 0 ? (
        isCompact ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4">
            {filteredTemplates.map((template) => (
              <TemplateCard key={template.id} template={template} compact={true} />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredTemplates.map((template) => (
              <TemplateCard key={template.id} template={template} compact={false} />
            ))}
          </div>
        )
      ) : (
        <div className="text-center py-16 border border-dashed border-border rounded-2xl bg-card/40">
          <p className="text-muted-foreground text-sm">
            No {selectedLang !== "all" ? `${selectedLang} ` : ""}templates matched your filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("all");
              setSelectedLang("all");
              setSearchQuery("");
            }}
            className="mt-3 text-xs text-amber-500 font-semibold hover:underline"
          >
            Show All Languages &amp; Categories
          </button>
        </div>
      )}
    </>
  );
};
