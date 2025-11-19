import { Button } from "@/components/ui/button";
import { Heart, Shield, Users } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-girl-curls.jpg";
import motherDaughterImage from "@/assets/mother-daughter-styling.jpg";
import diverseChildrenImage from "@/assets/diverse-children-hair.jpg";
import stylistBraidingSalon from "@/assets/stylist-braiding-salon.jpg";
import momBraidingHome from "@/assets/mom-braiding-home.jpg";
import professionalStylingCurls from "@/assets/professional-styling-curls.jpg";
import momTeachingHairCare from "@/assets/mom-teaching-hair-care.jpg";
import whiteMomMixedDaughter from "@/assets/white-mom-mixed-daughter.jpg";
import blackStylistMixedChild from "@/assets/black-stylist-mixed-child.jpg";
import whiteMomWatchingStylist from "@/assets/white-mom-watching-stylist.jpg";
import logo from "@/assets/hairconnect-logo.png";

const Welcome = () => {
  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Header */}
      <header className="border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <img src={logo} alt="HairConnect" className="h-12 w-12" />
            <span className="text-2xl font-bold bg-gradient-warm bg-clip-text text-transparent">
              HairConnect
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

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-foreground">
              Find the Perfect Hair Stylist for Your Child
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8">
              Connect with culturally competent stylists who specialize in textured hair. Find trusted professionals who celebrate your child's unique beauty.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/signup?role=parent">
                <Button size="lg" className="shadow-glow">
                  Find a Stylist
                </Button>
              </Link>
              <Link to="/signup?role=stylist">
                <Button size="lg" variant="outline">
                  Join as a Stylist
                </Button>
              </Link>
            </div>
          </div>
          <div className="animate-fade-in relative" style={{ animationDelay: "0.2s" }}>
            <div className="relative rounded-2xl overflow-hidden shadow-medium">
              <img
                src={heroImage}
                alt="Joyful child with beautiful natural curly hair"
                className="w-full h-auto"
              />
            </div>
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
            <div className="animate-fade-in">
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
            Join parents who have found trusted stylists for their children
          </p>
          <Link to="/signup?role=parent">
            <Button size="lg" variant="secondary" className="shadow-medium">
              Create Your Free Account
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-background py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; 2025 HairConnect. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Welcome;
