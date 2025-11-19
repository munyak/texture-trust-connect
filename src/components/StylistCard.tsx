import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, MapPin, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface StylistCardProps {
  stylist: {
    id: string;
    bio: string | null;
    specializations: string[] | null;
    base_price: number | null;
    in_home_service: boolean | null;
    shop_address: string | null;
    verified: boolean | null;
    rating: number | null;
    review_count: number | null;
    profiles: {
      full_name: string | null;
      profile_image_url: string | null;
    } | null;
  };
}

export const StylistCard = ({ stylist }: StylistCardProps) => {
  const initials = stylist.profiles?.full_name
    ?.split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase() || "?";

  return (
    <Link to={`/stylist/${stylist.id}`}>
      <Card className="hover:shadow-medium transition-all duration-300 hover:-translate-y-1 cursor-pointer animate-fade-in">
        <CardContent className="p-6">
          <div className="flex items-start gap-4 mb-4">
            <Avatar className="w-16 h-16 ring-2 ring-primary/20">
              <AvatarImage src={stylist.profiles?.profile_image_url || ""} />
              <AvatarFallback className="bg-primary/10 text-primary">
                {initials}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold text-lg text-card-foreground truncate">
                  {stylist.profiles?.full_name}
                </h3>
                {stylist.verified && (
                  <div className="bg-success/10 rounded-full p-1">
                    <Check className="w-4 h-4 text-success" />
                  </div>
                )}
              </div>
              
              <div className="flex items-center gap-1 text-sm">
                <Star className="w-4 h-4 fill-primary text-primary" />
                <span className="font-medium text-foreground">
                  {stylist.rating?.toFixed(1) || "New"}
                </span>
                <span className="text-muted-foreground">
                  ({stylist.review_count || 0})
                </span>
              </div>
            </div>
          </div>

          {stylist.bio && (
            <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
              {stylist.bio}
            </p>
          )}

          {stylist.specializations && stylist.specializations.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {stylist.specializations.slice(0, 3).map((spec) => (
                <Badge key={spec} variant="secondary" className="text-xs">
                  {spec}
                </Badge>
              ))}
              {stylist.specializations.length > 3 && (
                <Badge variant="secondary" className="text-xs">
                  +{stylist.specializations.length - 3} more
                </Badge>
              )}
            </div>
          )}

          <div className="flex items-center justify-between pt-4 border-t border-border">
            <div className="flex items-center text-sm text-muted-foreground">
              <MapPin className="w-4 h-4 mr-1" />
              {stylist.in_home_service ? "In-home available" : "In-shop only"}
            </div>
            {stylist.base_price && (
              <p className="text-lg font-semibold text-primary">
                ${stylist.base_price}
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
};
