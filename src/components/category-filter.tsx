"use client";

import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import type { Category } from "@/lib/types/database";

const categories: (Category | "All")[] = [
  "All",
  "Frontend",
  "Backend",
  "Fullstack",
  "DevOps",
  "Design",
  "Tools",
  "Learning",
];

interface CategoryFilterProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

export function CategoryFilter({
  activeCategory,
  onCategoryChange,
}: CategoryFilterProps) {
  return (
    <div className="w-full overflow-x-auto pb-2">
      <div className="flex gap-2 min-w-max">
        {categories.map((category) => (
          <Button
            key={category}
            variant={activeCategory === category ? "default" : "outline"}
            size="sm"
            onClick={() => onCategoryChange(category)}
            className="relative"
          >
            {category}
            {activeCategory === category && (
              <motion.div
                layoutId="activeCategory"
                className="absolute inset-0 -z-10 rounded-md bg-primary"
                transition={{ type: "spring", duration: 0.5 }}
              />
            )}
          </Button>
        ))}
      </div>
    </div>
  );
}
