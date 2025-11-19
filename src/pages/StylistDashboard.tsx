import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { format } from "date-fns";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { BookingDetailsDialog } from "@/components/stylist/BookingDetailsDialog";
import { CalendarView } from "@/components/stylist/CalendarView";
import { 
  Calendar, 
  DollarSign, 
  Star, 
  Users, 
  LogOut,
  Settings,
  Image as ImageIcon,
  Eye,
  CalendarDays
} from "lucide-react";
import logoImage from "@/assets/hairconnect-logo.png";

interface StylistProfile {
  bio: string;
  years_experience: number;
  rating: number;
  review_count: number;
  portfolio_images: string[];
  specializations: string[];
}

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

const StylistDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [profile, setProfile] = useState<StylistProfile | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        navigate("/login");
        return;
      }

      // Fetch stylist profile
      const { data: profileData, error: profileError } = await supabase
        .from("stylist_profiles")
        .select("*")
        .eq("id", user.id)
        .single();

      if (profileError) {
        console.error("Error fetching profile:", profileError);
        toast({
          title: "Error",
          description: "Failed to load your profile",
          variant: "destructive",
        });
      } else {
        setProfile(profileData);
      }

      // Fetch bookings with detailed information
      const fetchBookings = async () => {
        const { data: bookingsData, error: bookingsError } = await supabase
          .from("bookings")
          .select(`
            id,
            appointment_date,
            status,
            notes,
            parent:parent_id (full_name, email, phone),
            child:child_id (name, age, hair_texture),
            service:service_id (name, description, price, duration_minutes)
          `)
          .eq("stylist_id", user.id)
          .order("appointment_date", { ascending: true });

        if (bookingsError) {
          console.error("Error fetching bookings:", bookingsError);
        } else {
          setBookings(bookingsData as any);
        }
      };

      await fetchBookings();
      setIsLoading(false);

      // Set up real-time subscription for bookings
      const channel = supabase
        .channel('stylist-bookings')
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'bookings',
            filter: `stylist_id=eq.${user.id}`,
          },
          () => {
            // Refetch bookings when any change occurs
            fetchBookings();
          }
        )
        .subscribe();

      return () => {
        supabase.removeChannel(channel);
      };
    };

    checkAuth();
  }, [navigate, toast]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  const handleViewDetails = (booking: Booking) => {
    setSelectedBooking(booking);
    setIsDialogOpen(true);
  };

  const handleAcceptBooking = async (bookingId: string) => {
    setIsUpdating(true);
    try {
      const { error } = await supabase
        .from("bookings")
        .update({ status: "confirmed" })
        .eq("id", bookingId);

      if (error) throw error;

      // Update local state
      setBookings((prev) =>
        prev.map((b) => (b.id === bookingId ? { ...b, status: "confirmed" } : b))
      );

      toast({
        title: "Appointment Accepted",
        description: "The parent has been notified of your confirmation.",
      });

      setIsDialogOpen(false);
    } catch (error: any) {
      console.error("Error accepting booking:", error);
      toast({
        title: "Error",
        description: "Failed to accept appointment. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDeclineBooking = async (bookingId: string) => {
    setIsUpdating(true);
    try {
      const { error } = await supabase
        .from("bookings")
        .update({ status: "cancelled" })
        .eq("id", bookingId);

      if (error) throw error;

      // Update local state
      setBookings((prev) =>
        prev.map((b) => (b.id === bookingId ? { ...b, status: "cancelled" } : b))
      );

      toast({
        title: "Appointment Declined",
        description: "The booking request has been declined.",
      });

      setIsDialogOpen(false);
    } catch (error: any) {
      console.error("Error declining booking:", error);
      toast({
        title: "Error",
        description: "Failed to decline appointment. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsUpdating(false);
    }
  };

  const handleCancelBooking = async (bookingId: string) => {
    setIsUpdating(true);
    try {
      const { error } = await supabase
        .from("bookings")
        .update({ status: "cancelled" })
        .eq("id", bookingId);

      if (error) throw error;

      // Update local state
      setBookings((prev) =>
        prev.map((b) => (b.id === bookingId ? { ...b, status: "cancelled" } : b))
      );

      toast({
        title: "Appointment Cancelled",
        description: "The appointment has been cancelled.",
      });

      setIsDialogOpen(false);
    } catch (error: any) {
      console.error("Error cancelling booking:", error);
      toast({
        title: "Error",
        description: "Failed to cancel appointment. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsUpdating(false);
    }
  };

  const handleReschedule = async (bookingId: string, newDate: Date) => {
    setIsUpdating(true);
    try {
      const { error } = await supabase
        .from("bookings")
        .update({ appointment_date: newDate.toISOString() })
        .eq("id", bookingId);

      if (error) throw error;

      // Update local state
      setBookings((prev) =>
        prev.map((b) =>
          b.id === bookingId ? { ...b, appointment_date: newDate.toISOString() } : b
        )
      );

      toast({
        title: "Appointment Rescheduled",
        description: `Appointment moved to ${format(newDate, "PPp")}`,
      });
    } catch (error: any) {
      console.error("Error rescheduling booking:", error);
      toast({
        title: "Error",
        description: "Failed to reschedule appointment. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsUpdating(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Loading...</p>
      </div>
    );
  }

  const upcomingBookings = bookings.filter(b => b.status === "confirmed");
  const pendingBookings = bookings.filter(b => b.status === "pending");

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-card/50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/">
            <img src={logoImage} alt="HairConnect" className="h-12" />
          </Link>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon">
              <Settings className="h-5 w-5" />
            </Button>
            <Button variant="ghost" onClick={handleSignOut}>
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Overview */}
        <div className="grid gap-4 md:grid-cols-4 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{bookings.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{pendingBookings.length}</div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Rating</CardTitle>
              <Star className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {profile?.rating?.toFixed(1) || "0.0"}
              </div>
              <p className="text-xs text-muted-foreground">
                {profile?.review_count || 0} reviews
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Experience</CardTitle>
              <ImageIcon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{profile?.years_experience || 0}</div>
              <p className="text-xs text-muted-foreground">years</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="bookings" className="space-y-4">
          <TabsList>
            <TabsTrigger value="bookings">Bookings</TabsTrigger>
            <TabsTrigger value="calendar">
              <CalendarDays className="h-4 w-4 mr-2" />
              Calendar
            </TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
          </TabsList>

          <TabsContent value="bookings" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Appointments</CardTitle>
                <CardDescription>
                  Manage your upcoming bookings and appointments
                </CardDescription>
              </CardHeader>
              <CardContent>
                {upcomingBookings.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">
                    No upcoming appointments
                  </p>
                ) : (
                  <div className="space-y-4">
                    {upcomingBookings.map((booking) => (
                      <div key={booking.id} className="border rounded-lg p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <p className="font-semibold">{booking.service.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {booking.parent.full_name} • {booking.child.name}
                            </p>
                          </div>
                          <Badge>{booking.status}</Badge>
                        </div>
                        <Separator className="my-2" />
                        <div className="flex items-center justify-between">
                          <div className="text-sm">
                            <p className="text-muted-foreground">
                              {new Date(booking.appointment_date).toLocaleString()}
                            </p>
                            <p className="font-semibold mt-1">
                              ${booking.service.price}
                            </p>
                          </div>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleViewDetails(booking)}
                          >
                            <Eye className="w-4 h-4 mr-1" />
                            View
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {pendingBookings.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Pending Requests</CardTitle>
                  <CardDescription>
                    Review and respond to booking requests
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {pendingBookings.map((booking) => (
                      <div key={booking.id} className="border rounded-lg p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <p className="font-semibold">{booking.service.name}</p>
                            <p className="text-sm text-muted-foreground">
                              {booking.parent.full_name} • {booking.child.name}
                            </p>
                          </div>
                          <Badge variant="outline">{booking.status}</Badge>
                        </div>
                        <Separator className="my-2" />
                        <p className="text-sm text-muted-foreground mb-3">
                          {new Date(booking.appointment_date).toLocaleString()}
                        </p>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            onClick={() => handleAcceptBooking(booking.id)}
                            disabled={isUpdating}
                          >
                            Accept
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleDeclineBooking(booking.id)}
                            disabled={isUpdating}
                          >
                            Decline
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => handleViewDetails(booking)}
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="calendar" className="space-y-4">
            <CalendarView
              bookings={bookings}
              onReschedule={handleReschedule}
              onBookingClick={handleViewDetails}
            />
          </TabsContent>

          <TabsContent value="profile" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Your Profile</CardTitle>
                <CardDescription>
                  View and manage your stylist profile
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Bio</h3>
                  <p className="text-muted-foreground">{profile?.bio}</p>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Specializations</h3>
                  <div className="flex flex-wrap gap-2">
                    {profile?.specializations?.map((spec) => (
                      <Badge key={spec} variant="secondary">
                        {spec}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Portfolio</h3>
                  <div className="grid grid-cols-3 gap-2">
                    {profile?.portfolio_images?.slice(0, 6).map((img, idx) => (
                      <img
                        key={idx}
                        src={img}
                        alt={`Portfolio ${idx + 1}`}
                        className="w-full h-32 object-cover rounded-lg"
                      />
                    ))}
                  </div>
                </div>

                <Button variant="outline" className="w-full">
                  Edit Profile
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {/* Booking Details Dialog */}
      <BookingDetailsDialog
        booking={selectedBooking}
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onAccept={handleAcceptBooking}
        onDecline={handleDeclineBooking}
        onCancel={handleCancelBooking}
        isLoading={isUpdating}
      />
    </div>
  );
};

export default StylistDashboard;
