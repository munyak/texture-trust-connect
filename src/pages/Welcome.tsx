import { Button } from "@/components/ui/button";
import { Heart, Shield, Users } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-girl-curls.jpg";
import motherDaughterImage from "@/assets/mother-daughter-styling.jpg";
import diverseChildrenImage from "@/assets/diverse-children-hair.jpg";

const Welcome = () => {
  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Header */}
      <header className="border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-warm bg-clip-text text-transparent">
            HairConnect
          </div>
          <div className="flex gap-3">
            <Link to="/login">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link to="/signup">
              <Button>Get Started</Button>
            </Link>
          </div>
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
              Connect with culturally competent stylists who specialize in mixed and Black children's hair textures. Find trusted professionals who understand and celebrate your child's unique beauty.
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
              Find stylists who understand and specialize in mixed-texture hair care with expertise in protective styling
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
              All stylists are verified with identity checks and in-home appointment safety protocols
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
              Read reviews from other parents and see real portfolios of work before booking
            </p>
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="order-2 md:order-1 animate-fade-in">
            <img
              src={motherDaughterImage}
              alt="Mother styling her daughter's natural hair with love and care"
              className="w-full h-auto rounded-2xl shadow-medium"
            />
          </div>
          <div className="order-1 md:order-2 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
              Built for Parents Who Care
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              We understand the journey of finding the right stylist for your child's unique hair texture. Whether you're a white mom navigating mixed-texture hair or seeking culturally competent care, we're here to help.
            </p>
            <p className="text-lg text-muted-foreground">
              Our platform connects you with verified stylists who specialize in protective styling, gentle techniques, and creating positive experiences for children.
            </p>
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
                From loose waves to tight coils, every hair texture is beautiful and deserves specialized care. Our stylists are trained in working with 2A through 4C hair types and mixed textures.
              </p>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-3">
                  <Heart className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <span>Specialists in protective styling and gentle techniques</span>
                </li>
                <li className="flex items-start gap-3">
                  <Heart className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <span>Patient, kid-friendly professionals</span>
                </li>
                <li className="flex items-start gap-3">
                  <Heart className="w-5 h-5 text-primary flex-shrink-0 mt-1" />
                  <span>Education on proper hair care and maintenance</span>
                </li>
              </ul>
            </div>
            <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
              <img
                src={diverseChildrenImage}
                alt="Three children with different natural hair textures smiling together"
                className="w-full h-auto rounded-2xl shadow-medium"
              />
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
            Join thousands of parents who have found trusted stylists for their children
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
