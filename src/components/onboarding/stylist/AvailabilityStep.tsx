import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { StylistFormData } from "@/pages/onboarding/StylistOnboarding";
import { MapPin, Home } from "lucide-react";

interface AvailabilityStepProps {
  formData: StylistFormData;
  updateFormData: (updates: Partial<StylistFormData>) => void;
}

export const AvailabilityStep = ({ formData, updateFormData }: AvailabilityStepProps) => {
  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-accent/50 border border-border rounded-lg p-4">
        <h3 className="font-semibold text-foreground mb-2">Service Location Options</h3>
        <p className="text-sm text-muted-foreground">
          Let parents know if you offer in-home services, work from a salon, or both.
        </p>
      </div>

      <div className="flex items-center justify-between p-4 border border-border rounded-lg">
        <div className="flex items-center gap-3">
          <Home className="w-5 h-5 text-primary" />
          <div>
            <Label htmlFor="inHomeService" className="text-base">
              Offer In-Home Services
            </Label>
            <p className="text-sm text-muted-foreground">
              Travel to client's home for appointments
            </p>
          </div>
        </div>
        <Switch
          id="inHomeService"
          checked={formData.inHomeService}
          onCheckedChange={(checked) => updateFormData({ inHomeService: checked })}
        />
      </div>

      {formData.inHomeService && (
        <div className="space-y-4 pl-4 border-l-2 border-primary/20">
          <div>
            <Label htmlFor="travelRadius">Travel Radius (miles)</Label>
            <Input
              id="travelRadius"
              type="number"
              placeholder="10"
              min="0"
              max="50"
              value={formData.travelRadius}
              onChange={(e) => updateFormData({ travelRadius: e.target.value })}
            />
            <p className="text-sm text-muted-foreground mt-1">
              Maximum distance you're willing to travel
            </p>
          </div>

          <div>
            <Label htmlFor="travelFee">Travel Fee ($)</Label>
            <Input
              id="travelFee"
              type="number"
              placeholder="20"
              min="0"
              step="0.01"
              value={formData.travelFee}
              onChange={(e) => updateFormData({ travelFee: e.target.value })}
            />
            <p className="text-sm text-muted-foreground mt-1">
              Additional fee for in-home services
            </p>
          </div>
        </div>
      )}

      <div>
        <div className="flex items-center gap-2 mb-2">
          <MapPin className="w-5 h-5 text-primary" />
          <Label htmlFor="shopAddress">
            Salon/Shop Address {!formData.inHomeService && "*"}
          </Label>
        </div>
        <Textarea
          id="shopAddress"
          placeholder="123 Main St, Suite 200&#10;Springfield, IL 62701"
          value={formData.shopAddress}
          onChange={(e) => updateFormData({ shopAddress: e.target.value })}
          rows={3}
          required={!formData.inHomeService}
        />
        <p className="text-sm text-muted-foreground mt-1">
          {formData.inHomeService 
            ? "Optional if you only offer in-home services" 
            : "Where clients can visit you for services"
          }
        </p>
      </div>

      <div className="bg-success/10 border border-success/20 rounded-lg p-4">
        <p className="text-sm text-foreground">
          <strong>Almost there!</strong> Review your information and click "Complete Setup" to start connecting with parents.
        </p>
      </div>
    </div>
  );
};
