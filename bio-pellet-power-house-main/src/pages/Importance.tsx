import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { 
  Globe, 
  Leaf, 
  TrendingDown, 
  Recycle, 
  Factory, 
  Heart,
  AlertTriangle,
  CheckCircle,
  BarChart3,
  TreePine
} from "lucide-react";

const Importance = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-hero text-primary-foreground py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
              Why Biofuels Matter
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90 animate-slide-up">
              Understanding the critical role of biofuels in combating climate change and creating a sustainable future
            </p>
          </div>
        </section>

        {/* Environmental Crisis */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">The Environmental Crisis</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Our planet faces unprecedented challenges that demand immediate action
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="shadow-medium border-l-4 border-l-destructive">
                <CardContent className="p-6 text-center">
                  <AlertTriangle className="h-12 w-12 text-destructive mx-auto mb-4" />
                  <div className="text-2xl font-bold text-destructive mb-2">421 ppm</div>
                  <p className="text-sm text-muted-foreground">Current atmospheric CO₂ levels</p>
                </CardContent>
              </Card>

              <Card className="shadow-medium border-l-4 border-l-warning">
                <CardContent className="p-6 text-center">
                  <TrendingDown className="h-12 w-12 text-warning mx-auto mb-4" />
                  <div className="text-2xl font-bold text-warning mb-2">1.5°C</div>
                  <p className="text-sm text-muted-foreground">Global temperature increase target</p>
                </CardContent>
              </Card>

              <Card className="shadow-medium border-l-4 border-l-destructive">
                <CardContent className="p-6 text-center">
                  <Factory className="h-12 w-12 text-destructive mx-auto mb-4" />
                  <div className="text-2xl font-bold text-destructive mb-2">25%</div>
                  <p className="text-sm text-muted-foreground">Energy sector emissions</p>
                </CardContent>
              </Card>

              <Card className="shadow-medium border-l-4 border-l-primary">
                <CardContent className="p-6 text-center">
                  <Globe className="h-12 w-12 text-primary mx-auto mb-4" />
                  <div className="text-2xl font-bold text-primary mb-2">2030</div>
                  <p className="text-sm text-muted-foreground">Critical action deadline</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Why Biofuels Are Essential */}
        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                  The Biofuel Solution
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Biofuels represent one of the most promising pathways to decarbonize our energy systems. 
                  Unlike fossil fuels, biofuels are derived from organic matter that absorbs CO₂ during growth, 
                  creating a carbon-neutral or even carbon-negative energy cycle.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Bio-pellets, in particular, offer an immediate and scalable solution for industries 
                  looking to reduce their carbon footprint without compromising on energy efficiency or cost-effectiveness.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-6 w-6 text-success" />
                    <span>Immediate CO₂ reduction of up to 80%</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-6 w-6 text-success" />
                    <span>Cost-effective transition from coal</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-6 w-6 text-success" />
                    <span>Scalable for industrial applications</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-6 w-6 text-success" />
                    <span>Compatible with existing infrastructure</span>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-card p-8 rounded-lg shadow-medium">
                <h3 className="text-2xl font-bold mb-6 text-center">Impact Statistics</h3>
                <div className="space-y-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold text-success mb-2">80%</div>
                    <div className="text-muted-foreground">CO₂ Reduction vs Coal</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-primary mb-2">100%</div>
                    <div className="text-muted-foreground">Renewable Resource</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-accent mb-2">30%</div>
                    <div className="text-muted-foreground">Cost Savings</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Environmental Benefits */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Environmental Benefits</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                How bio-pellets are helping to heal our planet
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="shadow-medium hover:shadow-strong transition-shadow">
                <CardHeader>
                  <TrendingDown className="h-12 w-12 text-success mb-2" />
                  <CardTitle>Carbon Reduction</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Bio-pellets significantly reduce greenhouse gas emissions by replacing fossil fuels 
                    with carbon-neutral energy sources.
                  </p>
                  <div className="bg-success/10 p-3 rounded">
                    <div className="text-2xl font-bold text-success">-80%</div>
                    <div className="text-sm text-success">CO₂ emissions reduction</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-medium hover:shadow-strong transition-shadow">
                <CardHeader>
                  <Leaf className="h-12 w-12 text-primary mb-2" />
                  <CardTitle>Air Quality</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Cleaner combustion with virtually no sulfur emissions and minimal particulate matter 
                    improves local air quality.
                  </p>
                  <div className="bg-primary/10 p-3 rounded">
                    <div className="text-2xl font-bold text-primary">Near 0</div>
                    <div className="text-sm text-primary">Sulfur emissions</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-medium hover:shadow-strong transition-shadow">
                <CardHeader>
                  <Recycle className="h-12 w-12 text-accent mb-2" />
                  <CardTitle>Waste Reduction</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Bio-pellets are made from agricultural and forestry waste, turning potential 
                    environmental problems into energy solutions.
                  </p>
                  <div className="bg-accent/10 p-3 rounded">
                    <div className="text-2xl font-bold text-accent">100%</div>
                    <div className="text-sm text-accent">Waste utilization</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-medium hover:shadow-strong transition-shadow">
                <CardHeader>
                  <TreePine className="h-12 w-12 text-success mb-2" />
                  <CardTitle>Forest Health</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Sustainable forestry practices for bio-pellet production help maintain 
                    healthy forests and biodiversity.
                  </p>
                  <div className="bg-success/10 p-3 rounded">
                    <div className="text-2xl font-bold text-success">+</div>
                    <div className="text-sm text-success">Forest regeneration</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-medium hover:shadow-strong transition-shadow">
                <CardHeader>
                  <Heart className="h-12 w-12 text-primary mb-2" />
                  <CardTitle>Public Health</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    Reduced air pollution from bio-pellets leads to fewer respiratory diseases 
                    and improved community health.
                  </p>
                  <div className="bg-primary/10 p-3 rounded">
                    <div className="text-2xl font-bold text-primary">Better</div>
                    <div className="text-sm text-primary">Air quality</div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-medium hover:shadow-strong transition-shadow">
                <CardHeader>
                  <BarChart3 className="h-12 w-12 text-accent mb-2" />
                  <CardTitle>Economic Growth</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">
                    The biofuel industry creates jobs in rural areas and reduces dependence 
                    on fossil fuel imports.
                  </p>
                  <div className="bg-accent/10 p-3 rounded">
                    <div className="text-2xl font-bold text-accent">+Jobs</div>
                    <div className="text-sm text-accent">Rural employment</div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Global Impact */}
        <section className="py-20 bg-gradient-card">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Global Impact</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                How widespread adoption of biofuels can change the world
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="shadow-medium">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Globe className="h-6 w-6 text-primary" />
                    <span>Climate Goals</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    Biofuels are essential for meeting international climate commitments and 
                    limiting global warming to 1.5°C as outlined in the Paris Agreement.
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">2030</div>
                      <div className="text-sm text-muted-foreground">Net-zero target</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-success">50%</div>
                      <div className="text-sm text-muted-foreground">Emission reduction</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-medium">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Factory className="h-6 w-6 text-primary" />
                    <span>Industry Transformation</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">
                    Industries worldwide are transitioning to biofuels to reduce their carbon 
                    footprint and meet sustainability goals while maintaining competitiveness.
                  </p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-accent">500+</div>
                      <div className="text-sm text-muted-foreground">Companies switched</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-primary">$2B</div>
                      <div className="text-sm text-muted-foreground">Market value</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Urgency Section */}
        <section className="py-20 bg-destructive/5 border-l-4 border-l-destructive">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-4xl mx-auto">
              <AlertTriangle className="h-16 w-16 text-destructive mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-destructive">
                The Time for Action is Now
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Scientists warn that we have less than a decade to significantly reduce greenhouse gas emissions 
                to avoid catastrophic climate change. Every ton of coal replaced with bio-pellets is a step 
                toward a sustainable future. The transition to biofuels isn't just an environmental necessity—
                it's an economic opportunity that can't be ignored.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-destructive mb-2">10 Years</div>
                  <div className="text-muted-foreground">Critical window for action</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">Every Day</div>
                  <div className="text-muted-foreground">Counts toward our future</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-success mb-2">You</div>
                  <div className="text-muted-foreground">Can make a difference</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Join the Clean Energy Revolution
            </h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Make the switch to bio-pellets today and be part of the solution. 
              Together, we can create a cleaner, healthier planet for future generations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="eco" size="lg" asChild>
                <Link to="/products">Explore Bio-Pellets</Link>
              </Button>
              <Button variant="outline" size="lg" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
                <Link to="/contact">Get Started Today</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Importance;