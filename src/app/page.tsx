"use client";

import { useState, useEffect } from "react";
import { ResourceCard } from "@/components/resource-card";
import { CategoryFilter } from "@/components/category-filter";
import { createClient } from "@/lib/supabase/client";
import type { Resource } from "@/lib/types/database";
import { motion } from "framer-motion";

export default function Home() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    fetchResources();
  }, []);

  async function fetchResources() {
    try {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("resources")
        .select("*")
        .eq("status", "approved")
        .order("created_at", { ascending: false });

      if (error) throw error;
      setResources(data || []);
    } catch (error) {
      console.error("Error fetching resources:", error);
    } finally {
      setLoading(false);
    }
  }

  const filteredResources = activeCategory === "All"
    ? resources
    : resources.filter((r) => r.category === activeCategory);

  return (
    <div className="container py-8 space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="space-y-4"
      >
        <div className="space-y-2">
          <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
            Developer Resources
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            Discover and share curated tools, libraries, and resources to supercharge your development workflow.
          </p>
        </div>

        <CategoryFilter
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
        />
      </motion.div>

      {loading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="h-48 rounded-lg border-2 bg-muted/30 animate-pulse"
            />
          ))}
        </div>
      ) : filteredResources.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <p className="text-lg text-muted-foreground">
            No resources found in this category yet.
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            Be the first to add one!
          </p>
        </div>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredResources.map((resource) => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </motion.div>
      )}
    </div>
  );
}
