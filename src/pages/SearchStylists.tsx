import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, SlidersHorizontal } from "lucide-react";
import { StylistCard } from "@/components/StylistCard";
import { FilterPanel } from "@/components/FilterPanel";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Link } from "react-router-dom";
import logo from "@/assets/hairconnect-logo.png";

export type HairTexture = "2a" | "2b" | "2c" | "3a" | "3b" | "3c" | "4a" | "4b" | "4c" | "mixed";

interface Filters {
  hairTextures: HairTexture[];
  maxPrice?: number;
  travelRadius?: number;
  inHomeService?: boolean;
  verified?: boolean;
  minRating?: number;
}

const SearchStylists = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState<Filters>({
    hairTextures: [],
  });

  const { data: stylists, isLoading } = useQuery({
    queryKey: ["stylists", filters],
    queryFn: async () => {
      // Get public stylist profiles using secure function
      const { data: publicProfiles, error: profilesError } = await supabase
        .rpc('get_all_stylists_public_profiles');
      
      if (profilesError) throw profilesError;

      // Build query for stylist_profiles
      let query = supabase
        .from("stylist_profiles")
        .select(`*`)
        .order("rating", { ascending: false });

      if (filters.verified) {
        query = query.eq("verified", true);
      }

      if (filters.minRating) {
        query = query.gte("rating", filters.minRating);
      }

      if (filters.maxPrice) {
        query = query.lte("base_price", filters.maxPrice);
      }

      if (filters.inHomeService !== undefined) {
        query = query.eq("in_home_service", filters.inHomeService);
      }

      const { data, error } = await query;

      if (error) throw error;

      // Merge stylist profiles with public profile data
      return data?.map(stylist => ({
        ...stylist,
        profiles: publicProfiles?.find(p => p.id === stylist.id) || null
      }));
    },
  });

  const filteredStylists = stylists?.filter((stylist) => {
    // Filter by hair texture if specified
    if (filters.hairTextures.length > 0) {
      const hasMatchingTexture = filters.hairTextures.some((texture) =>
        stylist.specializations?.includes(texture)
      );
      if (!hasMatchingTexture) return false;
    }

    // Filter by search query
    if (searchQuery) {
      const searchLower = searchQuery.toLowerCase();
      return stylist.profiles?.full_name?.toLowerCase().includes(searchLower) ||
             stylist.bio?.toLowerCase().includes(searchLower);
    }

    return true;
  });

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <header className="border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <img src={logo} alt="HairConnect" className="h-12 w-12" />
              <span className="text-2xl font-bold bg-gradient-warm bg-clip-text text-transparent">
                HairConnect
              </span>
            </Link>
          </div>
          
          <div className="flex gap-2">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search stylists by name or specialty..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                  <SlidersHorizontal className="w-4 h-4" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <FilterPanel filters={filters} onFiltersChange={setFilters} />
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {isLoading ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">Loading stylists...</p>
          </div>
        ) : filteredStylists && filteredStylists.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStylists.map((stylist) => (
              <StylistCard key={stylist.id} stylist={stylist} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No stylists found matching your criteria.</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default SearchStylists;
