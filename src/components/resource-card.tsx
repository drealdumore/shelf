"use client";

import { motion } from "framer-motion";
import type { Resource } from "@/lib/types/database";

interface ResourceCardProps {
  resource: Resource;
}

export function ResourceCard({ resource }: ResourceCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="group p-6 rounded-lg border bg-card hover:bg-muted/50 transition-all duration-300 hover:shadow-md hover:scale-[1.02]"
    >
      <div className="space-y-4">
        <div className="flex items-start justify-between gap-3">
          <a
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-base leading-tight group-hover:text-primary transition-colors duration-200 hover:underline flex items-center gap-2"
          >
            {resource.name}
          </a>
          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          </div>
        </div>

        <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed group-hover:text-foreground/80 transition-colors duration-200">
          {resource.description}
        </p>

        <div className="flex items-center justify-between">
          {resource.tags && resource.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {resource.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-1 text-xs bg-muted rounded-md text-muted-foreground group-hover:bg-muted/80 transition-colors duration-200"
                >
                  {tag}
                </span>
              ))}
              {resource.tags.length > 3 && (
                <span className="px-2 py-1 text-xs bg-muted rounded-md text-muted-foreground group-hover:bg-muted/80 transition-colors duration-200">
                  +{resource.tags.length - 3}
                </span>
              )}
            </div>
          )}
          
          {resource.subcategory && (
            <span className="text-xs text-muted-foreground bg-muted/50 px-2 py-1 rounded-md group-hover:bg-muted/70 transition-colors duration-200">
              {resource.subcategory}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
