"use client";

import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { ExternalLink } from "lucide-react";
import { motion } from "framer-motion";
import type { Resource } from "@/lib/types/database";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import { Button } from "./ui/button";

interface ResourceCardProps {
  resource: Resource;
}

export function ResourceCard({ resource }: ResourceCardProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Card className="group cursor-pointer border-2 p-5 transition-all hover:border-primary/50 hover:shadow-md">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-display text-lg font-semibold leading-tight group-hover:text-primary">
                  {resource.name}
                </h3>
                <Badge variant="secondary" className="shrink-0 text-xs">
                  {resource.category}
                </Badge>
              </div>

              <p className="line-clamp-2 text-sm text-muted-foreground">
                {resource.description}
              </p>

              {resource.tags && resource.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {resource.tags.slice(0, 3).map((tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className="text-xs font-normal"
                    >
                      {tag}
                    </Badge>
                  ))}
                  {resource.tags.length > 3 && (
                    <Badge variant="outline" className="text-xs font-normal">
                      +{resource.tags.length - 3}
                    </Badge>
                  )}
                </div>
              )}

              {resource.subcategory && (
                <p className="text-xs text-muted-foreground">
                  {resource.subcategory}
                </p>
              )}
            </div>
          </Card>
        </motion.div>
      </DialogTrigger>

      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <div className="flex items-start justify-between gap-4">
            <DialogTitle className="font-display text-2xl">
              {resource.name}
            </DialogTitle>
            <Badge variant="secondary">{resource.category}</Badge>
          </div>
          {resource.subcategory && (
            <DialogDescription className="text-base">
              {resource.subcategory}
            </DialogDescription>
          )}
        </DialogHeader>

        <div className="space-y-4 pt-4">
          <div>
            <h4 className="mb-2 font-semibold">Description</h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {resource.description}
            </p>
          </div>

          {resource.tags && resource.tags.length > 0 && (
            <div>
              <h4 className="mb-2 font-semibold">Tags</h4>
              <div className="flex flex-wrap gap-2">
                {resource.tags.map((tag) => (
                  <Badge key={tag} variant="outline">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          <div className="pt-4">
            <Button asChild className="w-full gap-2">
              <a href={resource.url} target="_blank" rel="noopener noreferrer">
                <ExternalLink className="h-4 w-4" />
                Visit Resource
              </a>
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
