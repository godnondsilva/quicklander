import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ArrowRight,
  User,
  Layers,
  Search,
  Filter,
  Loader2,
  X,
} from "lucide-react";
import { getAllTemplateMetas } from "@/api/templates";
import type { TemplateMeta } from "@/types/landing-page";
import { toast } from "sonner";

export function Templates() {
  const [templates, setTemplates] = useState<TemplateMeta[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selectedTag, setSelectedTag] = useState<string>("all");
  const [isSearching, setIsSearching] = useState(false);

  // Load template metadata on component mount
  useEffect(() => {
    const loadTemplates = async () => {
      setLoading(true);
      try {
        const templateMetas = await getAllTemplateMetas();
        setTemplates(templateMetas);
      } catch {
        toast.error("Failed to load templates", {
          description:
            "There was an error loading the template gallery. Please refresh the page and try again.",
        });
      } finally {
        setLoading(false);
      }
    };

    loadTemplates();
  }, []);

  // Debounce search term
  useEffect(() => {
    setIsSearching(true);
    const timer = setTimeout(() => {
      setDebouncedSearch(searchTerm);
      setIsSearching(false);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Get all unique tags from templates
  const allTags = useMemo(() => {
    const tagSet = new Set<string>();
    templates.forEach((template) => {
      // Add individual tags from the tags array
      template.tags?.forEach((tag) => tagSet.add(tag));
    });
    return Array.from(tagSet).sort();
  }, [templates]);

  // Filter templates based on search and tags
  const filteredTemplates = useMemo(() => {
    return templates.filter((template) => {
      // Search filter
      const matchesSearch =
        template.title.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        template.description
          .toLowerCase()
          .includes(debouncedSearch.toLowerCase()) ||
        template.author.toLowerCase().includes(debouncedSearch.toLowerCase());

      // Tag filter
      const matchesTags =
        selectedTag === "all" || template.tags?.includes(selectedTag);

      return matchesSearch && matchesTags;
    });
  }, [templates, debouncedSearch, selectedTag]);

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedTag("all");
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-foreground mb-4">
          Landing Page Templates
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Choose from professionally engineered prompt templates to get started
          instantly. Each template includes optimized sections and proven
          configurations.
        </p>
      </div>

      {/* Search and Filter Controls */}
      <div className="mb-8">
        <div className="flex items-center gap-4 mx-auto">
          {/* Search Bar - Full Width */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              type="text"
              placeholder="Search templates..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-10"
            />
            {isSearching && (
              <Loader2 className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4 animate-spin" />
            )}
            {searchTerm && !isSearching && (
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8"
                onClick={() => setSearchTerm("")}
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>

          {/* Tag Filter */}
          <Select value={selectedTag} onValueChange={setSelectedTag}>
            <SelectTrigger className="w-[200px] h-10 border-input bg-background">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4 text-muted-foreground" />
                <SelectValue placeholder="All Tags" />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Templates</SelectItem>
              {allTags.map((tag) => (
                <SelectItem key={tag} value={tag}>
                  {tag.charAt(0).toUpperCase() + tag.slice(1)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Loading State */}
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin" />
          <span className="ml-2 text-muted-foreground">
            Loading templates...
          </span>
        </div>
      ) : filteredTemplates.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTemplates.map((template) => (
            <Card
              key={template.id}
              className="group hover:shadow-lg transition-all duration-200 border-2 hover:border-primary/20 flex flex-col h-full"
            >
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Layers className="h-6 w-6 text-primary" />
                  </div>
                </div>

                <CardTitle className="text-xl font-semibold group-hover:text-primary transition-colors">
                  {template.title}
                </CardTitle>

                <CardDescription className="text-sm text-muted-foreground leading-relaxed flex-grow">
                  {template.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="pt-0 mt-auto">
                {/* Template Details */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <User className="h-4 w-4" />
                    <span>by {template.author}</span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {template.tags?.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag.charAt(0).toUpperCase() + tag.slice(1)}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <Button
                  asChild
                  className="w-full group-hover:bg-primary/90 transition-colors"
                >
                  <Link to={`/generate?template=${template.id}`}>
                    Use This Template
                    <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="text-center py-12">
          <div className="max-w-md mx-auto">
            <div className="h-24 w-24 rounded-full bg-muted/50 flex items-center justify-center mx-auto mb-6">
              <Search className="h-12 w-12 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-foreground">
              No templates found
            </h3>
            <p className="text-muted-foreground mb-6">
              {searchTerm || (selectedTag && selectedTag !== "all")
                ? "Try adjusting your search or filters to find more templates."
                : "There are currently no templates available."}
            </p>
            {(searchTerm || (selectedTag && selectedTag !== "all")) && (
              <Button variant="outline" onClick={clearFilters}>
                <X className="h-4 w-4 mr-2" />
                Clear All Filters
              </Button>
            )}
          </div>
        </div>
      )}

      {/* Empty State or Footer Message */}
      <div className="text-center mt-12 pt-8 border-t">
        <p className="text-sm text-muted-foreground">
          Have a template idea?{" "}
          <Link to="/generate" className="text-primary hover:underline">
            Create your own
          </Link>
        </p>
      </div>
    </div>
  );
}
