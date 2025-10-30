"use client";

import { useState, useEffect } from "react";
import { ResourceCard } from "@/components/resource-card";
import { createClient } from "@/lib/supabase/client";
import type { Resource, Category } from "@/lib/types/database";
import { motion } from "framer-motion";
import { notFound } from "next/navigation";

const categoryInfo: Record<Category, { title: string; description: string }> = {
  Frontend: {
    title: "Frontend",
    description: "A growing collection of frontend components, libraries, and tools built with React, Vue, Angular and more."
  },
  Backend: {
    title: "Backend", 
    description: "A curated collection of backend tools, APIs, databases, and serverless solutions for modern development."
  },
  Fullstack: {
    title: "Fullstack",
    description: "Complete application frameworks and boilerplates for rapid full-stack development."
  },
  DevOps: {
    title: "DevOps",
    description: "Essential DevOps tools for CI/CD, containers, monitoring, and cloud infrastructure."
  },
  Design: {
    title: "Design",
    description: "Design resources including UI/UX tools, icons, colors, fonts, and illustrations."
  },
  Tools: {
    title: "Tools",
    description: "Development utilities, editors, extensions, CLI tools, and testing frameworks."
  },
  Learning: {
    title: "Learning",
    description: "Educational resources including documentation, tutorials, courses, and books."
  }
};

export default function CategoryPage({ params }: { params: { slug: string } }) {
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);
  
  const category = params.slug as Category;
  const info = categoryInfo[category];
  
  if (!info) {
    notFound();
  }

  useEffect(() => {
    fetchResources();
  }, [category]);

  async function fetchResources() {
    try {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("resources")
        .select("*")
        .eq("status", "approved")
        .eq("category", category)
        .order("created_at", { ascending: false });

      if (error) throw error;
      setResources(data || []);
    } catch (error) {
      console.error("Error fetching resources:", error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="grow">
      <div className="mb-16 text-center">
        <h1 className="mb-3 font-heading text-4xl/[1.1] text-foreground md:text-5xl/[1.1]">
          {info.title}
        </h1>
        <p className="mx-auto max-w-3xl text-lg text-muted-foreground">
          {info.description}
        </p>
      </div>

      <div className="overflow-hidden">
        {loading ? (
          <div className="-m-px grid grid-cols-12 *:px-1 *:py-12 *:not-first:-ms-px *:not-first:-mt-px sm:*:px-8 xl:*:px-12">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="group/item relative border border-zinc-200 dark:border-zinc-900 col-span-12 sm:col-span-6 lg:col-span-4 flex justify-center items-center"
              >
                <div className="h-32 w-full bg-muted/30 animate-pulse rounded-lg" />
              </div>
            ))}
          </div>
        ) : resources.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <p className="text-lg text-muted-foreground">
              No resources found in this category yet.
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              Be the first to add one!
            </p>
          </div>
        ) : (
          <div className="-m-px grid grid-cols-12 *:px-1 *:py-12 *:not-first:-ms-px *:not-first:-mt-px sm:*:px-8 xl:*:px-12">
            {resources.map((resource) => (
              <motion.div
                key={resource.id}
                className="group/item relative border border-zinc-200 dark:border-zinc-900 col-span-12 sm:col-span-6 lg:col-span-4 flex justify-center items-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <ResourceCard resource={resource} />
              </motion.div>
            ))}
          </div>
        )}
      </div>

      <div className="mt-16 text-center md:mt-20">
        <h2 className="mb-6 font-heading text-3xl/[1.1] text-foreground">
          Didn't find what you were looking for?
        </h2>
        <a
          href="/add"
          className="inline-flex items-center justify-center gap-2 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground shadow-sm hover:bg-primary/90 h-9 px-4 py-2 rounded-full"
        >
          <span className="text-primary-foreground">Add Resource</span>
        </a>
      </div>
    </main>
  );
}