"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { createClient } from "@/lib/supabase/client";
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";
import type { Category } from "@/lib/types/database";
import {
  SimpleKitModal,
  SimpleKitModalTrigger,
  SimpleKitModalContent,
  SimpleKitModalHeader,
  SimpleKitModalTitle,
  SimpleKitModalBody,
  SimpleKitModalFooter,
  SimpleKitModalClose,
} from "@/components/ui/simple-kit-modal";

const categories: Category[] = [
  "Frontend",
  "Backend",
  "Fullstack",
  "DevOps",
  "Design",
  "Tools",
  "Learning",
];

const subcategories: Record<Category, string[]> = {
  Frontend: ["Motion", "State Management", "Styling", "UI Libraries", "Forms"],
  Backend: ["APIs", "Databases", "Authentication", "Serverless", "ORMs"],
  Fullstack: ["Frameworks", "Boilerplates", "CMS", "Hosting"],
  DevOps: ["CI/CD", "Containers", "Monitoring", "Cloud", "Version Control"],
  Design: ["Prototyping", "Icons", "Colors", "Fonts", "Illustrations"],
  Tools: ["Editors", "Extensions", "CLI", "Package Managers", "Testing"],
  Learning: ["Documentation", "Tutorials", "Courses", "Books", "Blogs"],
};

const resourceSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  category: z.string().min(1, "Category is required"),
  subcategory: z.string().optional(),
  description: z.string().min(10, "Description must be at least 10 characters"),
  url: z.string().url("Must be a valid URL"),
});

type ResourceForm = z.infer<typeof resourceSchema>;

interface AddResourceModalProps {
  children: React.ReactNode;
}

export function AddResourceModal({ children }: AddResourceModalProps) {
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    reset,
  } = useForm<ResourceForm>({
    resolver: zodResolver(resourceSchema),
  });

  const selectedCategory = watch("category") as Category | undefined;

  const onSubmit = async (data: ResourceForm) => {
    setSubmitting(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.from("resources").insert({
        name: data.name,
        category: data.category as Category,
        subcategory: data.subcategory || null,
        description: data.description,
        url: data.url,
        tags,
        status: "pending",
      });

      if (error) throw error;

      setSuccess(true);
      reset();
      setTags([]);

      setTimeout(() => {
        setOpen(false);
        setSuccess(false);
      }, 2000);
    } catch (error) {
      console.error("Error submitting resource:", error);
      alert("Failed to submit resource. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const addTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
      setTagInput("");
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter((tag) => tag !== tagToRemove));
  };

  return (
    <SimpleKitModal open={open} onOpenChange={setOpen}>
      <SimpleKitModalTrigger asChild>{children}</SimpleKitModalTrigger>
      <SimpleKitModalContent>
        <SimpleKitModalHeader>
          <SimpleKitModalTitle>Submit a Developer Resource</SimpleKitModalTitle>
          <p className="text-sm text-muted-foreground text-center mt-2">
            Share a developer tool or resource you find useful. If approved, it will appear in the main collection. Please limit submissions to 5 per day.
          </p>
        </SimpleKitModalHeader>
        <SimpleKitModalBody>
          {success ? (
            <div className="py-12 text-center space-y-4">
              <div className="mx-auto h-12 w-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <svg
                  className="h-6 w-6 text-green-600 dark:text-green-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  aria-label="Success checkmark"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h3 className="font-display text-xl font-semibold">
                Resource Submitted!
              </h3>
              <p className="text-muted-foreground">
                Your resource has been submitted for review.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Resource Name *</Label>
                <Input
                  id="name"
                  placeholder="e.g., Framer Motion"
                  {...register("name")}
                />
                {errors.name && (
                  <p className="text-sm text-destructive">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Category *</Label>
                <Select onValueChange={(value) => setValue("category", value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((cat) => (
                      <SelectItem key={cat} value={cat}>
                        {cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.category && (
                  <p className="text-sm text-destructive">
                    {errors.category.message}
                  </p>
                )}
              </div>

              {selectedCategory && (
                <div className="space-y-2">
                  <Label htmlFor="subcategory">Subcategory</Label>
                  <Select
                    onValueChange={(value) => setValue("subcategory", value)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select a subcategory (optional)" />
                    </SelectTrigger>
                    <SelectContent>
                      {subcategories[selectedCategory].map((subcat) => (
                        <SelectItem key={subcat} value={subcat}>
                          {subcat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="description">Description *</Label>
                <Textarea
                  id="description"
                  placeholder="Describe what this resource does and why it's useful..."
                  rows={4}
                  {...register("description")}
                />
                {errors.description && (
                  <p className="text-sm text-destructive">
                    {errors.description.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="url">URL *</Label>
                <Input
                  id="url"
                  type="url"
                  placeholder="https://example.com"
                  {...register("url")}
                />
                {errors.url && (
                  <p className="text-sm text-destructive">
                    {errors.url.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="tags">Tags</Label>
                <div className="flex gap-2">
                  <Input
                    id="tags"
                    placeholder="Add a tag and press Enter"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addTag();
                      }
                    }}
                  />
                  <Button type="button" onClick={addTag} variant="outline">
                    Add
                  </Button>
                </div>
                {tags.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="gap-1">
                        {tag}
                        <button
                          type="button"
                          onClick={() => removeTag(tag)}
                          className="ml-1 hover:text-destructive"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                )}
              </div>
            </form>
          )}
        </SimpleKitModalBody>
        {!success && (
          <SimpleKitModalFooter>
            <Button
              onClick={handleSubmit(onSubmit)}
              className="w-full"
              disabled={submitting}
            >
              {submitting ? "Submitting..." : "Submit Resource"}
            </Button>
          </SimpleKitModalFooter>
        )}
      </SimpleKitModalContent>
    </SimpleKitModal>
  );
}