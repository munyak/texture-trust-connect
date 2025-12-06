import { useParams, Link } from "react-router-dom";
import logo from "@/assets/hairconnect-logo.png";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Star, MapPin, Check, Clock, DollarSign, Home, ArrowLeft } from "lucide-react";
import { PortfolioGallery } from "@/components/stylist/PortfolioGallery";
import { ServicesList } from "@/components/stylist/ServicesList";
import { ReviewsList } from "@/components/stylist/ReviewsList";
import { BookingDialog } from "@/components/booking/BookingDialog";
import { SaveStylistButton } from "@/components/stylist/SaveStylistButton";

const StylistProfile = () => {
  const { id } = useParams<{ id: string }>();

  const { data: stylist, isLoading, error } = useQuery({
    queryKey: ["stylist", id],
    queryFn: async () => {
      // Get stylist profile and services
      const { data: stylistData, error: stylistError } = await supabase
        .from("stylist_profiles")
        .select(`*, services:services(*)`)
        .eq("id", id)
        .single();

      if (stylistError) throw stylistError;

      // Get public profile data using secure function
      const { data: publicProfile, error: profileError } = await supabase
        .rpc('get_stylist_public_profile', { stylist_id: id });

      if (profileError) throw profileError;

      return {
        ...stylistData,
        profiles: publicProfile?.[0] || null
      };
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-subtle flex items-center justify-center">
        <p className="text-muted-foreground">Loading profile...</p>
      </div>
    );
  }

  if (error || !stylist) {
    return (
      <div className="min-h-screen bg-gradient-subtle flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="pt-6 text-center">
            <p className="text-muted-foreground mb-4">Stylist not found</p>
            <Link to="/search">
              <Button>Back to Search</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    );
  }

  const initials = stylist.profiles?.full_name
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase() || "?";

  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Header */}
      <header className="border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link to="/search" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Search</span>
          </Link>
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <img src={logo} alt="HairConnect" className="h-10 w-10" />
            <span className="text-xl font-bold bg-gradient-warm bg-clip-text text-transparent">
              HairConnect
            </span>
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Profile Header */}
        <Card className="mb-8 shadow-medium">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="flex-shrink-0">
                <Avatar className="w-32 h-32 ring-4 ring-primary/20">
                  <AvatarImage src={stylist.profiles?.profile_image_url || ""} />
                  <AvatarFallback className="bg-primary/10 text-primary text-3xl">
                    {initials}
                  </AvatarFallback>
                </Avatar>
              </div>

              <div className="flex-1">
                <div className="mb-4">
                  <div className="flex items-center gap-3 mb-2">
                    <h1 className="text-3xl font-bold text-foreground">
                      {stylist.profiles?.full_name}
                    </h1>
                    {stylist.verified && (
                      <div className="bg-success/10 rounded-full p-1.5">
                        <Check className="w-5 h-5 text-success" />
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-lg mb-3">
                    <Star className="w-5 h-5 fill-primary text-primary" />
                    <span className="font-semibold text-foreground">
                      {stylist.rating?.toFixed(1) || "New"}
                    </span>
                    <span className="text-muted-foreground">
                      ({stylist.review_count || 0} reviews)
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {stylist.specializations?.map((spec) => (
                    <Badge key={spec} variant="secondary">
                      {spec}
                    </Badge>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>{stylist.years_experience} years experience</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <DollarSign className="w-4 h-4" />
                    <span>Starting at ${stylist.base_price}</span>
                  </div>
                  {stylist.in_home_service && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Home className="w-4 h-4" />
                      <span>In-home service available</span>
                    </div>
                  )}
                  {stylist.shop_address && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="w-4 h-4" />
                      <span className="line-clamp-1">{stylist.shop_address}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* About */}
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle>About</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground whitespace-pre-line leading-relaxed">
                  {stylist.bio}
                </p>
              </CardContent>
            </Card>

            {/* Portfolio Gallery */}
            {stylist.portfolio_images && stylist.portfolio_images.length > 0 && (
              <Card className="shadow-soft">
                <CardHeader>
                  <CardTitle>Portfolio</CardTitle>
                </CardHeader>
                <CardContent>
                  <PortfolioGallery images={stylist.portfolio_images} />
                </CardContent>
              </Card>
            )}

            {/* Services */}
            {stylist.services && stylist.services.length > 0 && (
              <Card className="shadow-soft">
                <CardHeader>
                  <CardTitle>Services & Pricing</CardTitle>
                </CardHeader>
                <CardContent>
                  <ServicesList services={stylist.services} />
                </CardContent>
              </Card>
            )}

            {/* Reviews */}
            <Card className="shadow-soft">
              <CardHeader>
                <CardTitle>Reviews</CardTitle>
              </CardHeader>
              <CardContent>
                <ReviewsList stylistId={id!} reviewCount={stylist.review_count || 0} />
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card className="shadow-soft sticky top-24">
              <CardHeader>
                <CardTitle className="text-lg">Ready to Book?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex gap-2">
                  <div className="flex-1">
                    <BookingDialog 
                      stylistId={id!} 
                      stylistName={stylist.profiles?.full_name || "Stylist"} 
                    />
                  </div>
                  <SaveStylistButton stylistId={id!} />
                </div>
                
                <Separator />

                <div className="space-y-3 text-sm">
                  <div>
                    <p className="font-semibold text-foreground mb-1">Base Price</p>
                    <p className="text-2xl font-bold text-primary">
                      ${stylist.base_price}
                    </p>
                  </div>

                  {stylist.in_home_service && (
                    <>
                      <Separator />
                      <div>
                        <p className="font-semibold text-foreground mb-1">Travel Service</p>
                        <p className="text-muted-foreground">
                          Up to {stylist.travel_radius_miles} miles
                        </p>
                        <p className="text-muted-foreground">
                          +${stylist.travel_fee} travel fee
                        </p>
                      </div>
                    </>
                  )}

                  {stylist.shop_address && (
                    <>
                      <Separator />
                      <div>
                        <p className="font-semibold text-foreground mb-1 flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          Location
                        </p>
                        <p className="text-muted-foreground">
                          {stylist.shop_address}
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Safety Badge */}
            {stylist.verified && (
              <Card className="bg-success/5 border-success/20 shadow-soft">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3">
                    <div className="bg-success/10 rounded-full p-2">
                      <Check className="w-5 h-5 text-success" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground mb-1">Verified Stylist</p>
                      <p className="text-sm text-muted-foreground">
                        Identity verified and approved by HairConnect
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default StylistProfile;
