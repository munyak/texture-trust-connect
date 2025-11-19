import { Star } from "lucide-react";

interface ReviewsListProps {
  stylistId: string;
  reviewCount: number;
}

export const ReviewsList = ({ stylistId, reviewCount }: ReviewsListProps) => {
  // Placeholder until reviews system is built
  if (reviewCount === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
          <Star className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="font-semibold text-foreground mb-2">No reviews yet</h3>
        <p className="text-muted-foreground">
          Be the first to book and leave a review for this stylist!
        </p>
      </div>
    );
  }

  return (
    <div className="text-center py-12">
      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
        <Star className="w-8 h-8 text-primary fill-primary" />
      </div>
      <h3 className="font-semibold text-foreground mb-2">
        {reviewCount} {reviewCount === 1 ? "Review" : "Reviews"}
      </h3>
      <p className="text-muted-foreground">
        Reviews system coming soon! This stylist has {reviewCount} verified booking{reviewCount !== 1 ? 's' : ''}.
      </p>
    </div>
  );
};
