"use client";

import { useState, useEffect } from "react";
import { CategoryFilter } from "@/components/category-filter";
import { createClient } from "@/lib/supabase/client";
import type { Resource } from "@/lib/types/database";
import { motion } from "framer-motion";
import { Search } from "lucide-react";

export default function Home() {
  const [resources, setResources] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);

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

  return (
    <div className="container py-16 space-y-16">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl max-sm:text-center"
      >
        <h1 className="mb-4 font-heading text-4xl/[1.1] text-foreground md:text-5xl/[1.1]">
          Beautiful developer resources curated for modern development.
        </h1>
        <p className="mb-8 text-lg text-muted-foreground">
          An open-source collection of tools, libraries, and resources to quickly build amazing applications.
        </p>
        
        {/* Search Bar */}
        <div className="inline-flex h-10 w-fit min-w-72 cursor-text rounded-full border bg-background px-4 py-2 text-sm text-foreground outline-none placeholder:text-muted-foreground/70 focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/50">
          <span className="flex grow items-center gap-2">
            <Search className="h-5 w-5 text-muted-foreground" />
            <span className="font-normal text-muted-foreground">Quick search...</span>
            <div className="pointer-events-none ml-auto flex items-center justify-center text-muted-foreground/80">
              <kbd className="inline-flex font-[inherit] text-xs font-medium text-muted-foreground">
                <span className="opacity-70">⌘</span>K
              </kbd>
            </div>
          </span>
        </div>
      </motion.div>

      {/* Categories Section */}
      <div className="relative my-16">
        {loading ? (
          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {[...Array(7)].map((_, i) => (
              <div key={i} className="space-y-3 text-center">
                <div className="h-32 w-full bg-muted/30 animate-pulse rounded-xl" />
                <div className="h-4 w-20 bg-muted/30 animate-pulse rounded mx-auto" />
                <div className="h-3 w-32 bg-muted/30 animate-pulse rounded mx-auto" />
              </div>
            ))}
          </div>
        ) : (
          <CategoryFilter resources={resources} />
        )}
      </div>

      {/* Newsletter Section */}
      {/* <div className="dark relative overflow-hidden rounded-xl bg-zinc-900 px-4 py-14 sm:px-8">
        <svg className="absolute top-0 left-0 -translate-x-1/2" xmlns="http://www.w3.org/2000/svg" width="267" height="268" fill="none" aria-hidden="true">
          <g filter="url(#_r_j8_a)" style={{mixBlendMode: 'plus-lighter'}}>
            <path fill="#fff" fillOpacity=".48" d="M189 76.284 242.642 24 189 83.753v19.691l-8.148-6.11L24 244 176.099 89.864v-13.58H189 Z" />
          </g>
          <defs>
            <filter id="_r_j8_a" width="266.642" height="268" x="0" y="0" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_809_24" stdDeviation="12" />
            </filter>
          </defs>
        </svg>
        <svg className="absolute right-0 bottom-0 translate-x-1/4" xmlns="http://www.w3.org/2000/svg" width="267" height="268" fill="none" aria-hidden="true">
          <g filter="url(#_r_j9_a)" style={{mixBlendMode: 'plus-lighter'}}>
            <path fill="#fff" fillOpacity=".48" d="M189 76.284 242.642 24 189 83.753v19.691l-8.148-6.11L24 244 176.099 89.864v-13.58H189 Z" />
          </g>
          <defs>
            <filter id="_r_j9_a" width="266.642" height="268" x="0" y="0" colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse">
              <feFlood floodOpacity="0" result="BackgroundImageFix" />
              <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
              <feGaussianBlur result="effect1_foregroundBlur_809_24" stdDeviation="12" />
            </filter>
          </defs>
        </svg>
        <div className="flex flex-col items-center justify-between gap-6 lg:flex-row">
          <h2 className="font-heading text-2xl/[1.1] text-white md:text-3xl/[1.1]">
            Get notified when new resources are added.
          </h2>
          <form className="space-y-4">
            <div className="space-y-2">
              <div className="inline-flex gap-2">
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 text-zinc-400">
                    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" aria-hidden="true" className="-scale-x-100">
                      <path d="M4.96488 5.09625L8.5107 17.5066L11.5514 11.4253L17.188 9.17062L4.96488 5.09625ZM2.89945 2.29958L21.7052 8.56818C21.9672 8.6555 22.1088 8.93866 22.0215 9.20063C21.975 9.34016 21.8694 9.45214 21.7328 9.50676L13.0002 12.9998L8.57501 21.8501C8.45151 22.0971 8.15118 22.1972 7.90419 22.0737C7.77883 22.011 7.68553 21.8986 7.64703 21.7639L2.26058 2.91129C2.18472 2.64577 2.33846 2.36903 2.60398 2.29316C2.70087 2.26548 2.80386 2.26772 2.89945 2.29958Z" />
                    </svg>
                  </div>
                  <input
                    className="flex w-full min-w-0 border px-3 py-1 text-sm shadow-xs transition-[color,box-shadow] outline-none h-10 flex-1 rounded-full border-zinc-600/65 bg-zinc-700/30 ps-9 text-zinc-100 placeholder:text-zinc-500 md:min-w-64 focus:border-zinc-400 focus:ring-[3px] focus:ring-zinc-400/20"
                    placeholder="Enter your email..."
                    type="email"
                    required
                  />
                </div>
                <button
                  className="inline-flex items-center justify-center gap-2 text-sm font-medium whitespace-nowrap transition-[color,box-shadow] outline-none focus-visible:ring-[3px] focus-visible:ring-zinc-400/50 disabled:pointer-events-none disabled:opacity-50 bg-white text-zinc-900 shadow-sm hover:bg-zinc-100 px-4 py-2 h-10 rounded-full"
                  type="submit"
                >
                  Subscribe
                </button>
              </div>
            </div>
          </form>
        </div>
      </div> */}
    </div>
  );
}
