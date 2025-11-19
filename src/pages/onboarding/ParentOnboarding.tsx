import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { ChildInfoStep } from "@/components/onboarding/ChildInfoStep";
import { HairTextureStep } from "@/components/onboarding/HairTextureStep";
import { HairPhotosStep } from "@/components/onboarding/HairPhotosStep";
import { StylingPreferencesStep } from "@/components/onboarding/StylingPreferencesStep";

export type HairTexture = "2a" | "2b" | "2c" | "3a" | "3b" | "3c" | "4a" | "4b" | "4c" | "mixed";

export interface ChildFormData {
  name: string;
  age: string;
  hairTexture: HairTexture | "";
  hairPhotos: File[];
  notes: string;
}

const ParentOnboarding = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<ChildFormData>({
    name: "",
    age: "",
    hairTexture: "",
    hairPhotos: [],
    notes: "",
  });

  const totalSteps = 4;
  const progress = (currentStep / totalSteps) * 100;

  const updateFormData = (updates: Partial<ChildFormData>) => {
    setFormData((prev) => ({ ...prev, ...updates }));
  };

  const handleNext = () => {
    if (currentStep === 1 && (!formData.name || !formData.age)) {
      toast.error("Please fill in all required fields");
      return;
    }
    if (currentStep === 2 && !formData.hairTexture) {
      toast.error("Please select a hair texture");
      return;
    }
    setCurrentStep((prev) => Math.min(prev + 1, totalSteps));
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = async () => {
    if (!formData.hairTexture) {
      toast.error("Please complete all required steps");
      return;
    }

    setIsLoading(true);

    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      // Upload photos to storage
      const uploadedUrls: string[] = [];
      
      for (const photo of formData.hairPhotos) {
        const fileExt = photo.name.split(".").pop();
        const fileName = `${user.id}/${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
        
        const { error: uploadError } = await supabase.storage
          .from("hair-images")
          .upload(fileName, photo);

        if (uploadError) throw uploadError;

        const { data: { publicUrl } } = supabase.storage
          .from("hair-images")
          .getPublicUrl(fileName);

        uploadedUrls.push(publicUrl);
      }

      // Create child profile
      const { error: insertError } = await supabase.from("children").insert({
        parent_id: user.id,
        name: formData.name,
        age: parseInt(formData.age),
        hair_texture: formData.hairTexture,
        hair_image_urls: uploadedUrls,
        notes: formData.notes,
      });

      if (insertError) throw insertError;

      toast.success("Child profile created successfully!");
      navigate("/search");
    } catch (error: any) {
      toast.error(error.message || "Failed to create profile");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-subtle flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl shadow-medium animate-fade-in">
        <CardHeader>
          <div className="text-center mb-4">
            <div className="text-2xl font-bold bg-gradient-warm bg-clip-text text-transparent">
              HairConnect
            </div>
          </div>
          <CardTitle>Add Your Child's Profile</CardTitle>
          <CardDescription>
            Help us find the perfect stylist by sharing details about your child's hair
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
            <ChildInfoStep formData={formData} updateFormData={updateFormData} />
          )}
          {currentStep === 2 && (
            <HairTextureStep formData={formData} updateFormData={updateFormData} />
          )}
          {currentStep === 3 && (
            <HairPhotosStep formData={formData} updateFormData={updateFormData} />
          )}
          {currentStep === 4 && (
            <StylingPreferencesStep formData={formData} updateFormData={updateFormData} />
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

export default ParentOnboarding;
