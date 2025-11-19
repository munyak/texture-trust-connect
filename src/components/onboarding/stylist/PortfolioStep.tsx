import { useRef } from "react";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Upload, X, Image as ImageIcon } from "lucide-react";
import { StylistFormData } from "@/pages/onboarding/StylistOnboarding";

interface PortfolioStepProps {
  formData: StylistFormData;
  updateFormData: (updates: Partial<StylistFormData>) => void;
}

export const PortfolioStep = ({ formData, updateFormData }: PortfolioStepProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length > 0) {
      const newPhotos = [...formData.portfolioImages, ...files].slice(0, 10);
      updateFormData({ portfolioImages: newPhotos });
    }
  };

  const removePhoto = (index: number) => {
    const newPhotos = formData.portfolioImages.filter((_, i) => i !== index);
    updateFormData({ portfolioImages: newPhotos });
  };

  return (
    <div className="space-y-4 animate-fade-in">
      <div>
        <Label className="text-base mb-2 block">Portfolio Images (Optional but Recommended)</Label>
        <p className="text-sm text-muted-foreground mb-4">
          Upload up to 10 photos of your best work. Show different styles, textures, and techniques you specialize in.
        </p>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={handleFileSelect}
          className="hidden"
        />

        {formData.portfolioImages.length === 0 ? (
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
                <p className="font-medium text-foreground">Click to upload portfolio photos</p>
                <p className="text-sm text-muted-foreground">PNG, JPG up to 10MB each</p>
              </div>
            </div>
          </button>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {formData.portfolioImages.map((photo, index) => (
                <div
                  key={index}
                  className="relative aspect-square rounded-lg border border-border overflow-hidden bg-muted group"
                >
                  <img
                    src={URL.createObjectURL(photo)}
                    alt={`Portfolio ${index + 1}`}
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

            {formData.portfolioImages.length < 10 && (
              <Button
                type="button"
                variant="outline"
                onClick={() => fileInputRef.current?.click()}
                className="w-full"
              >
                <ImageIcon className="w-4 h-4 mr-2" />
                Add More Photos ({formData.portfolioImages.length}/10)
              </Button>
            )}
          </div>
        )}
      </div>

      <div className="bg-accent/50 border border-border rounded-lg p-4">
        <p className="text-sm text-muted-foreground">
          <strong className="text-foreground">Portfolio tips:</strong><br />
          • Show before and after transformations<br />
          • Include various styles (braids, twists, natural, etc.)<br />
          • Highlight different hair textures you work with<br />
          • Use good lighting and clear angles<br />
          • Feature happy clients (with permission)
        </p>
      </div>
    </div>
  );
};
