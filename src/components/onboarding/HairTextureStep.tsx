import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ChildFormData, HairTexture } from "@/pages/onboarding/ParentOnboarding";
import hairTextureImage from "@/assets/hair-texture-detail.jpg";

interface HairTextureStepProps {
  formData: ChildFormData;
  updateFormData: (updates: Partial<ChildFormData>) => void;
}

const hairTextureOptions: { value: HairTexture; label: string; description: string }[] = [
  { value: "2a", label: "2A", description: "Loose, barely-there waves" },
  { value: "2b", label: "2B", description: "Defined S-shaped waves" },
  { value: "2c", label: "2C", description: "Loose spiral curls" },
  { value: "3a", label: "3A", description: "Loose, bouncy ringlets" },
  { value: "3b", label: "3B", description: "Springy corkscrew curls" },
  { value: "3c", label: "3C", description: "Tight corkscrew curls" },
  { value: "4a", label: "4A", description: "Soft, tightly coiled S-pattern" },
  { value: "4b", label: "4B", description: "Z-pattern coils" },
  { value: "4c", label: "4C", description: "Densely packed, tight coils" },
  { value: "mixed", label: "Mixed", description: "Multiple textures" },
];

export const HairTextureStep = ({ formData, updateFormData }: HairTextureStepProps) => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="rounded-lg overflow-hidden shadow-soft">
        <img
          src={hairTextureImage}
          alt="Beautiful natural hair texture example"
          className="w-full h-48 object-cover"
        />
      </div>
      
      <div>
        <Label className="text-base mb-4 block">Select Hair Texture Type *</Label>
        <RadioGroup
          value={formData.hairTexture}
          onValueChange={(value) => updateFormData({ hairTexture: value as HairTexture })}
          className="space-y-3"
        >
          {hairTextureOptions.map((option) => (
            <div
              key={option.value}
              className="flex items-start space-x-3 border border-border rounded-lg p-4 hover:bg-accent/50 transition-colors cursor-pointer"
            >
              <RadioGroupItem value={option.value} id={option.value} className="mt-1" />
              <Label
                htmlFor={option.value}
                className="flex-1 cursor-pointer font-normal"
              >
                <div className="font-semibold text-foreground">{option.label}</div>
                <div className="text-sm text-muted-foreground">{option.description}</div>
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>

      <div className="bg-accent/50 border border-border rounded-lg p-4">
        <p className="text-sm text-muted-foreground">
          Not sure? You can upload photos in the next step to help stylists understand your child's unique hair texture.
        </p>
      </div>
    </div>
  );
};
