import { Link } from "react-router-dom";
import logo from "@/assets/hairconnect-logo.png";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookOpen, Sparkles, Heart, Droplets, Wind, Shield } from "lucide-react";
import { HairCareChat } from "@/components/education/HairCareChat";
import { Helmet } from "react-helmet";

const HairEducation = () => {
  return (
    <>
      <Helmet>
        <title>Natural Hair Care Education for Black & Mixed Girls | HairConnect</title>
        <meta 
          name="description" 
          content="Expert natural hair care tips, tutorials, and guidance for Black and mixed-race children. Learn about hair types 2A-4C, protective styling, detangling, and healthy hair routines." 
        />
        <meta 
          name="keywords" 
          content="natural hair care, Black girl hair, mixed race hair, 4C hair care, protective styles, kids hair care, curly hair, coily hair, textured hair" 
        />
        <link rel="canonical" href="https://yoursite.com/education" />
        <meta property="og:title" content="Natural Hair Care Education for Black & Mixed Girls" />
        <meta property="og:description" content="Expert natural hair care tips and guidance for children with textured hair." />
        <meta property="og:type" content="website" />
      </Helmet>

      <div className="min-h-screen bg-gradient-subtle">
        {/* Header */}
        <header className="border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-10">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <img src={logo} alt="HairConnect" className="h-12 w-12" />
              <span className="text-xl font-bold bg-gradient-warm bg-clip-text text-transparent">
                HairConnect
              </span>
            </Link>
            <nav className="flex gap-4">
              <Link to="/search">
                <Button variant="ghost">Find Stylists</Button>
              </Link>
              <Link to="/login">
                <Button variant="outline">Login</Button>
              </Link>
            </nav>
          </div>
        </header>

        <main className="container mx-auto px-4 py-12 max-w-6xl">
          {/* Hero Section */}
          <section className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-2 rounded-full mb-6">
              <BookOpen className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium text-primary">Free Hair Care Education</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Natural Hair Care for Black & Mixed Girls
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Expert guidance, tips, and tutorials for caring for textured, curly, and coily hair. 
              Learn from professionals and build healthy hair habits.
            </p>
          </section>

          {/* Hair Type Guide */}
          <section className="mb-16">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-2">
                  <Sparkles className="h-6 w-6 text-primary" />
                  Understanding Hair Types
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="type2" className="w-full">
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="type2">Type 2 (Wavy)</TabsTrigger>
                    <TabsTrigger value="type3">Type 3 (Curly)</TabsTrigger>
                    <TabsTrigger value="type4">Type 4 (Coily)</TabsTrigger>
                    <TabsTrigger value="mixed">Mixed</TabsTrigger>
                  </TabsList>

                  <TabsContent value="type2" className="space-y-4">
                    <div className="grid md:grid-cols-3 gap-4">
                      <Card>
                        <CardHeader>
                          <Badge variant="secondary">2A</Badge>
                          <CardTitle className="text-lg">Fine Waves</CardTitle>
                        </CardHeader>
                        <CardContent className="text-sm">
                          <p className="mb-2">Loose S-shaped waves. Fine texture, tends to be straight when wet.</p>
                          <p className="font-semibold mb-1">Best practices:</p>
                          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                            <li>Use lightweight products</li>
                            <li>Avoid heavy oils</li>
                            <li>Scrunch to enhance waves</li>
                          </ul>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardHeader>
                          <Badge variant="secondary">2B</Badge>
                          <CardTitle className="text-lg">Medium Waves</CardTitle>
                        </CardHeader>
                        <CardContent className="text-sm">
                          <p className="mb-2">More defined S-waves with some volume. Medium texture.</p>
                          <p className="font-semibold mb-1">Best practices:</p>
                          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                            <li>Layer products for definition</li>
                            <li>Use curl cream and gel</li>
                            <li>Diffuse on low heat</li>
                          </ul>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardHeader>
                          <Badge variant="secondary">2C</Badge>
                          <CardTitle className="text-lg">Coarse Waves</CardTitle>
                        </CardHeader>
                        <CardContent className="text-sm">
                          <p className="mb-2">Well-defined S-waves with frizz. Coarse texture.</p>
                          <p className="font-semibold mb-1">Best practices:</p>
                          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                            <li>Deep condition weekly</li>
                            <li>Use anti-frizz serums</li>
                            <li>Plop to enhance pattern</li>
                          </ul>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>

                  <TabsContent value="type3" className="space-y-4">
                    <div className="grid md:grid-cols-3 gap-4">
                      <Card>
                        <CardHeader>
                          <Badge variant="secondary">3A</Badge>
                          <CardTitle className="text-lg">Loose Curls</CardTitle>
                        </CardHeader>
                        <CardContent className="text-sm">
                          <p className="mb-2">Large, loose spiral curls. Shiny with good definition.</p>
                          <p className="font-semibold mb-1">Best practices:</p>
                          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                            <li>Moisturize regularly</li>
                            <li>Use leave-in conditioner</li>
                            <li>Finger coil for definition</li>
                          </ul>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardHeader>
                          <Badge variant="secondary">3B</Badge>
                          <CardTitle className="text-lg">Tight Curls</CardTitle>
                        </CardHeader>
                        <CardContent className="text-sm">
                          <p className="mb-2">Springy ringlets. Prone to dryness and frizz.</p>
                          <p className="font-semibold mb-1">Best practices:</p>
                          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                            <li>Deep condition weekly</li>
                            <li>Use curl defining cream</li>
                            <li>Refresh with water spray</li>
                          </ul>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardHeader>
                          <Badge variant="secondary">3C</Badge>
                          <CardTitle className="text-lg">Corkscrew Curls</CardTitle>
                        </CardHeader>
                        <CardContent className="text-sm">
                          <p className="mb-2">Tight corkscrew curls. Dense with lots of volume.</p>
                          <p className="font-semibold mb-1">Best practices:</p>
                          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                            <li>LOC method for moisture</li>
                            <li>Detangle with care</li>
                            <li>Twist-outs for stretch</li>
                          </ul>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>

                  <TabsContent value="type4" className="space-y-4">
                    <div className="grid md:grid-cols-3 gap-4">
                      <Card>
                        <CardHeader>
                          <Badge variant="secondary">4A</Badge>
                          <CardTitle className="text-lg">Coily S-Pattern</CardTitle>
                        </CardHeader>
                        <CardContent className="text-sm">
                          <p className="mb-2">Tight S-shaped coils. Retains moisture better than 4B/4C.</p>
                          <p className="font-semibold mb-1">Best practices:</p>
                          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                            <li>Protective styles often</li>
                            <li>Seal with butters/oils</li>
                            <li>Avoid heat damage</li>
                          </ul>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardHeader>
                          <Badge variant="secondary">4B</Badge>
                          <CardTitle className="text-lg">Z-Pattern Coils</CardTitle>
                        </CardHeader>
                        <CardContent className="text-sm">
                          <p className="mb-2">Sharp angles, Z-pattern. High shrinkage, very fragile.</p>
                          <p className="font-semibold mb-1">Best practices:</p>
                          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                            <li>Gentle detangling only</li>
                            <li>Keep ends trimmed</li>
                            <li>Low manipulation styles</li>
                          </ul>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardHeader>
                          <Badge variant="secondary">4C</Badge>
                          <CardTitle className="text-lg">Tight Coils</CardTitle>
                        </CardHeader>
                        <CardContent className="text-sm">
                          <p className="mb-2">Tightly coiled, no defined pattern. Maximum shrinkage.</p>
                          <p className="font-semibold mb-1">Best practices:</p>
                          <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                            <li>Moisture, moisture, moisture</li>
                            <li>Protective styling essential</li>
                            <li>Avoid manipulation</li>
                          </ul>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>

                  <TabsContent value="mixed" className="space-y-4">
                    <Card>
                      <CardContent className="pt-6">
                        <h3 className="font-semibold text-lg mb-4">Multiple Textures on One Head</h3>
                        <p className="text-muted-foreground mb-4">
                          Many children have multiple hair textures across different sections of their head. 
                          This is completely normal and requires a tailored approach.
                        </p>
                        <div className="space-y-3">
                          <div>
                            <p className="font-semibold mb-1">Identify Each Section:</p>
                            <p className="text-sm text-muted-foreground">
                              Front may be 3B while back is 4A. Crown might be looser than sides.
                            </p>
                          </div>
                          <div>
                            <p className="font-semibold mb-1">Section-Specific Products:</p>
                            <p className="text-sm text-muted-foreground">
                              Use lighter products on looser textures, heavier creams on tighter coils.
                            </p>
                          </div>
                          <div>
                            <p className="font-semibold mb-1">Styling Approach:</p>
                            <p className="text-sm text-muted-foreground">
                              Work in sections, applying techniques that suit each texture zone.
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </section>

          {/* Essential Hair Care Practices */}
          <section className="mb-16">
            <h2 className="text-3xl font-bold mb-8 text-center">Essential Hair Care Practices</h2>
            <div className="grid md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <Droplets className="h-8 w-8 text-primary mb-2" />
                  <CardTitle>Moisture is Key</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    Textured hair naturally produces less oil from the scalp, making moisture critical.
                  </p>
                  <div>
                    <p className="font-semibold text-sm mb-1">Daily Routine:</p>
                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                      <li>Spray with water or leave-in</li>
                      <li>Apply light oil to seal</li>
                      <li>Focus on ends and dry areas</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-sm mb-1">Weekly Deep Conditioning:</p>
                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                      <li>Use heat cap or steamer</li>
                      <li>Leave on 20-30 minutes</li>
                      <li>Protein treatment monthly</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <Wind className="h-8 w-8 text-primary mb-2" />
                  <CardTitle>Gentle Detangling</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    Proper detangling prevents breakage and makes styling easier.
                  </p>
                  <div>
                    <p className="font-semibold text-sm mb-1">Best Practices:</p>
                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                      <li>Always detangle on wet hair</li>
                      <li>Use wide-tooth comb or fingers</li>
                      <li>Work from ends to roots</li>
                      <li>Be patient and gentle</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-sm mb-1">Tools & Products:</p>
                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                      <li>Detangling brush (Denman, Tangle Teezer)</li>
                      <li>Slippery conditioner</li>
                      <li>Sectioning clips</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <Shield className="h-8 w-8 text-primary mb-2" />
                  <CardTitle>Protective Styling</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    Low-manipulation styles protect ends and promote length retention.
                  </p>
                  <div>
                    <p className="font-semibold text-sm mb-1">Popular Styles:</p>
                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                      <li>Braids (box, cornrows)</li>
                      <li>Twists (two-strand, flat)</li>
                      <li>Bantu knots</li>
                      <li>Puffs and updos</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold text-sm mb-1">Important Tips:</p>
                    <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                      <li>Don't braid too tight</li>
                      <li>Refresh every 2-3 weeks</li>
                      <li>Keep scalp moisturized</li>
                      <li>Give hair breaks between styles</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          {/* Product Guidance */}
          <section className="mb-16">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl flex items-center gap-2">
                  <Heart className="h-6 w-6 text-primary" />
                  Product Ingredients to Look For & Avoid
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="font-semibold text-lg mb-4 text-green-600">✓ Good Ingredients</h3>
                    <div className="space-y-3">
                      <div>
                        <p className="font-semibold text-sm">Natural Oils:</p>
                        <p className="text-sm text-muted-foreground">Coconut, jojoba, argan, olive, castor oil</p>
                      </div>
                      <div>
                        <p className="font-semibold text-sm">Butters:</p>
                        <p className="text-sm text-muted-foreground">Shea butter, mango butter, cocoa butter</p>
                      </div>
                      <div>
                        <p className="font-semibold text-sm">Moisturizers:</p>
                        <p className="text-sm text-muted-foreground">Glycerin, aloe vera, honey</p>
                      </div>
                      <div>
                        <p className="font-semibold text-sm">Proteins:</p>
                        <p className="text-sm text-muted-foreground">Keratin, silk amino acids (use sparingly)</p>
                      </div>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-4 text-red-600">✗ Avoid These</h3>
                    <div className="space-y-3">
                      <div>
                        <p className="font-semibold text-sm">Harsh Sulfates:</p>
                        <p className="text-sm text-muted-foreground">SLS, SLES (strip natural oils)</p>
                      </div>
                      <div>
                        <p className="font-semibold text-sm">Drying Alcohols:</p>
                        <p className="text-sm text-muted-foreground">SD alcohol, denatured alcohol</p>
                      </div>
                      <div>
                        <p className="font-semibold text-sm">Silicones:</p>
                        <p className="text-sm text-muted-foreground">Dimethicone (causes buildup)</p>
                      </div>
                      <div>
                        <p className="font-semibold text-sm">Mineral Oil & Petroleum:</p>
                        <p className="text-sm text-muted-foreground">Clogs pores, prevents moisture</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>

          {/* AI Chat Section */}
          <section className="mb-16">
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Ask Our Hair Care Expert</CardTitle>
                <p className="text-muted-foreground">
                  Get instant answers to your hair care questions from our AI-powered expert assistant
                </p>
              </CardHeader>
              <CardContent>
                <HairCareChat />
              </CardContent>
            </Card>
          </section>

          {/* CTA Section */}
          <section className="text-center bg-gradient-warm p-12 rounded-lg">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Find the Perfect Stylist?
            </h2>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              Connect with experienced stylists who specialize in natural, textured hair care for children
            </p>
            <Link to="/search">
              <Button size="lg" variant="secondary">
                Find Stylists Near You
              </Button>
            </Link>
          </section>
        </main>
      </div>
    </>
  );
};

export default HairEducation;
