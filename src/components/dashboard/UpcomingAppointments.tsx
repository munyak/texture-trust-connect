import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, User } from "lucide-react";
import { format } from "date-fns";

export const UpcomingAppointments = () => {
  const { data: appointments, isLoading } = useQuery({
    queryKey: ["upcoming-appointments"],
    queryFn: async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      const { data, error } = await supabase
        .from("bookings")
        .select(`
          *,
          children (name),
          services (name, duration_minutes),
          stylist:stylist_id (
            profiles!inner (full_name)
          )
        `)
        .eq("parent_id", user.id)
        .gte("appointment_date", new Date().toISOString())
        .in("status", ["pending", "confirmed"])
        .order("appointment_date", { ascending: true });

      if (error) throw error;
      return data;
    },
  });

  if (isLoading) {
    return <div>Loading appointments...</div>;
  }

  if (!appointments || appointments.length === 0) {
    return (
      <Card>
        <CardContent className="py-8 text-center text-muted-foreground">
          No upcoming appointments. Book a stylist to get started!
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {appointments.map((appointment: any) => (
        <Card key={appointment.id}>
          <CardHeader>
            <div className="flex justify-between items-start">
              <CardTitle className="text-lg">{appointment.services.name}</CardTitle>
              <Badge variant={appointment.status === "confirmed" ? "default" : "secondary"}>
                {appointment.status}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-2 text-sm">
              <User className="h-4 w-4 text-muted-foreground" />
              <span>Stylist: {appointment.stylist?.profiles?.full_name || "Unknown"}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <User className="h-4 w-4 text-muted-foreground" />
              <span>Child: {appointment.children.name}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span>{format(new Date(appointment.appointment_date), "PPPP")}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span>{format(new Date(appointment.appointment_date), "p")} ({appointment.services.duration_minutes} min)</span>
            </div>
            {appointment.notes && (
              <p className="text-sm text-muted-foreground">{appointment.notes}</p>
            )}
            <div className="flex gap-2 pt-2">
              <Button variant="outline" size="sm">Reschedule</Button>
              <Button variant="destructive" size="sm">Cancel</Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
