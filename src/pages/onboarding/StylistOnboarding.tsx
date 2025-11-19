import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { ProfileInfoStep } from "@/components/onboarding/stylist/ProfileInfoStep";
import { PortfolioStep } from "@/components/onboarding/stylist/PortfolioStep";
import { ServicesStep } from "@/components/onboarding/stylist/ServicesStep";
import { AvailabilityStep } from "@/components/onboarding/stylist/AvailabilityStep";

export type HairTexture = "2a" | "2b" | "2c" | "3a" | "3b" | "3c" | "4a" | "4b" | "4c" | "mixed";

export interface ServiceData {
  id: string;
  name: string;
  description: string;
  price: string;
  duration: string;
  hairTextures: HairTexture[];
}

export interface StylistFormData {
  bio: string;
  yearsExperience: string;
  specializations: HairTexture[];
  portfolioImages: File[];
  services: ServiceData[];
  basePrice: string;
  travelRadius: string;
  travelFee: string;
  inHomeService: boolean;
  shopAddress: string;
}

const StylistOnboarding = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<StylistFormData>({
    bio: "",
    yearsExperience: "",
    specializations: [],
    portfolioImages: [],
    services: [],
    basePrice: "",
    travelRadius: "0",
    travelFee: "0",
    inHomeService: false,
    shopAddress: "",
  });

  const totalSteps = 4;
  const progress = (currentStep / totalSteps) * 100;

  const updateFormData = (updates: Partial<StylistFormData>) => {
    setFormData((prev) => ({ ...prev, ...updates }));
  };

  const handleNext = () => {
    if (currentStep === 1 && (!formData.bio || !formData.yearsExperience || formData.specializations.length === 0)) {
      toast.error("Please fill in all required fields");
      return;
    }
    if (currentStep === 3 && formData.services.length === 0) {
      toast.error("Please add at least one service");
      return;
    }
    setCurrentStep((prev) => Math.min(prev + 1, totalSteps));
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = async () => {
    if (!formData.shopAddress && !formData.inHomeService) {
      toast.error("Please provide a shop address or enable in-home service");
      return;
    }

    setIsLoading(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      // Upload portfolio images
      const uploadedUrls: string[] = [];
      
      for (const photo of formData.portfolioImages) {
        const fileExt = photo.name.split(".").pop();
        const fileName = `${user.id}/${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
        
        const { error: uploadError } = await supabase.storage
          .from("portfolio-images")
          .upload(fileName, photo);

        if (uploadError) throw uploadError;

        const { data: { publicUrl } } = supabase.storage
          .from("portfolio-images")
          .getPublicUrl(fileName);

        uploadedUrls.push(publicUrl);
      }

      // Create stylist profile
      const { error: profileError } = await supabase.from("stylist_profiles").insert({
        id: user.id,
        bio: formData.bio,
        specializations: formData.specializations,
        years_experience: parseInt(formData.yearsExperience),
        portfolio_images: uploadedUrls,
        base_price: parseFloat(formData.basePrice),
        travel_radius_miles: parseInt(formData.travelRadius),
        travel_fee: parseFloat(formData.travelFee),
        in_home_service: formData.inHomeService,
        shop_address: formData.shopAddress,
      });

      if (profileError) throw profileError;

      // Create services
      if (formData.services.length > 0) {
        const servicesData = formData.services.map((service) => ({
          stylist_id: user.id,
          name: service.name,
          description: service.description,
          price: parseFloat(service.price),
          duration_minutes: parseInt(service.duration),
          hair_textures: service.hairTextures,
        }));

        const { error: servicesError } = await supabase
          .from("services")
          .insert(servicesData);

        if (servicesError) throw servicesError;
      }

      toast.success("Stylist profile created successfully!");
      navigate("/search");
    } catch (error: any) {
      toast.error(error.message || "Failed to create profile");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-subtle flex items-center justify-center p-4">
      <Card className="w-full max-w-3xl shadow-medium animate-fade-in">
        <CardHeader>
          <div className="text-center mb-4">
            <div className="text-2xl font-bold bg-gradient-warm bg-clip-text text-transparent">
              HairConnect
            </div>
          </div>
          <CardTitle>Create Your Stylist Profile</CardTitle>
          <CardDescription>
            Showcase your expertise and connect with parents looking for trusted hair care professionals
          </CardDescription>
          <div className="mt-4">
            <Progress value={progress} className="h-2" />
            <p className="text-sm text-muted-foreground mt-2">
              Step {currentStep} of {totalSteps}
            </p>
          </div>
        </CardHeader>
        <CardContent>
          {currentStep === 1 && (
            <ProfileInfoStep formData={formData} updateFormData={updateFormData} />
          )}
          {currentStep === 2 && (
            <PortfolioStep formData={formData} updateFormData={updateFormData} />
          )}
          {currentStep === 3 && (
            <ServicesStep formData={formData} updateFormData={updateFormData} />
          )}
          {currentStep === 4 && (
            <AvailabilityStep formData={formData} updateFormData={updateFormData} />
          )}

          <div className="flex gap-3 mt-6">
            {currentStep > 1 && (
              <Button variant="outline" onClick={handleBack} className="flex-1">
                Back
              </Button>
            )}
            {currentStep < totalSteps ? (
              <Button onClick={handleNext} className="flex-1">
                Next
              </Button>
            ) : (
              <Button onClick={handleSubmit} className="flex-1" disabled={isLoading}>
                {isLoading ? "Creating Profile..." : "Complete Setup"}
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default StylistOnboarding;
