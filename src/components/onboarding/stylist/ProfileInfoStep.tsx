import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { StylistFormData, HairTexture } from "@/pages/onboarding/StylistOnboarding";

interface ProfileInfoStepProps {
  formData: StylistFormData;
  updateFormData: (updates: Partial<StylistFormData>) => void;
}

const hairTextureOptions: { value: HairTexture; label: string }[] = [
  { value: "2a", label: "2A" },
  { value: "2b", label: "2B" },
  { value: "2c", label: "2C" },
  { value: "3a", label: "3A" },
  { value: "3b", label: "3B" },
  { value: "3c", label: "3C" },
  { value: "4a", label: "4A" },
  { value: "4b", label: "4B" },
  { value: "4c", label: "4C" },
  { value: "mixed", label: "Mixed" },
];

export const ProfileInfoStep = ({ formData, updateFormData }: ProfileInfoStepProps) => {
  const toggleSpecialization = (texture: HairTexture) => {
    const newSpecializations = formData.specializations.includes(texture)
      ? formData.specializations.filter((t) => t !== texture)
      : [...formData.specializations, texture];
    updateFormData({ specializations: newSpecializations });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <Label htmlFor="bio">Professional Bio *</Label>
        <Textarea
          id="bio"
          placeholder="Tell parents about your experience, approach, and what makes you special. Share your passion for working with children's natural hair..."
          value={formData.bio}
          onChange={(e) => updateFormData({ bio: e.target.value })}
          rows={6}
          required
        />
      </div>

      <div>
        <Label htmlFor="yearsExperience">Years of Experience *</Label>
        <Input
          id="yearsExperience"
          type="number"
          placeholder="5"
          min="0"
          max="50"
          value={formData.yearsExperience}
          onChange={(e) => updateFormData({ yearsExperience: e.target.value })}
          required
        />
      </div>

      <div>
        <Label className="mb-3 block">Hair Texture Specializations * (Select all that apply)</Label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {hairTextureOptions.map((option) => (
            <div
              key={option.value}
              className="flex items-center space-x-2 border border-border rounded-lg p-3 hover:bg-accent/50 transition-colors cursor-pointer"
            >
              <Checkbox
                id={`spec-${option.value}`}
                checked={formData.specializations.includes(option.value)}
                onCheckedChange={() => toggleSpecialization(option.value)}
              />
              <Label
                htmlFor={`spec-${option.value}`}
                className="cursor-pointer font-normal"
              >
                {option.label}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-accent/50 border border-border rounded-lg p-4">
        <p className="text-sm text-muted-foreground">
          <strong className="text-foreground">Pro tip:</strong> A detailed bio and accurate specializations help parents find you more easily and build trust before booking.
        </p>
      </div>
    </div>
  );
};
