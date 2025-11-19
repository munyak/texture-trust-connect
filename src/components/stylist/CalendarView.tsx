import { useState } from "react";
import { format, startOfWeek, addDays, isSameDay, addWeeks, subWeeks } from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface Booking {
  id: string;
  appointment_date: string;
  status: string;
  notes: string | null;
  parent: {
    full_name: string;
    email: string;
    phone?: string;
  };
  child: {
    name: string;
    age: number;
    hair_texture: string;
  };
  service: {
    name: string;
    description?: string;
    price: number;
    duration_minutes?: number;
  };
}

interface CalendarViewProps {
  bookings: Booking[];
  onReschedule: (bookingId: string, newDate: Date) => Promise<void>;
  onBookingClick: (booking: Booking) => void;
}

const HOURS = Array.from({ length: 12 }, (_, i) => i + 8); // 8 AM to 7 PM

export function CalendarView({ bookings, onReschedule, onBookingClick }: CalendarViewProps) {
  const [currentWeek, setCurrentWeek] = useState(new Date());
  const [draggedBooking, setDraggedBooking] = useState<Booking | null>(null);

  const weekStart = startOfWeek(currentWeek, { weekStartsOn: 0 });
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  const getBookingsForDateTime = (date: Date, hour: number) => {
    return bookings.filter((booking) => {
      const bookingDate = new Date(booking.appointment_date);
      return (
        isSameDay(bookingDate, date) &&
        bookingDate.getHours() === hour
      );
    });
  };

  const handleDragStart = (e: React.DragEvent, booking: Booking) => {
    setDraggedBooking(booking);
    e.dataTransfer.effectAllowed = "move";
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDrop = async (e: React.DragEvent, date: Date, hour: number) => {
    e.preventDefault();
    
    if (!draggedBooking) return;

    const newDate = new Date(date);
    newDate.setHours(hour, 0, 0, 0);

    await onReschedule(draggedBooking.id, newDate);
    setDraggedBooking(null);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-primary/10 border-primary text-primary";
      case "pending":
        return "bg-warning/10 border-warning text-warning";
      case "cancelled":
        return "bg-destructive/10 border-destructive text-destructive";
      default:
        return "bg-muted border-border text-muted-foreground";
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">
          Week of {format(weekStart, "MMM d, yyyy")}
        </h2>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => setCurrentWeek(subWeeks(currentWeek, 1))}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            onClick={() => setCurrentWeek(new Date())}
          >
            Today
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => setCurrentWeek(addWeeks(currentWeek, 1))}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <div className="min-w-[900px]">
            {/* Header */}
            <div className="grid grid-cols-8 border-b bg-muted/50">
              <div className="p-4 text-sm font-medium text-muted-foreground">
                Time
              </div>
              {weekDays.map((day) => (
                <div
                  key={day.toISOString()}
                  className={cn(
                    "p-4 text-center",
                    isSameDay(day, new Date()) && "bg-primary/5"
                  )}
                >
                  <div className="text-sm font-medium">
                    {format(day, "EEE")}
                  </div>
                  <div
                    className={cn(
                      "text-2xl font-semibold",
                      isSameDay(day, new Date()) && "text-primary"
                    )}
                  >
                    {format(day, "d")}
                  </div>
                </div>
              ))}
            </div>

            {/* Time slots */}
            <div className="divide-y">
              {HOURS.map((hour) => (
                <div key={hour} className="grid grid-cols-8">
                  <div className="p-4 text-sm text-muted-foreground border-r">
                    {format(new Date().setHours(hour, 0, 0, 0), "h:mm a")}
                  </div>
                  {weekDays.map((day) => {
                    const dayBookings = getBookingsForDateTime(day, hour);
                    return (
                      <div
                        key={`${day.toISOString()}-${hour}`}
                        className={cn(
                          "p-2 border-r min-h-[80px] relative",
                          isSameDay(day, new Date()) && "bg-primary/5"
                        )}
                        onDragOver={handleDragOver}
                        onDrop={(e) => handleDrop(e, day, hour)}
                      >
                        {dayBookings.map((booking) => (
                          <div
                            key={booking.id}
                            draggable
                            onDragStart={(e) => handleDragStart(e, booking)}
                            onClick={() => onBookingClick(booking)}
                            className={cn(
                              "p-2 rounded-md border cursor-move mb-1 text-xs",
                              getStatusColor(booking.status),
                              "hover:opacity-80 transition-opacity"
                            )}
                          >
                            <div className="font-semibold truncate">
                              {booking.service.name}
                            </div>
                            <div className="truncate text-[10px] opacity-80">
                              {booking.child.name}
                            </div>
                            <Badge
                              variant="outline"
                              className="mt-1 text-[9px] h-4 px-1"
                            >
                              {booking.status}
                            </Badge>
                          </div>
                        ))}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </Card>

      <div className="text-sm text-muted-foreground">
        💡 Drag and drop appointments to reschedule them
      </div>
    </div>
  );
}
