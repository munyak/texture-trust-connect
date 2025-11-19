import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Plus, X } from "lucide-react";
import { StylistFormData, ServiceData, HairTexture } from "@/pages/onboarding/StylistOnboarding";

interface ServicesStepProps {
  formData: StylistFormData;
  updateFormData: (updates: Partial<StylistFormData>) => void;
}

const hairTextureOptions: { value: HairTexture; label: string }[] = [
  { value: "2a", label: "2A" }, { value: "2b", label: "2B" }, { value: "2c", label: "2C" },
  { value: "3a", label: "3A" }, { value: "3b", label: "3B" }, { value: "3c", label: "3C" },
  { value: "4a", label: "4A" }, { value: "4b", label: "4B" }, { value: "4c", label: "4C" },
  { value: "mixed", label: "Mixed" },
];

export const ServicesStep = ({ formData, updateFormData }: ServicesStepProps) => {
  const [isAddingService, setIsAddingService] = useState(false);
  const [newService, setNewService] = useState<ServiceData>({
    id: "",
    name: "",
    description: "",
    price: "",
    duration: "",
    hairTextures: [],
  });

  const handleAddService = () => {
    if (!newService.name || !newService.price || !newService.duration) return;

    const serviceWithId = { ...newService, id: Date.now().toString() };
    updateFormData({ services: [...formData.services, serviceWithId] });
    setNewService({ id: "", name: "", description: "", price: "", duration: "", hairTextures: [] });
    setIsAddingService(false);
  };

  const handleRemoveService = (id: string) => {
    updateFormData({ services: formData.services.filter((s) => s.id !== id) });
  };

  const toggleServiceTexture = (texture: HairTexture) => {
    const newTextures = newService.hairTextures.includes(texture)
      ? newService.hairTextures.filter((t) => t !== texture)
      : [...newService.hairTextures, texture];
    setNewService({ ...newService, hairTextures: newTextures });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <Label htmlFor="basePrice">Base Service Price *</Label>
        <Input
          id="basePrice"
          type="number"
          placeholder="50"
          min="0"
          step="0.01"
          value={formData.basePrice}
          onChange={(e) => updateFormData({ basePrice: e.target.value })}
          required
        />
        <p className="text-sm text-muted-foreground mt-1">
          Starting price for your most basic service
        </p>
      </div>

      <div>
        <div className="flex items-center justify-between mb-3">
          <Label className="text-base">Services Offered *</Label>
          {!isAddingService && (
            <Button
              type="button"
              onClick={() => setIsAddingService(true)}
              size="sm"
            >
              <Plus className="w-4 h-4 mr-1" />
              Add Service
            </Button>
          )}
        </div>

        {formData.services.length === 0 && !isAddingService && (
          <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
            <p className="text-muted-foreground">No services added yet. Click "Add Service" to get started.</p>
          </div>
        )}

        <div className="space-y-3">
          {formData.services.map((service) => (
            <Card key={service.id} className="p-4">
              <div className="flex justify-between items-start">
                <div>
                  <h4 className="font-semibold text-foreground">{service.name}</h4>
                  <p className="text-sm text-muted-foreground">{service.description}</p>
                  <div className="flex gap-4 mt-2 text-sm">
                    <span className="text-primary font-semibold">${service.price}</span>
                    <span className="text-muted-foreground">{service.duration} mins</span>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleRemoveService(service.id)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        {isAddingService && (
          <Card className="p-4 space-y-4 border-2 border-primary/20">
            <div>
              <Label htmlFor="serviceName">Service Name *</Label>
              <Input
                id="serviceName"
                placeholder="e.g., Knotless Braids, Wash & Go, Silk Press"
                value={newService.name}
                onChange={(e) => setNewService({ ...newService, name: e.target.value })}
              />
            </div>

            <div>
              <Label htmlFor="serviceDescription">Description</Label>
              <Textarea
                id="serviceDescription"
                placeholder="Describe what's included, technique used, etc."
                value={newService.description}
                onChange={(e) => setNewService({ ...newService, description: e.target.value })}
                rows={3}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="servicePrice">Price ($) *</Label>
                <Input
                  id="servicePrice"
                  type="number"
                  placeholder="75"
                  min="0"
                  step="0.01"
                  value={newService.price}
                  onChange={(e) => setNewService({ ...newService, price: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="serviceDuration">Duration (mins) *</Label>
                <Input
                  id="serviceDuration"
                  type="number"
                  placeholder="120"
                  min="15"
                  step="15"
                  value={newService.duration}
                  onChange={(e) => setNewService({ ...newService, duration: e.target.value })}
                />
              </div>
            </div>

            <div>
              <Label className="mb-2 block">Suitable for Hair Textures (Optional)</Label>
              <div className="grid grid-cols-3 gap-2">
                {hairTextureOptions.map((option) => (
                  <div key={option.value} className="flex items-center space-x-2">
                    <Checkbox
                      id={`service-texture-${option.value}`}
                      checked={newService.hairTextures.includes(option.value)}
                      onCheckedChange={() => toggleServiceTexture(option.value)}
                    />
                    <Label
                      htmlFor={`service-texture-${option.value}`}
                      className="text-sm cursor-pointer"
                    >
                      {option.label}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-2">
              <Button type="button" onClick={handleAddService} className="flex-1">
                Save Service
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setIsAddingService(false);
                  setNewService({ id: "", name: "", description: "", price: "", duration: "", hairTextures: [] });
                }}
                className="flex-1"
              >
                Cancel
              </Button>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};
