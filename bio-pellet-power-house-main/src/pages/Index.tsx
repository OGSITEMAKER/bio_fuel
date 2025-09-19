import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { 
  Leaf, 
  Zap, 
  DollarSign, 
  Shield, 
  ArrowRight,
  CheckCircle,
  TrendingUp,
  Globe,
  Star,
  Users
} from "lucide-react";
import heroImage from "@/assets/hero-bio-pellets.jpg";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main>
        {/* Hero Section */}
        <section className="relative bg-gradient-hero text-primary-foreground py-20 lg:py-32 overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <img 
              src={heroImage} 
              alt="Bio-pellets sustainable energy" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="relative container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <Badge variant="secondary" className="mb-6 text-primary bg-primary-foreground/90 animate-scale-in">
                🌱 Sustainable Energy Solution
              </Badge>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in">
                Bio-Pellets: Powering Tomorrow with 
                <span className="bg-gradient-eco bg-clip-text text-transparent"> Clean Energy</span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 opacity-90 leading-relaxed animate-slide-up">
                Replace coal with our premium bio-pellets and reduce your carbon footprint by 80% 
                while saving 30-40% on energy costs. The future of sustainable energy is here.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
                <Button variant="eco" size="lg" asChild className="shadow-strong">
                  <Link to="/products">
                    Explore Bio-Pellets <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
                  <Link to="/contact">Get Custom Quote</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Company Mission */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Leading the Clean Energy Revolution
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                At BioPellets Pro, we're committed to providing sustainable, cost-effective alternatives to coal. 
                Our premium bio-pellets help industries transition to renewable energy while maintaining 
                operational efficiency and reducing environmental impact.
              </p>
            </div>
          </div>
        </section>

        {/* Why Choose Bio-Pellets Over Coal */}
        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Why Choose Bio-Pellets Over Coal?
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Discover the superior benefits of bio-pellets for your business and the environment
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="shadow-medium hover:shadow-strong transition-all duration-300 hover:scale-105">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Leaf className="h-8 w-8 text-success" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Eco-Friendly</h3>
                  <p className="text-muted-foreground">
                    80% lower CO₂ emissions compared to coal, making it carbon neutral
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-medium hover:shadow-strong transition-all duration-300 hover:scale-105">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <DollarSign className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Cost-Effective</h3>
                  <p className="text-muted-foreground">
                    Save 30-40% on energy costs with stable pricing and efficient burning
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-medium hover:shadow-strong transition-all duration-300 hover:scale-105">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Zap className="h-8 w-8 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">High Energy</h3>
                  <p className="text-muted-foreground">
                    Superior calorific value of 4,200+ kcal/kg with consistent energy output
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-medium hover:shadow-strong transition-all duration-300 hover:scale-105">
                <CardContent className="p-6 text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Shield className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Clean Burning</h3>
                  <p className="text-muted-foreground">
                    Minimal ash production and near-zero sulfur emissions for cleaner air
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Key Benefits */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold">
                  The Smart Choice for Sustainable Energy
                </h2>
                <p className="text-lg text-muted-foreground">
                  Bio-pellets offer a perfect balance of environmental responsibility and economic efficiency. 
                  Made from renewable biomass, they provide reliable energy while helping you meet 
                  sustainability goals and reduce operational costs.
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-6 w-6 text-success" />
                    <span className="text-lg">100% renewable and sustainable</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-6 w-6 text-success" />
                    <span className="text-lg">Compatible with existing coal equipment</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-6 w-6 text-success" />
                    <span className="text-lg">Consistent quality and energy density</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-6 w-6 text-success" />
                    <span className="text-lg">Reduced storage and handling costs</span>
                  </div>
                </div>

                <Button variant="hero" size="lg" asChild>
                  <Link to="/importance">
                    Learn Why Biofuels Matter <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>

              <div className="bg-gradient-card p-8 rounded-lg shadow-medium">
                <h3 className="text-2xl font-bold mb-6 text-center">Performance Comparison</h3>
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">CO₂ Emissions</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-success">-80%</span>
                      <TrendingUp className="h-5 w-5 text-success rotate-180" />
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Energy Costs</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-primary">-40%</span>
                      <TrendingUp className="h-5 w-5 text-primary rotate-180" />
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Ash Content</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-accent">≤3%</span>
                      <CheckCircle className="h-5 w-5 text-accent" />
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Renewable</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-bold text-success">100%</span>
                      <CheckCircle className="h-5 w-5 text-success" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Social Proof */}
        <section className="py-20 bg-gradient-card">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Trusted by Industry Leaders
              </h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Join hundreds of companies making the switch to sustainable energy
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <Card className="shadow-medium">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl font-bold text-primary mb-2">500+</div>
                  <div className="text-muted-foreground">Happy Clients</div>
                </CardContent>
              </Card>

              <Card className="shadow-medium">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl font-bold text-success mb-2">1M+</div>
                  <div className="text-muted-foreground">Tons Delivered</div>
                </CardContent>
              </Card>

              <Card className="shadow-medium">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl font-bold text-accent mb-2">95%</div>
                  <div className="text-muted-foreground">Client Satisfaction</div>
                </CardContent>
              </Card>
            </div>

            {/* Testimonial */}
            <Card className="shadow-medium max-w-3xl mx-auto">
              <CardContent className="p-8 text-center">
                <div className="flex justify-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-warning fill-current" />
                  ))}
                </div>
                <p className="text-lg italic text-muted-foreground mb-4">
                  "Switching to BioPellets Pro's bio-pellets reduced our energy costs by 35% and 
                  helped us achieve our sustainability goals. The quality is exceptional and the 
                  support team is outstanding."
                </p>
                <div className="flex items-center justify-center space-x-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <div className="text-left">
                    <div className="font-semibold">Sarah Johnson</div>
                    <div className="text-sm text-muted-foreground">Sustainability Director, GreenTech Industries</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <Globe className="h-16 w-16 mx-auto mb-6 animate-scale-in" />
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Transform Your Energy Source?
            </h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Join the clean energy revolution today. Get a custom quote and discover how bio-pellets 
              can reduce your costs while protecting the environment.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="eco" size="lg" asChild>
                <Link to="/contact">Get Custom Quote</Link>
              </Button>
              <Button variant="outline" size="lg" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
                <Link to="/products">Learn More</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
