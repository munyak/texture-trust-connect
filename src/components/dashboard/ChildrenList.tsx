import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User } from "lucide-react";

export const ChildrenList = () => {
  const { data: children, isLoading } = useQuery({
    queryKey: ["children"],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      const { data, error } = await supabase
        .from("children")
        .select("*")
        .eq("parent_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data;
    },
  });

  if (isLoading) {
    return <div>Loading children...</div>;
  }

  if (!children || children.length === 0) {
    return (
      <Card>
        <CardContent className="py-8 text-center text-muted-foreground">
          No children profiles yet. Add your first child to get started!
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {children.map((child) => (
        <Card key={child.id}>
          <CardHeader>
            <div className="flex items-center gap-2">
              <User className="h-5 w-5" />
              <CardTitle className="text-lg">{child.name}</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            {child.age && <p className="text-sm">Age: {child.age}</p>}
            <div className="flex flex-wrap gap-1">
              <Badge variant="secondary">{child.hair_texture}</Badge>
            </div>
            {child.notes && (
              <p className="text-sm text-muted-foreground line-clamp-2">{child.notes}</p>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
