import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, DollarSign } from "lucide-react";

interface Service {
  id: string;
  name: string;
  description: string | null;
  price: number;
  duration_minutes: number | null;
  hair_textures: string[] | null;
}

interface ServicesListProps {
  services: Service[];
}

export const ServicesList = ({ services }: ServicesListProps) => {
  return (
    <div className="space-y-4">
      {services.map((service) => (
        <Card key={service.id} className="p-4 hover:shadow-soft transition-shadow">
          <div className="flex justify-between items-start mb-2">
            <div className="flex-1">
              <h3 className="font-semibold text-lg text-foreground mb-1">
                {service.name}
              </h3>
              {service.description && (
                <p className="text-sm text-muted-foreground mb-3">
                  {service.description}
                </p>
              )}
            </div>
            <div className="text-right ml-4">
              <div className="flex items-center gap-1 text-primary font-bold text-xl">
                <DollarSign className="w-5 h-5" />
                {service.price}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {service.duration_minutes && (
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span>{service.duration_minutes} mins</span>
              </div>
            )}

            {service.hair_textures && service.hair_textures.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {service.hair_textures.slice(0, 4).map((texture) => (
                  <Badge key={texture} variant="outline" className="text-xs">
                    {texture}
                  </Badge>
                ))}
                {service.hair_textures.length > 4 && (
                  <Badge variant="outline" className="text-xs">
                    +{service.hair_textures.length - 4}
                  </Badge>
                )}
              </div>
            )}
          </div>
        </Card>
      ))}
    </div>
  );
};
