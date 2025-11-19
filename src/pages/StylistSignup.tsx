import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Progress } from "@/components/ui/progress";
import { Upload, Loader2 } from "lucide-react";
import { ProfileInfoStep } from "@/components/onboarding/stylist/ProfileInfoStep";
import { PortfolioStep } from "@/components/onboarding/stylist/PortfolioStep";
import { ServicesStep } from "@/components/onboarding/stylist/ServicesStep";
import { AvailabilityStep } from "@/components/onboarding/stylist/AvailabilityStep";
import { HairTexture, StylistFormData, ServiceData } from "@/pages/onboarding/StylistOnboarding";
import { Link } from "react-router-dom";
import logoImage from "@/assets/hairconnect-logo.png";

const StylistSignup = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [currentStep, setCurrentStep] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  // Auth fields
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");

  // Onboarding form data
  const [formData, setFormData] = useState<StylistFormData>({
    bio: "",
    yearsExperience: "",
    specializations: [],
    portfolioImages: [],
    basePrice: "",
    services: [],
    inHomeService: false,
    travelRadius: "",
    travelFee: "",
    shopAddress: "",
  });

  const updateFormData = (updates: Partial<StylistFormData>) => {
    setFormData((prev) => ({ ...prev, ...updates }));
  };

  const totalSteps = 5; // Auth + 4 onboarding steps
  const progress = ((currentStep + 1) / totalSteps) * 100;

  const handleNext = () => {
    if (currentStep === 0) {
      // Validate auth fields
      if (!email || !password || !fullName) {
        toast({
          title: "Missing Information",
          description: "Please fill in all required fields",
          variant: "destructive",
        });
        return;
      }
      if (password.length < 6) {
        toast({
          title: "Invalid Password",
          description: "Password must be at least 6 characters",
          variant: "destructive",
        });
        return;
      }
    }

    if (currentStep === 1 && (!formData.bio || formData.specializations.length === 0)) {
      toast({
        title: "Missing Information",
        description: "Please complete all required fields",
        variant: "destructive",
      });
      return;
    }

    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = async () => {
    setIsLoading(true);

    try {
      // Sign up the user
      const { data: authData, error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/`,
          data: {
            full_name: fullName,
          },
        },
      });

      if (signUpError) throw signUpError;
      if (!authData.user) throw new Error("No user returned from signup");

      const userId = authData.user.id;

      // Create profile
      const { error: profileError } = await supabase.from("profiles").insert({
        id: userId,
        full_name: fullName,
        email: email,
        phone: phone || null,
        role: "stylist",
      });

      if (profileError) throw profileError;

      // Upload portfolio images
      const portfolioUrls: string[] = [];
      for (const file of formData.portfolioImages) {
        const fileExt = file.name.split(".").pop();
        const filePath = `${userId}/${crypto.randomUUID()}.${fileExt}`;

        const { error: uploadError } = await supabase.storage
          .from("portfolio-images")
          .upload(filePath, file);

        if (uploadError) throw uploadError;

        const { data: { publicUrl } } = supabase.storage
          .from("portfolio-images")
          .getPublicUrl(filePath);

        portfolioUrls.push(publicUrl);
      }

      // Create stylist profile
      const { error: stylistError } = await supabase.from("stylist_profiles").insert({
        id: userId,
        bio: formData.bio,
        years_experience: parseInt(formData.yearsExperience),
        specializations: formData.specializations,
        portfolio_images: portfolioUrls,
        base_price: formData.basePrice ? parseFloat(formData.basePrice) : null,
        in_home_service: formData.inHomeService,
        travel_radius_miles: formData.travelRadius ? parseInt(formData.travelRadius) : null,
        travel_fee: formData.travelFee ? parseFloat(formData.travelFee) : null,
        shop_address: formData.shopAddress || null,
      });

      if (stylistError) throw stylistError;

      // Create services
      if (formData.services.length > 0) {
        const servicesData = formData.services.map((service: ServiceData) => ({
          stylist_id: userId,
          name: service.name,
          description: service.description,
          price: parseFloat(service.price),
          duration_minutes: service.duration ? parseInt(service.duration) : null,
          hair_textures: service.hairTextures,
        }));

        const { error: servicesError } = await supabase
          .from("services")
          .insert(servicesData);

        if (servicesError) throw servicesError;
      }

      toast({
        title: "Welcome to HairConnect!",
        description: "Your stylist profile has been created successfully.",
      });

      navigate("/dashboard/stylist");
    } catch (error: any) {
      console.error("Signup error:", error);
      toast({
        title: "Error",
        description: error.message || "Failed to create your profile. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const steps = [
    {
      title: "Create Account",
      content: (
        <div className="space-y-4 animate-fade-in">
          <div>
            <Label htmlFor="fullName">Full Name *</Label>
            <Input
              id="fullName"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Jane Smith"
              required
            />
          </div>
          <div>
            <Label htmlFor="email">Email Address *</Label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="jane@example.com"
              required
            />
          </div>
          <div>
            <Label htmlFor="password">Password *</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              required
            />
          </div>
          <div>
            <Label htmlFor="phone">Phone Number (Optional)</Label>
            <Input
              id="phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="(555) 123-4567"
            />
          </div>
        </div>
      ),
    },
    {
      title: "Professional Profile",
      content: <ProfileInfoStep formData={formData} updateFormData={updateFormData} />,
    },
    {
      title: "Portfolio",
      content: <PortfolioStep formData={formData} updateFormData={updateFormData} />,
    },
    {
      title: "Services & Pricing",
      content: <ServicesStep formData={formData} updateFormData={updateFormData} />,
    },
    {
      title: "Availability",
      content: <AvailabilityStep formData={formData} updateFormData={updateFormData} />,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-accent/20 to-background py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <Link to="/">
            <img src={logoImage} alt="HairConnect" className="h-16 mx-auto mb-4" />
          </Link>
          <h1 className="text-3xl font-bold text-foreground mb-2">Join as a Stylist</h1>
          <p className="text-muted-foreground">
            Create your profile and start connecting with parents
          </p>
        </div>

        <Card className="border-2">
          <CardHeader>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>
                  Step {currentStep + 1} of {totalSteps}
                </span>
                <span>{Math.round(progress)}% Complete</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>
            <CardTitle className="text-2xl mt-4">{steps[currentStep].title}</CardTitle>
            {currentStep === 0 && (
              <CardDescription>
                Enter your details to create your stylist account
              </CardDescription>
            )}
          </CardHeader>

          <CardContent>
            {steps[currentStep].content}

            <div className="flex gap-3 mt-8">
              {currentStep > 0 && (
                <Button onClick={handleBack} variant="outline" className="flex-1">
                  Back
                </Button>
              )}
              {currentStep < totalSteps - 1 ? (
                <Button onClick={handleNext} className="flex-1">
                  Continue
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  disabled={isLoading}
                  className="flex-1"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Creating Profile...
                    </>
                  ) : (
                    "Complete Setup"
                  )}
                </Button>
              )}
            </div>

            {currentStep === 0 && (
              <p className="text-sm text-muted-foreground text-center mt-4">
                Already have an account?{" "}
                <Link to="/login" className="text-primary hover:underline">
                  Sign in
                </Link>
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default StylistSignup;
