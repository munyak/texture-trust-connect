import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Calendar, Clock, DollarSign, Mail, Phone, User } from "lucide-react";
import { format } from "date-fns";

interface BookingDetailsDialogProps {
  booking: {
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
  } | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAccept?: (bookingId: string) => void;
  onDecline?: (bookingId: string) => void;
  onCancel?: (bookingId: string) => void;
  isLoading?: boolean;
}

export const BookingDetailsDialog = ({
  booking,
  open,
  onOpenChange,
  onAccept,
  onDecline,
  onCancel,
  isLoading = false,
}: BookingDetailsDialogProps) => {
  if (!booking) return null;

  const appointmentDate = new Date(booking.appointment_date);
  const isPending = booking.status === "pending";
  const isConfirmed = booking.status === "confirmed";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle>Appointment Details</DialogTitle>
            <Badge variant={isPending ? "outline" : isConfirmed ? "default" : "secondary"}>
              {booking.status}
            </Badge>
          </div>
          <DialogDescription>
            {format(appointmentDate, "EEEE, MMMM d, yyyy 'at' h:mm a")}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Service Information */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Service</h3>
            <div className="bg-accent/50 rounded-lg p-4 space-y-2">
              <p className="font-semibold text-foreground">{booking.service.name}</p>
              {booking.service.description && (
                <p className="text-sm text-muted-foreground">
                  {booking.service.description}
                </p>
              )}
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <DollarSign className="w-4 h-4 text-primary" />
                  <span className="font-semibold">${booking.service.price}</span>
                </div>
                {booking.service.duration_minutes && (
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4 text-muted-foreground" />
                    <span>{booking.service.duration_minutes} minutes</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          <Separator />

          {/* Client Information */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Client Information</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm">
                  <span className="font-medium">Parent:</span> {booking.parent.full_name}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-muted-foreground" />
                <a
                  href={`mailto:${booking.parent.email}`}
                  className="text-sm text-primary hover:underline"
                >
                  {booking.parent.email}
                </a>
              </div>
              {booking.parent.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-muted-foreground" />
                  <a
                    href={`tel:${booking.parent.phone}`}
                    className="text-sm text-primary hover:underline"
                  >
                    {booking.parent.phone}
                  </a>
                </div>
              )}
            </div>
          </div>

          <Separator />

          {/* Child Information */}
          <div>
            <h3 className="font-semibold text-lg mb-3">Child Details</h3>
            <div className="bg-accent/50 rounded-lg p-4 space-y-2">
              <p className="font-medium">{booking.child.name}</p>
              <div className="flex gap-4 text-sm text-muted-foreground">
                <span>Age: {booking.child.age}</span>
                <span>Hair Texture: {booking.child.hair_texture.toUpperCase()}</span>
              </div>
            </div>
          </div>

          {/* Notes */}
          {booking.notes && (
            <>
              <Separator />
              <div>
                <h3 className="font-semibold text-lg mb-3">Special Notes</h3>
                <p className="text-sm text-muted-foreground bg-accent/50 rounded-lg p-4">
                  {booking.notes}
                </p>
              </div>
            </>
          )}

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            {isPending && (
              <>
                <Button
                  onClick={() => onAccept?.(booking.id)}
                  disabled={isLoading}
                  className="flex-1"
                >
                  Accept Appointment
                </Button>
                <Button
                  onClick={() => onDecline?.(booking.id)}
                  disabled={isLoading}
                  variant="destructive"
                  className="flex-1"
                >
                  Decline
                </Button>
              </>
            )}
            {isConfirmed && (
              <Button
                onClick={() => onCancel?.(booking.id)}
                disabled={isLoading}
                variant="outline"
                className="flex-1"
              >
                Cancel Appointment
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
