import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { ChildFormData } from "@/pages/onboarding/ParentOnboarding";

interface ChildInfoStepProps {
  formData: ChildFormData;
  updateFormData: (updates: Partial<ChildFormData>) => void;
}

export const ChildInfoStep = ({ formData, updateFormData }: ChildInfoStepProps) => {
  return (
    <div className="space-y-4 animate-fade-in">
      <div>
        <Label htmlFor="name">Child's Name *</Label>
        <Input
          id="name"
          type="text"
          placeholder="Emma"
          value={formData.name}
          onChange={(e) => updateFormData({ name: e.target.value })}
          required
        />
      </div>

      <div>
        <Label htmlFor="age">Age *</Label>
        <Input
          id="age"
          type="number"
          placeholder="8"
          min="1"
          max="18"
          value={formData.age}
          onChange={(e) => updateFormData({ age: e.target.value })}
          required
        />
      </div>

      <div className="bg-accent/50 border border-border rounded-lg p-4 mt-6">
        <p className="text-sm text-muted-foreground">
          We'll help you find stylists who specialize in your child's specific hair texture and needs.
        </p>
      </div>
    </div>
  );
};
