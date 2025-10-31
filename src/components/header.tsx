"use client";

import { Plus, Github, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { AddResourceModal } from "@/components/add-resource-modal";

export function Header() {
  return (
    <div className="mx-auto flex h-[72px] w-full max-w-6xl items-center justify-between gap-2 px-4 sm:gap-3 sm:px-6">
      <div className="-mt-0.5 flex shrink-0 items-start gap-1.5 font-heading text-xl sm:text-2xl md:text-[1.625em]">
        <Link href="/" aria-label="Home">
          DevLibrary
        </Link>
      </div>
      
      <div className="flex items-center">
        <div className="hidden h-5 w-px bg-input sm:block sm:mx-3 md:mx-6" aria-hidden="true"></div>
        <div className="flex items-center gap-0.5 sm:gap-1">
          <Link
            className="inline-flex size-8 sm:size-9 items-center justify-center rounded text-muted-foreground outline-none hover:text-foreground/80 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
            href="https://github.com/drealdumore"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="sr-only">GitHub</span>
            <Github className="h-4 w-4 sm:h-5 sm:w-5" />
          </Link>
          <Link
            className="inline-flex size-8 sm:size-9 items-center justify-center rounded text-muted-foreground outline-none hover:text-foreground/80 focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
            href="https://x.com/drealdumore"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className="sr-only">Twitter</span>
            <Twitter className="h-4 w-4 sm:h-5 sm:w-5" />
          </Link>
          <AddResourceModal>
            <Button variant="outline" size="sm" className="gap-1 ml-1 sm:gap-2 sm:ml-2">
              <Plus className="h-4 w-4" />
              <span className="hidden sm:inline">Add Resource</span>
              <span className="sm:hidden">Add</span>
            </Button>
          </AddResourceModal>
        </div>
      </div>
    </div>
  );
}
