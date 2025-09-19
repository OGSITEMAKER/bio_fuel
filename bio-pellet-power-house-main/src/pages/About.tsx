import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { Leaf, Target, Eye, Users, Award, Recycle } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-hero text-primary-foreground py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
              About BioPellets Pro
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90 animate-slide-up">
              Leading the sustainable energy revolution with innovative bio-pellet solutions
            </p>
          </div>
        </section>

        {/* Company Story */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground">Our Story</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Founded with a vision to combat climate change and reduce dependency on fossil fuels, 
                  BioPellets Pro has been at the forefront of sustainable energy solutions for over a decade.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  We recognized the urgent need for cleaner alternatives to coal and developed high-quality 
                  bio-pellets that not only reduce carbon emissions but also provide cost-effective energy 
                  solutions for industries worldwide.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Our commitment to innovation and sustainability has made us a trusted partner for 
                  companies looking to transition to renewable energy sources while maintaining 
                  operational efficiency.
                </p>
              </div>
              <div className="bg-gradient-card p-8 rounded-lg shadow-medium">
                <div className="grid grid-cols-2 gap-6 text-center">
                  <div>
                    <div className="text-3xl font-bold text-primary">10+</div>
                    <div className="text-muted-foreground">Years Experience</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-primary">500+</div>
                    <div className="text-muted-foreground">Happy Clients</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-primary">1M+</div>
                    <div className="text-muted-foreground">Tons Produced</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-primary">50%</div>
                    <div className="text-muted-foreground">Emission Reduction</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="shadow-medium">
                <CardContent className="p-8 text-center">
                  <Target className="h-16 w-16 text-primary mx-auto mb-6" />
                  <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                  <p className="text-muted-foreground">
                    To provide sustainable, high-quality bio-pellet solutions that replace 
                    coal and fossil fuels, helping industries reduce their carbon footprint 
                    while maintaining energy efficiency and cost-effectiveness.
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-medium">
                <CardContent className="p-8 text-center">
                  <Eye className="h-16 w-16 text-primary mx-auto mb-6" />
                  <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                  <p className="text-muted-foreground">
                    To be the global leader in renewable energy solutions, creating a world 
                    where clean, sustainable bio-pellets power industries and contribute to 
                    a healthier planet for future generations.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Values</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                The principles that drive our commitment to sustainable energy
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="shadow-medium hover:shadow-strong transition-shadow">
                <CardContent className="p-6 text-center">
                  <Leaf className="h-12 w-12 text-success mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Sustainability</h3>
                  <p className="text-muted-foreground">
                    Committed to environmental protection through renewable energy solutions
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-medium hover:shadow-strong transition-shadow">
                <CardContent className="p-6 text-center">
                  <Award className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Quality</h3>
                  <p className="text-muted-foreground">
                    Delivering premium bio-pellets that meet the highest industry standards
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-medium hover:shadow-strong transition-shadow">
                <CardContent className="p-6 text-center">
                  <Recycle className="h-12 w-12 text-accent mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Innovation</h3>
                  <p className="text-muted-foreground">
                    Continuously improving our processes and products for better efficiency
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Team Leadership */}
        <section className="py-20 bg-gradient-card">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Leadership Team</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Experienced professionals driving sustainable energy innovation
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="shadow-medium">
                <CardContent className="p-6 text-center">
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Dr. Sarah Johnson</h3>
                  <p className="text-primary font-medium mb-2">CEO & Founder</p>
                  <p className="text-muted-foreground text-sm">
                    20+ years in renewable energy with expertise in biomass technology
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-medium">
                <CardContent className="p-6 text-center">
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Michael Chen</h3>
                  <p className="text-primary font-medium mb-2">CTO</p>
                  <p className="text-muted-foreground text-sm">
                    Expert in sustainable manufacturing and bio-pellet production technology
                  </p>
                </CardContent>
              </Card>

              <Card className="shadow-medium">
                <CardContent className="p-6 text-center">
                  <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="h-10 w-10 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">Emily Rodriguez</h3>
                  <p className="text-primary font-medium mb-2">VP Operations</p>
                  <p className="text-muted-foreground text-sm">
                    Leading operations and supply chain optimization for maximum efficiency
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Switch to Sustainable Energy?
            </h2>
            <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
              Join hundreds of companies that have made the switch to bio-pellets 
              and are reducing their environmental impact while saving costs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="eco" size="lg" asChild>
                <Link to="/products">View Our Products</Link>
              </Button>
              <Button variant="outline" size="lg" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
                <Link to="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default About;