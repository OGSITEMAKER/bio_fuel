import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { 
  Leaf, 
  Zap, 
  DollarSign, 
  Shield, 
  Thermometer, 
  Gauge,
  CheckCircle,
  XCircle,
  Factory,
  Home,
  Building
} from "lucide-react";

const Products = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-hero text-primary-foreground py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
              Premium Bio-Pellets
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90 animate-slide-up">
              High-quality, sustainable energy solutions that outperform coal in every way
            </p>
          </div>
        </section>

        {/* Bio-Pellets Overview */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                  What Are Bio-Pellets?
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Bio-pellets are compressed organic materials, primarily made from agricultural residues, 
                  wood waste, and other biomass sources. These cylindrical pellets serve as a clean, 
                  renewable alternative to coal and other fossil fuels.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Our bio-pellets are manufactured using advanced compression technology that ensures 
                  consistent quality, optimal energy density, and minimal moisture content for 
                  maximum burning efficiency.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-5 w-5 text-success" />
                    <span className="text-sm">100% Natural</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-5 w-5 text-success" />
                    <span className="text-sm">Low Moisture</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-5 w-5 text-success" />
                    <span className="text-sm">High Energy</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-5 w-5 text-success" />
                    <span className="text-sm">Consistent Quality</span>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-card p-8 rounded-lg shadow-medium">
                <h3 className="text-2xl font-bold mb-6 text-center">Product Specifications</h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Diameter:</span>
                    <span className="font-semibold">6-8mm</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Length:</span>
                    <span className="font-semibold">15-25mm</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Moisture Content:</span>
                    <span className="font-semibold">≤ 8%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Ash Content:</span>
                    <span className="font-semibold">≤ 3%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Calorific Value:</span>
                    <span className="font-semibold">4,200+ kcal/kg</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Bulk Density:</span>
                    <span className="font-semibold">650+ kg/m³</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Key Advantages */}
        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Our Bio-Pellets?</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Superior performance and environmental benefits compared to traditional coal
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <Card className="shadow-medium hover:shadow-strong transition-shadow">
                <CardHeader>
                  <Leaf className="h-12 w-12 text-success mb-2" />
                  <CardTitle>Eco-Friendly</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Carbon neutral burning process with 80% lower CO₂ emissions compared to coal
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-medium hover:shadow-strong transition-shadow">
                <CardHeader>
                  <DollarSign className="h-12 w-12 text-primary mb-2" />
                  <CardTitle>Cost-Effective</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    30-40% cheaper than coal with stable pricing and reduced transportation costs
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-medium hover:shadow-strong transition-shadow">
                <CardHeader>
                  <Zap className="h-12 w-12 text-accent mb-2" />
                  <CardTitle>High Energy</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Superior calorific value with consistent energy output and efficient combustion
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-medium hover:shadow-strong transition-shadow">
                <CardHeader>
                  <Shield className="h-12 w-12 text-primary mb-2" />
                  <CardTitle>Clean Burning</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Minimal ash production and reduced sulfur emissions for cleaner air quality
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-medium hover:shadow-strong transition-shadow">
                <CardHeader>
                  <Thermometer className="h-12 w-12 text-warning mb-2" />
                  <CardTitle>Renewable</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Made from sustainable biomass sources that can be continuously replenished
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-medium hover:shadow-strong transition-shadow">
                <CardHeader>
                  <Gauge className="h-12 w-12 text-success mb-2" />
                  <CardTitle>Easy Storage</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Compact, uniform shape allows for efficient storage and automated feeding systems
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Bio-Pellets vs Coal Comparison */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Bio-Pellets vs Coal</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                See why bio-pellets are the superior choice for your energy needs
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse bg-card rounded-lg shadow-medium overflow-hidden">
                <thead>
                  <tr className="bg-primary text-primary-foreground">
                    <th className="p-4 text-left">Comparison Factor</th>
                    <th className="p-4 text-center">Bio-Pellets</th>
                    <th className="p-4 text-center">Coal</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border">
                    <td className="p-4 font-medium">CO₂ Emissions</td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center space-x-2">
                        <CheckCircle className="h-5 w-5 text-success" />
                        <span className="text-success">80% Lower</span>
                      </div>
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center space-x-2">
                        <XCircle className="h-5 w-5 text-destructive" />
                        <span className="text-destructive">High</span>
                      </div>
                    </td>
                  </tr>
                  <tr className="border-b border-border bg-muted/30">
                    <td className="p-4 font-medium">Cost per Unit</td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center space-x-2">
                        <CheckCircle className="h-5 w-5 text-success" />
                        <span className="text-success">30-40% Cheaper</span>
                      </div>
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center space-x-2">
                        <XCircle className="h-5 w-5 text-destructive" />
                        <span className="text-destructive">Expensive</span>
                      </div>
                    </td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="p-4 font-medium">Ash Content</td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center space-x-2">
                        <CheckCircle className="h-5 w-5 text-success" />
                        <span className="text-success">≤ 3%</span>
                      </div>
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center space-x-2">
                        <XCircle className="h-5 w-5 text-destructive" />
                        <span className="text-destructive">15-20%</span>
                      </div>
                    </td>
                  </tr>
                  <tr className="border-b border-border bg-muted/30">
                    <td className="p-4 font-medium">Sulfur Content</td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center space-x-2">
                        <CheckCircle className="h-5 w-5 text-success" />
                        <span className="text-success">Near Zero</span>
                      </div>
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center space-x-2">
                        <XCircle className="h-5 w-5 text-destructive" />
                        <span className="text-destructive">2-5%</span>
                      </div>
                    </td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="p-4 font-medium">Renewable</td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center space-x-2">
                        <CheckCircle className="h-5 w-5 text-success" />
                        <span className="text-success">100% Renewable</span>
                      </div>
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center space-x-2">
                        <XCircle className="h-5 w-5 text-destructive" />
                        <span className="text-destructive">Fossil Fuel</span>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Applications */}
        <section className="py-20 bg-gradient-card">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Applications</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Versatile energy solutions for various industries and applications
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="shadow-medium hover:shadow-strong transition-shadow">
                <CardContent className="p-6 text-center">
                  <Factory className="h-16 w-16 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Industrial</h3>
                  <p className="text-muted-foreground">
                    Power generation, steam production, and industrial heating applications
                  </p>
                  <Badge variant="secondary" className="mt-2">Most Popular</Badge>
                </CardContent>
              </Card>

              <Card className="shadow-medium hover:shadow-strong transition-shadow">
                <CardContent className="p-6 text-center">
                  <Building className="h-16 w-16 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Commercial</h3>
                  <p className="text-muted-foreground">
                    Office buildings, hotels, restaurants, and commercial heating systems
                  </p>
                  <Badge variant="outline" className="mt-2">Growing Demand</Badge>
                </CardContent>
              </Card>

              <Card className="shadow-medium hover:shadow-strong transition-shadow">
                <CardContent className="p-6 text-center">
                  <Home className="h-16 w-16 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Residential</h3>
                  <p className="text-muted-foreground">
                    Home heating, pellet stoves, and residential boiler systems
                  </p>
                  <Badge variant="outline" className="mt-2">Eco-Friendly</Badge>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Make the Switch?
            </h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Contact us today for a custom quote and discover how bio-pellets can 
              reduce your energy costs while protecting the environment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="eco" size="lg" asChild>
                <Link to="/contact">Get Quote</Link>
              </Button>
              <Button variant="outline" size="lg" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
                <Link to="/importance">Learn Why Biofuel</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Products;