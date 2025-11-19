import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, User } from "lucide-react";
import { format } from "date-fns";

export const BookingHistory = () => {
  const { data: history, isLoading } = useQuery({
    queryKey: ["booking-history"],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      const { data, error } = await supabase
        .from("bookings")
        .select(`
          *,
          children (name),
          services (name),
          stylist:stylist_id (
            profiles!inner (full_name)
          )
        `)
        .eq("parent_id", user.id)
        .or("status.eq.completed,status.eq.cancelled")
        .order("appointment_date", { ascending: false })
        .limit(20);

      if (error) throw error;
      return data;
    },
  });

  if (isLoading) {
    return <div>Loading history...</div>;
  }

  if (!history || history.length === 0) {
    return (
      <Card>
        <CardContent className="py-8 text-center text-muted-foreground">
          No booking history yet.
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {history.map((booking: any) => (
        <Card key={booking.id}>
          <CardHeader>
            <div className="flex justify-between items-start">
              <CardTitle className="text-lg">{booking.services.name}</CardTitle>
              <Badge variant={booking.status === "completed" ? "default" : "secondary"}>
                {booking.status}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <User className="h-4 w-4 text-muted-foreground" />
              <span>Stylist: {booking.stylist?.profiles?.full_name || "Unknown"}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <User className="h-4 w-4 text-muted-foreground" />
              <span>Child: {booking.children.name}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span>{format(new Date(booking.appointment_date), "PPP")}</span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
