import { useRef } from "react";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Upload, X, Image as ImageIcon } from "lucide-react";
import { ChildFormData } from "@/pages/onboarding/ParentOnboarding";

interface HairPhotosStepProps {
  formData: ChildFormData;
  updateFormData: (updates: Partial<ChildFormData>) => void;
}

export const HairPhotosStep = ({ formData, updateFormData }: HairPhotosStepProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      const newPhotos = [...formData.hairPhotos, ...files].slice(0, 5);
      updateFormData({ hairPhotos: newPhotos });
    }
  };

  const removePhoto = (index: number) => {
    const newPhotos = formData.hairPhotos.filter((_, i) => i !== index);
    updateFormData({ hairPhotos: newPhotos });
  };

  return (
    <div className="space-y-4 animate-fade-in">
      <div>
        <Label className="text-base mb-2 block">Upload Hair Photos (Optional)</Label>
        <p className="text-sm text-muted-foreground mb-4">
          Add up to 5 photos showing different angles and styles. This helps stylists understand your child's hair better.
        </p>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={handleFileSelect}
          className="hidden"
        />

        {formData.hairPhotos.length === 0 ? (
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-full border-2 border-dashed border-border rounded-lg p-8 hover:border-primary transition-colors cursor-pointer bg-accent/20"
          >
            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                <Upload className="w-8 h-8 text-primary" />
              </div>
              <div className="text-center">
                <p className="font-medium text-foreground">Click to upload photos</p>
                <p className="text-sm text-muted-foreground">PNG, JPG up to 10MB</p>
              </div>
            </div>
          </button>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              {formData.hairPhotos.map((photo, index) => (
                <div
                  key={index}
                  className="relative aspect-square rounded-lg border border-border overflow-hidden bg-muted group"
                >
                  <img
                    src={URL.createObjectURL(photo)}
                    alt={`Hair photo ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => removePhoto(index)}
                    className="absolute top-2 right-2 bg-destructive text-destructive-foreground rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            {formData.hairPhotos.length < 5 && (
              <Button
                type="button"
                variant="outline"
                onClick={() => fileInputRef.current?.click()}
                className="w-full"
              >
                <ImageIcon className="w-4 h-4 mr-2" />
                Add More Photos ({formData.hairPhotos.length}/5)
              </Button>
            )}
          </div>
        )}
      </div>

      <div className="bg-accent/50 border border-border rounded-lg p-4">
        <p className="text-sm text-muted-foreground">
          <strong className="text-foreground">Tips for best results:</strong><br />
          • Take photos in natural lighting<br />
          • Show hair from different angles (front, back, sides)<br />
          • Include both wet and dry hair if possible<br />
          • Show current style and natural texture
        </p>
      </div>
    </div>
  );
};
