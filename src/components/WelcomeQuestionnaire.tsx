import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { X, ChevronRight, ChevronLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

interface HairType {
  id: string;
  label: string;
  description: string;
  pattern: string;
}

const hairTypes: HairType[] = [
  { id: "2", label: "Wavy (Type 2)", description: "Loose S-shaped waves", pattern: "2a-2c" },
  { id: "3", label: "Curly (Type 3)", description: "Defined spiral curls", pattern: "3a-3c" },
  { id: "4", label: "Coily (Type 4)", description: "Tight coils and kinks", pattern: "4a-4c" },
  { id: "mixed", label: "Mixed Textures", description: "Multiple curl patterns", pattern: "mixed" },
];

export function WelcomeQuestionnaire() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [userType, setUserType] = useState<"parent" | "stylist" | null>(null);
  const [selectedHairType, setSelectedHairType] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user has seen this before
    const hasSeenWelcome = localStorage.getItem("hasSeenWelcome");
    if (!hasSeenWelcome) {
      // Show after a brief delay for better UX
      setTimeout(() => setIsOpen(true), 1500);
    }
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    localStorage.setItem("hasSeenWelcome", "true");
  };

  const handleUserTypeSelect = (type: "parent" | "stylist") => {
    setUserType(type);
    if (type === "stylist") {
      setStep(3); // Skip hair type question for stylists
    } else {
      setStep(2);
    }
  };

  const handleHairTypeSelect = (hairType: string) => {
    setSelectedHairType(hairType);
  };

  const handleGetStarted = () => {
    if (userType === "parent" && selectedHairType) {
      navigate(`/search?texture=${selectedHairType}`);
    } else if (userType === "stylist") {
      navigate("/signup/stylist");
    } else if (userType === "parent") {
      navigate("/search");
    }
    handleClose();
  };

  const handleSkip = () => {
    if (step === 1) {
      handleClose();
    } else {
      setStep(step + 1);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] overflow-y-auto animate-scale-in">
        <DialogHeader className="relative">
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-0 top-0"
            onClick={handleClose}
          >
            <X className="h-4 w-4" />
          </Button>
          <DialogTitle className="text-2xl text-center pr-8">
            {step === 1 && "Welcome to HairConnect! 👋"}
            {step === 2 && "What's Your Child's Hair Texture?"}
            {step === 3 && "Ready to Get Started?"}
          </DialogTitle>
        </DialogHeader>

        <div className="py-6">
          {/* Step 1: User Type */}
          {step === 1 && (
            <div className="space-y-6 animate-fade-in">
              <p className="text-center text-muted-foreground">
                Let's find out how we can help you today
              </p>
              <div className="grid gap-4">
                <Card
                  className="p-6 cursor-pointer transition-all hover:shadow-lg hover:scale-105 hover:border-primary/50"
                  onClick={() => handleUserTypeSelect("parent")}
                >
                  <h3 className="font-semibold text-lg mb-2">I'm a Parent</h3>
                  <p className="text-sm text-muted-foreground">
                    Looking for a skilled stylist who understands my child's unique hair texture
                  </p>
                </Card>
                <Card
                  className="p-6 cursor-pointer transition-all hover:shadow-lg hover:scale-105 hover:border-primary/50"
                  onClick={() => handleUserTypeSelect("stylist")}
                >
                  <h3 className="font-semibold text-lg mb-2">I'm a Stylist</h3>
                  <p className="text-sm text-muted-foreground">
                    Ready to connect with parents seeking my expertise in textured hair
                  </p>
                </Card>
              </div>
            </div>
          )}

          {/* Step 2: Hair Type Education */}
          {step === 2 && (
            <div className="space-y-6 animate-fade-in">
              <div className="bg-muted/30 p-4 rounded-lg">
                <p className="text-sm text-muted-foreground">
                  Hair types range from wavy (2a) to coily (4c). Don't worry if you're not sure - 
                  our stylists specialize in all textures and can help you figure it out!
                </p>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {hairTypes.map((type) => (
                  <Card
                    key={type.id}
                    className={`p-4 cursor-pointer transition-all hover:shadow-lg hover:scale-105 ${
                      selectedHairType === type.id
                        ? "border-primary bg-primary/5"
                        : "hover:border-primary/50"
                    }`}
                    onClick={() => handleHairTypeSelect(type.id)}
                  >
                    <div className="space-y-2">
                      <h3 className="font-semibold">{type.label}</h3>
                      <p className="text-sm text-muted-foreground">{type.description}</p>
                      <p className="text-xs text-muted-foreground font-mono">{type.pattern}</p>
                    </div>
                  </Card>
                ))}
              </div>
              <div className="flex justify-between pt-4">
                <Button variant="ghost" onClick={() => setStep(1)}>
                  <ChevronLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>
                <Button onClick={() => setStep(3)} disabled={!selectedHairType}>
                  Next
                  <ChevronRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Call to Action */}
          {step === 3 && (
            <div className="space-y-6 animate-fade-in text-center">
              <div className="bg-gradient-warm p-8 rounded-lg text-primary-foreground">
                <h3 className="text-xl font-bold mb-3">
                  {userType === "parent" 
                    ? "Great! Let's Find Your Perfect Stylist" 
                    : "Join 100+ Verified Stylists"}
                </h3>
                <p className="text-sm opacity-90">
                  {userType === "parent"
                    ? selectedHairType 
                      ? `We have verified stylists specializing in ${hairTypes.find(t => t.id === selectedHairType)?.label.toLowerCase()} ready to help`
                      : "Browse our network of verified stylists specializing in textured hair"
                    : "Start connecting with parents actively searching for your expertise"}
                </p>
              </div>

              <div className="space-y-3">
                <Button 
                  size="lg" 
                  className="w-full" 
                  onClick={handleGetStarted}
                >
                  {userType === "parent" ? "Find Stylists Now" : "Create Stylist Profile"}
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="w-full"
                  onClick={handleClose}
                >
                  I'll Browse First
                </Button>
              </div>

              {userType === "parent" && step === 3 && (
                <Button 
                  variant="ghost" 
                  onClick={() => setStep(2)}
                  className="text-sm"
                >
                  <ChevronLeft className="h-3 w-3 mr-1" />
                  Change hair type
                </Button>
              )}
            </div>
          )}
        </div>

        {step < 3 && (
          <div className="flex justify-center pt-2 border-t">
            <Button variant="ghost" size="sm" onClick={handleSkip}>
              Skip for now
            </Button>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
