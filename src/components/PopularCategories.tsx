import { useNavigate } from "react-router-dom";
import { Card } from "./ui/card";
import { Sparkles, Users, Award, TrendingUp } from "lucide-react";

interface Category {
  id: string;
  name: string;
  description: string;
  icon: typeof Sparkles;
  hairTexture?: string;
  searchCount?: number;
}

const categories: Category[] = [
  {
    id: "protective-styles",
    name: "Protective Styles",
    description: "Braids, twists, and locs",
    icon: Award,
    searchCount: 2847,
  },
  {
    id: "type-4-hair",
    name: "Type 4 Hair Specialists",
    description: "Coily & kinky hair experts",
    icon: Users,
    hairTexture: "4",
    searchCount: 2134,
  },
  {
    id: "natural-hair",
    name: "Natural Hair Care",
    description: "Wash, condition & style",
    icon: Sparkles,
    searchCount: 1956,
  },
  {
    id: "type-3-hair",
    name: "Type 3 Hair Specialists",
    description: "Curly hair experts",
    icon: Users,
    hairTexture: "3",
    searchCount: 1823,
  },
  {
    id: "kids-styles",
    name: "Kids Styling",
    description: "Gentle care for children",
    icon: TrendingUp,
    searchCount: 1654,
  },
  {
    id: "texture-analysis",
    name: "Texture Consultation",
    description: "Hair analysis & care plans",
    icon: Sparkles,
    searchCount: 1432,
  },
];

export function PopularCategories() {
  const navigate = useNavigate();

  const handleCategoryClick = (category: Category) => {
    const params = new URLSearchParams();
    if (category.hairTexture) {
      params.set("texture", category.hairTexture);
    }
    navigate(`/search?${params.toString()}`);
  };

  return (
    <section className="py-16 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Popular Categories
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover the most searched hair services and specializations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Card
                key={category.id}
                className="p-6 cursor-pointer transition-all hover:shadow-lg hover:scale-105 hover:border-primary/50 bg-card"
                onClick={() => handleCategoryClick(category)}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-primary/10">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-1 text-lg">
                      {category.name}
                    </h3>
                    <p className="text-sm text-muted-foreground mb-3">
                      {category.description}
                    </p>
                    {category.searchCount && (
                      <p className="text-xs text-muted-foreground">
                        <TrendingUp className="w-3 h-3 inline mr-1" />
                        {category.searchCount.toLocaleString()} searches this month
                      </p>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
