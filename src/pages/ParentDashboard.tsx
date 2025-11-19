import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import logo from "@/assets/hairconnect-logo.png";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, LogOut } from "lucide-react";
import { ChildrenList } from "@/components/dashboard/ChildrenList";
import { UpcomingAppointments } from "@/components/dashboard/UpcomingAppointments";
import { BookingHistory } from "@/components/dashboard/BookingHistory";
import { SavedStylists } from "@/components/dashboard/SavedStylists";
import { useToast } from "@/hooks/use-toast";

const ParentDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        navigate("/login");
      } else {
        setUser(session.user);
        setLoading(false);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (!session) {
        navigate("/login");
      } else {
        setUser(session.user);
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast({ title: "Logged out successfully" });
    navigate("/");
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <img src={logo} alt="HairConnect" className="h-12 w-12" />
            <span className="text-2xl font-bold bg-gradient-warm bg-clip-text text-transparent">
              HairConnect
            </span>
          </Link>
          <div className="flex gap-2">
            <Button variant="outline" onClick={() => navigate("/search")}>
              Find Stylists
            </Button>
            <Button variant="ghost" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="children" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="children">Children</TabsTrigger>
            <TabsTrigger value="appointments">Appointments</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
            <TabsTrigger value="saved">Saved Stylists</TabsTrigger>
          </TabsList>

          <TabsContent value="children" className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Manage Children</h2>
              <Button onClick={() => navigate("/onboarding/parent")}>
                <Plus className="h-4 w-4 mr-2" />
                Add Child
              </Button>
            </div>
            <ChildrenList />
          </TabsContent>

          <TabsContent value="appointments" className="space-y-4">
            <h2 className="text-xl font-semibold">Upcoming Appointments</h2>
            <UpcomingAppointments />
          </TabsContent>

          <TabsContent value="history" className="space-y-4">
            <h2 className="text-xl font-semibold">Booking History</h2>
            <BookingHistory />
          </TabsContent>

          <TabsContent value="saved" className="space-y-4">
            <h2 className="text-xl font-semibold">Saved Stylists</h2>
            <SavedStylists />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default ParentDashboard;
