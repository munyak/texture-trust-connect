import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ChildFormData } from "@/pages/onboarding/ParentOnboarding";
import { Sparkles } from "lucide-react";

interface StylingPreferencesStepProps {
  formData: ChildFormData;
  updateFormData: (updates: Partial<ChildFormData>) => void;
}

export const StylingPreferencesStep = ({ formData, updateFormData }: StylingPreferencesStepProps) => {
  return (
    <div className="space-y-4 animate-fade-in">
      <div>
        <Label htmlFor="notes" className="text-base mb-2 block">
          Styling Preferences & Notes (Optional)
        </Label>
        <p className="text-sm text-muted-foreground mb-4">
          Share any specific styling preferences, sensitivities, or important information stylists should know about your child's hair care routine.
        </p>
        <Textarea
          id="notes"
          placeholder="Example: My daughter is sensitive to tight braiding. We prefer protective styles that last 2-3 weeks. She loves box braids and passion twists. We're looking for a stylist who is patient and kid-friendly..."
          value={formData.notes}
          onChange={(e) => updateFormData({ notes: e.target.value })}
          rows={8}
          className="resize-none"
        />
      </div>

      <div className="bg-gradient-warm/10 border border-primary/20 rounded-lg p-4">
        <div className="flex items-start gap-3">
          <Sparkles className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
          <div>
            <p className="font-medium text-foreground mb-2">Helpful things to mention:</p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Preferred styles (braids, twists, wash & go, etc.)</li>
              <li>• Product sensitivities or allergies</li>
              <li>• How your child sits during styling</li>
              <li>• Previous experiences (good or challenging)</li>
              <li>• Desired style longevity</li>
              <li>• Special occasions coming up</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-success/10 border border-success/20 rounded-lg p-4 mt-6">
        <p className="text-sm text-foreground">
          <strong>Almost done!</strong> Review your information and click "Complete Setup" to start finding the perfect stylist for your child.
        </p>
      </div>
    </div>
  );
};
