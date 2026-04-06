import { Button } from "@/components/ui/button";
import { Heart, Shield, Users } from "lucide-react";
import { Link } from "react-router-dom";
// KANUN CURLS - Bold Crown Theme Images
import heroImage from "@/assets/hero-mom-stylist-daughter.png";
import motherDaughterImage from "@/assets/mom-learning-braiding.png";
import diverseChildrenImage from "@/assets/child-braids-portrait.png";
import stylistBraidingSalon from "@/assets/stylist-profile-hero.png";
import momBraidingHome from "@/assets/in-home-styling.png";
import professionalStylingCurls from "@/assets/stylist-profile-hero.png";
import momTeachingHairCare from "@/assets/mom-learning-braiding.png";
import whiteMomMixedDaughter from "@/assets/hero-mom-stylist-daughter.png";
import blackStylistMixedChild from "@/assets/child-braids-portrait.png";
import whiteMomWatchingStylist from "@/assets/in-home-styling.png";
import logo from "@/assets/hairconnect-logo.png";
import WelcomeChatbot from "@/components/WelcomeChatbot";
import { PopularCategories } from "@/components/PopularCategories";
import { WelcomeQuestionnaire } from "@/components/WelcomeQuestionnaire";
import { supabase } from "@/integrations/supabase/client";
import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

interface FeaturedStylist {
  id: string;
  full_name: string;
  profile_image_url: string | null;
  stylist_profile: {
    bio: string;
    shop_address: string;
    rating: number;
    review_count: number;
    specializations: string[];
    verified: boolean;
  } | null;
}

const Welcome = () => {
  const [featuredStylists, setFeaturedStylists] = useState<FeaturedStylist[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setIsLoggedIn(!!session);
    });
  }, []);

  useEffect(() => {
    const fetchFeaturedStylists = async () => {
      const { data, error } = await supabase
        .from("profiles")
        .select(`
          id,
          full_name,
          profile_image_url,
          stylist_profile:stylist_profiles(
            bio,
            shop_address,
            rating,
            review_count,
            specializations,
            verified
          )
        `)
        .eq("role", "stylist")
        .not("stylist_profile", "is", null)
        .order("created_at", { ascending: false })
        .limit(6);

      if (!error && data) {
        setFeaturedStylists(data as FeaturedStylist[]);
      }
    };

    fetchFeaturedStylists();
  }, []);

  const handleSearch = () => {
    window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Header */}
      <header className="border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <img src={logo} alt="Kanun Curls" className="h-10 w-10" />
            <span className="text-2xl font-bold">
              <span className="text-foreground">Kanun</span>
              <span className="text-primary">Curls</span>
            </span>
          </Link>
          <nav className="flex items-center gap-4">
            <Link to="/education">
              <Button variant="ghost">Hair Care Tips</Button>
            </Link>
            <Link to="/login">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link to="/signup">
              <Button>Get Started</Button>
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero Section with Search */}
      <section className="container mx-auto px-4 py-12 md:py-16">
        <div className="max-w-4xl mx-auto text-center animate-fade-in">
          <p className="text-sm font-semibold text-primary mb-4 tracking-wide">✨ TRUSTED BY 10,000+ PARENTS</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-foreground">
            Crown Your Kids <span className="text-primary">Right</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-8">
            Connect with culturally competent stylists who celebrate and specialize in textured hair
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  placeholder="Search by location, service, or hair type..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                  className="pl-10 h-14 text-lg"
                />
              </div>
              <Button size="lg" onClick={handleSearch} className="h-14 px-8">
                Search
              </Button>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/search">
              <Button size="lg" className="shadow-glow">
                Find a Stylist
              </Button>
            </Link>
            <Link to="/signup/stylist">
              <Button size="lg" variant="outline">
                Join as a Stylist
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Popular Categories Section */}
      <PopularCategories />

      {/* Featured Stylists */}
      {featuredStylists.length > 0 && (
        <section className="container mx-auto px-4 py-12">
          <h2 className="text-3xl font-bold mb-8 text-center">Featured Stylists</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {featuredStylists.map((stylist) => (
              <Link key={stylist.id} to={`/stylist/${stylist.id}`}>
                <Card className="p-6 hover:shadow-medium transition-shadow cursor-pointer">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-xl flex-shrink-0">
                      {stylist.full_name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-semibold text-lg truncate">{stylist.full_name}</h3>
                        {stylist.stylist_profile?.verified && (
                          <Badge variant="secondary" className="text-xs">Verified</Badge>
                        )}
                      </div>
                      {stylist.stylist_profile && (
                        <>
                          <div className="flex items-center gap-1 text-sm mb-2">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span className="font-medium">{stylist.stylist_profile.rating}</span>
                            <span className="text-muted-foreground">
                              ({stylist.stylist_profile.review_count})
                            </span>
                          </div>
                          <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
                            <MapPin className="w-4 h-4" />
                            <span className="truncate">{stylist.stylist_profile.shop_address}</span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                  {stylist.stylist_profile?.bio && (
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                      {stylist.stylist_profile.bio}
                    </p>
                  )}
                  {stylist.stylist_profile?.specializations && (
                    <div className="flex flex-wrap gap-1">
                      {stylist.stylist_profile.specializations.slice(0, 4).map((spec: string) => (
                        <Badge key={spec} variant="outline" className="text-xs">
                          {spec.toUpperCase()}
                        </Badge>
                      ))}
                    </div>
                  )}
                </Card>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/search">
              <Button size="lg" variant="outline">
                View All Stylists
              </Button>
            </Link>
          </div>
        </section>
      )}

      {/* Original Hero Image Section - now as secondary */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="animate-fade-in relative" style={{ animationDelay: "0.2s" }}>
            <div className="relative rounded-2xl overflow-hidden shadow-medium">
              <img
                src={heroImage}
                alt="Joyful child with beautiful natural curly hair"
                className="w-full h-auto"
              />
            </div>
          </div>
          <div className="animate-fade-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              Why Choose KanunCurls?
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              We understand that finding the right stylist for textured hair can be challenging. That's why we've created a platform where parents can discover verified stylists who specialize in caring for and celebrating natural hair.
            </p>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary">✓</span>
                <span>Verified stylists with expertise in 2a-4c hair textures</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">✓</span>
                <span>Read reviews from other parents in your community</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">✓</span>
                <span>Easy booking and communication tools</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">✓</span>
                <span>Educational resources for hair care at home</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-card rounded-lg p-6 shadow-soft text-center animate-fade-in">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-3 text-card-foreground">
              Culturally Competent Care
            </h3>
            <p className="text-muted-foreground">
              Stylists who specialize in textured hair and protective styling
            </p>
          </div>

          <div className="bg-card rounded-lg p-6 shadow-soft text-center animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-3 text-card-foreground">
              Safe & Verified
            </h3>
            <p className="text-muted-foreground">
              Verified stylists with identity checks and safety protocols
            </p>
          </div>

          <div className="bg-card rounded-lg p-6 shadow-soft text-center animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-3 text-card-foreground">
              Community Trusted
            </h3>
            <p className="text-muted-foreground">
              Reviews from parents and real portfolios before you book
            </p>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              Built for Parents Who Care
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Finding the right stylist for your child's unique hair texture is important. We connect you with verified professionals who specialize in protective styling and creating positive experiences.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="animate-fade-in">
              <img
                src={whiteMomWatchingStylist}
                alt="White mother watching Black stylist braid her mixed-race daughter's hair"
                className="w-full h-64 object-cover rounded-2xl shadow-medium"
              />
            </div>
            <div className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
              <img
                src={blackStylistMixedChild}
                alt="Black professional stylist styling mixed-race child's textured hair"
                className="w-full h-64 object-cover rounded-2xl shadow-medium"
              />
            </div>
            <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <img
                src={professionalStylingCurls}
                alt="Professional styling natural curls"
                className="w-full h-64 object-cover rounded-2xl shadow-medium"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Diversity Section */}
      <section className="bg-accent/30 py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="animate-fade-in min-w-0">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
                Celebrating Every Texture
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                From loose waves to tight coils, every texture deserves specialized care. Stylists trained in 2A-4C hair types and mixed textures.
              </p>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <Heart className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <span>Protective styling specialists</span>
                </li>
                <li className="flex items-start gap-3">
                  <Heart className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <span>Patient, kid-friendly approach</span>
                </li>
                <li className="flex items-start gap-3">
                  <Heart className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <span>Hair care education included</span>
                </li>
              </ul>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <div className="grid grid-cols-2 gap-4">
                <img
                  src={whiteMomMixedDaughter}
                  alt="White mother caring for her mixed-race daughter's natural curls"
                  className="w-full h-48 object-cover rounded-xl shadow-medium"
                />
                <img
                  src={diverseChildrenImage}
                  alt="Children with different hair textures"
                  className="w-full h-48 object-cover rounded-xl shadow-medium"
                />
                <img
                  src={motherDaughterImage}
                  alt="Mother styling daughter's hair"
                  className="w-full h-48 object-cover rounded-xl shadow-medium col-span-2"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-warm py-16 my-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-primary-foreground">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto">
            {isLoggedIn
              ? "Discover stylists who celebrate every texture"
              : "Join parents who have found trusted stylists for their children"}
          </p>
          {isLoggedIn ? (
            <Link to="/search">
              <Button size="lg" variant="secondary" className="shadow-medium">
                Find a Stylist
              </Button>
            </Link>
          ) : (
            <Link to="/signup?role=parent">
              <Button size="lg" variant="secondary" className="shadow-medium">
                Create Your Free Account
              </Button>
            </Link>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-background py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <div className="flex justify-center gap-6 mb-4">
            <Link to="/education" className="hover:text-primary transition-colors">Hair Care Tips</Link>
            <Link to="/search" className="hover:text-primary transition-colors">Find a Stylist</Link>
            <Link to="/signup/stylist" className="hover:text-primary transition-colors">Join as a Stylist</Link>
          </div>
          <p>&copy; 2025 KanunCurls. All rights reserved.</p>
        </div>
      </footer>

      {/* AI Chatbot */}
      <WelcomeChatbot />
      
      {/* Welcome Questionnaire */}
      <WelcomeQuestionnaire />
    </div>
  );
};

export default Welcome;
