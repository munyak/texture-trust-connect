import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { HairTexture } from "@/pages/SearchStylists";

interface FilterPanelProps {
  filters: {
    hairTextures: HairTexture[];
    maxPrice?: number;
    travelRadius?: number;
    inHomeService?: boolean;
    verified?: boolean;
    minRating?: number;
  };
  onFiltersChange: (filters: any) => void;
}

const hairTextureOptions: { value: HairTexture; label: string }[] = [
  { value: "2a", label: "2A - Loose Waves" },
  { value: "2b", label: "2B - Defined Waves" },
  { value: "2c", label: "2C - Loose Curls" },
  { value: "3a", label: "3A - Loose Spirals" },
  { value: "3b", label: "3B - Defined Curls" },
  { value: "3c", label: "3C - Tight Curls" },
  { value: "4a", label: "4A - Coily S-Pattern" },
  { value: "4b", label: "4B - Z-Pattern Coils" },
  { value: "4c", label: "4C - Tight Coils" },
  { value: "mixed", label: "Mixed Textures" },
];

export const FilterPanel = ({ filters, onFiltersChange }: FilterPanelProps) => {
  const toggleHairTexture = (texture: HairTexture) => {
    const newTextures = filters.hairTextures.includes(texture)
      ? filters.hairTextures.filter((t) => t !== texture)
      : [...filters.hairTextures, texture];
    onFiltersChange({ ...filters, hairTextures: newTextures });
  };

  return (
    <div className="space-y-6 py-4">
      <div>
        <h3 className="font-semibold mb-4 text-foreground">Hair Texture</h3>
        <div className="space-y-3">
          {hairTextureOptions.map((option) => (
            <div key={option.value} className="flex items-center space-x-2">
              <Checkbox
                id={option.value}
                checked={filters.hairTextures.includes(option.value)}
                onCheckedChange={() => toggleHairTexture(option.value)}
              />
              <Label
                htmlFor={option.value}
                className="text-sm font-normal cursor-pointer"
              >
                {option.label}
              </Label>
            </div>
          ))}
        </div>
      </div>

      <div>
        <Label className="mb-4 block">
          Max Price: ${filters.maxPrice || 200}
        </Label>
        <Slider
          value={[filters.maxPrice || 200]}
          onValueChange={(value) =>
            onFiltersChange({ ...filters, maxPrice: value[0] })
          }
          max={500}
          min={50}
          step={10}
          className="mt-2"
        />
      </div>

      <div>
        <Label className="mb-4 block">
          Min Rating: {filters.minRating || 0} stars
        </Label>
        <Slider
          value={[filters.minRating || 0]}
          onValueChange={(value) =>
            onFiltersChange({ ...filters, minRating: value[0] })
          }
          max={5}
          min={0}
          step={0.5}
          className="mt-2"
        />
      </div>

      <div className="flex items-center justify-between">
        <Label htmlFor="in-home">In-home service</Label>
        <Switch
          id="in-home"
          checked={filters.inHomeService || false}
          onCheckedChange={(checked) =>
            onFiltersChange({ ...filters, inHomeService: checked })
          }
        />
      </div>

      <div className="flex items-center justify-between">
        <Label htmlFor="verified">Verified only</Label>
        <Switch
          id="verified"
          checked={filters.verified || false}
          onCheckedChange={(checked) =>
            onFiltersChange({ ...filters, verified: checked })
          }
        />
      </div>
    </div>
  );
};
