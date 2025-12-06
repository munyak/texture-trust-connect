import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, MapPin, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

export const SavedStylists = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: savedStylists, isLoading } = useQuery({
    queryKey: ["saved-stylists"],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      // Get saved stylists
      const { data: savedData, error: savedError } = await supabase
        .from("saved_stylists")
        .select(`*`)
        .eq("parent_id", user.id)
        .order("created_at", { ascending: false });

      if (savedError) throw savedError;
      if (!savedData || savedData.length === 0) return [];

      // Get stylist profiles for saved stylists
      const stylistIds = savedData.map(s => s.stylist_id);
      
      const { data: stylistProfiles, error: stylistError } = await supabase
        .from("stylist_profiles")
        .select(`*`)
        .in("id", stylistIds);

      if (stylistError) throw stylistError;

      // Get public profile data using secure function
      const { data: publicProfiles, error: profilesError } = await supabase
        .rpc('get_all_stylists_public_profiles');

      if (profilesError) throw profilesError;

      // Merge data
      return savedData.map(saved => ({
        ...saved,
        stylist: {
          profiles: publicProfiles?.find(p => p.id === saved.stylist_id) || null,
          stylist_profiles: stylistProfiles?.find(sp => sp.id === saved.stylist_id) || null
        }
      }));
    },
  });

  const removeStylistMutation = useMutation({
    mutationFn: async (savedStylistId: string) => {
      const { error } = await supabase
        .from("saved_stylists")
        .delete()
        .eq("id", savedStylistId);
      
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["saved-stylists"] });
      toast({ title: "Stylist removed from saved list" });
    },
    onError: () => {
      toast({ title: "Failed to remove stylist", variant: "destructive" });
    },
  });

  if (isLoading) {
    return <div>Loading saved stylists...</div>;
  }

  if (!savedStylists || savedStylists.length === 0) {
    return (
      <Card>
        <CardContent className="py-8 text-center text-muted-foreground">
          No saved stylists yet. Save stylists you like to easily find them later!
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {savedStylists.map((saved: any) => {
        const stylist = saved.stylist?.stylist_profiles;
        const profile = saved.stylist?.profiles;
        
        return (
          <Card key={saved.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex justify-between items-start">
                <CardTitle className="text-lg">{profile?.full_name}</CardTitle>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeStylistMutation.mutate(saved.id)}
                >
                  <Heart className="h-5 w-5 fill-primary text-primary" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-1 text-sm">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold">{stylist?.rating || "New"}</span>
                <span className="text-muted-foreground">
                  ({stylist?.review_count || 0} reviews)
                </span>
              </div>
              
              {stylist?.shop_address && (
                <div className="flex items-start gap-2 text-sm">
                  <MapPin className="h-4 w-4 mt-0.5 text-muted-foreground" />
                  <span className="text-muted-foreground line-clamp-1">
                    {stylist.shop_address}
                  </span>
                </div>
              )}

              {stylist?.specializations && stylist.specializations.length > 0 && (
                <div className="flex flex-wrap gap-1">
                  {stylist.specializations.slice(0, 3).map((spec: string, idx: number) => (
                    <Badge key={idx} variant="secondary" className="text-xs">
                      {spec}
                    </Badge>
                  ))}
                </div>
              )}

              <div className="flex gap-2 pt-2">
                <Button 
                  onClick={() => navigate(`/stylist/${saved.stylist_id}`)}
                  className="flex-1"
                >
                  View Profile
                </Button>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};
