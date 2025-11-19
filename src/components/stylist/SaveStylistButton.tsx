import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface SaveStylistButtonProps {
  stylistId: string;
}

export const SaveStylistButton = ({ stylistId }: SaveStylistButtonProps) => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [isAuthenticated, setIsAuthenticated] = useState(true);

  const { data: isSaved, isLoading } = useQuery({
    queryKey: ["saved-stylist", stylistId],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        setIsAuthenticated(false);
        return false;
      }

      const { data, error } = await supabase
        .from("saved_stylists")
        .select("id")
        .eq("parent_id", user.id)
        .eq("stylist_id", stylistId)
        .maybeSingle();

      if (error && error.code !== "PGRST116") throw error;
      return !!data;
    },
  });

  const toggleSaveMutation = useMutation({
    mutationFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      if (isSaved) {
        const { error } = await supabase
          .from("saved_stylists")
          .delete()
          .eq("parent_id", user.id)
          .eq("stylist_id", stylistId);

        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("saved_stylists")
          .insert({
            parent_id: user.id,
            stylist_id: stylistId,
          });

        if (error) throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["saved-stylist", stylistId] });
      queryClient.invalidateQueries({ queryKey: ["saved-stylists"] });
      toast({
        title: isSaved ? "Stylist removed" : "Stylist saved!",
        description: isSaved 
          ? "Removed from your saved stylists" 
          : "Added to your saved stylists",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to update saved stylists",
        variant: "destructive",
      });
    },
  });

  if (!isAuthenticated) {
    return null;
  }

  if (isLoading) {
    return (
      <Button variant="outline" disabled>
        <Heart className="h-4 w-4" />
      </Button>
    );
  }

  return (
    <Button
      variant="outline"
      onClick={() => toggleSaveMutation.mutate()}
      disabled={toggleSaveMutation.isPending}
    >
      <Heart 
        className={`h-4 w-4 ${isSaved ? "fill-primary text-primary" : ""}`} 
      />
      {isSaved ? "Saved" : "Save"}
    </Button>
  );
};
