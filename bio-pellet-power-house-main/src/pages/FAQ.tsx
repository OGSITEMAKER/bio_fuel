import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Link } from "react-router-dom";
import { HelpCircle, Phone, Mail, MessageCircle } from "lucide-react";

const FAQ = () => {
  const faqData = [
    {
      question: "What are bio-pellets and how are they made?",
      answer: "Bio-pellets are compressed cylindrical pellets made from organic materials such as agricultural residues, wood waste, and other biomass sources. They are produced through a process of drying, grinding, and compressing the raw materials under high pressure to create dense, uniform pellets with optimal energy content."
    },
    {
      question: "How do bio-pellets compare to coal in terms of energy output?",
      answer: "Bio-pellets provide excellent energy output with a calorific value of 4,200+ kcal/kg, which is comparable to many coal types. While coal may have slightly higher energy density, bio-pellets burn more efficiently with better heat distribution and produce significantly less ash and emissions."
    },
    {
      question: "What is the minimum order quantity for bio-pellets?",
      answer: "Our minimum order quantity is 10 tons for local deliveries and 25 tons for long-distance shipments. We offer flexible ordering options including bulk orders, scheduled deliveries, and custom packaging to meet your specific requirements."
    },
    {
      question: "How should bio-pellets be stored to maintain quality?",
      answer: "Bio-pellets should be stored in a dry, well-ventilated area protected from moisture and direct contact with the ground. Use covered storage areas or waterproof containers. Maintain storage humidity below 65% and ensure good air circulation to prevent condensation. Properly stored bio-pellets can maintain their quality for 6-12 months."
    },
    {
      question: "What is the typical delivery time for orders?",
      answer: "Standard delivery times are 3-5 business days for local orders (within 100 miles) and 7-10 business days for long-distance deliveries. Express delivery options are available for urgent orders. We provide tracking information and delivery updates throughout the shipping process."
    },
    {
      question: "Can bio-pellets be used in existing coal-burning equipment?",
      answer: "Yes, bio-pellets can be used in most existing coal-burning equipment with minimal modifications. However, we recommend consulting with our technical team to assess your specific equipment and optimize the setup for maximum efficiency. Some adjustments to feeding systems and air flow may be beneficial."
    },
    {
      question: "What certifications do your bio-pellets have?",
      answer: "Our bio-pellets are certified under international standards including ISO 17225-2 for wood pellets, ENplus A1 certification for premium quality, and comply with EU sustainability criteria. We also have certificates for organic content, emission standards, and quality management systems."
    },
    {
      question: "How much can I save by switching from coal to bio-pellets?",
      answer: "Customers typically save 30-40% on fuel costs when switching from coal to bio-pellets. Savings vary based on current coal prices, order volume, and location. Additional savings come from reduced ash disposal costs, lower maintenance requirements, and potential carbon credit benefits."
    },
    {
      question: "What happens if bio-pellets get wet during storage or transport?",
      answer: "Bio-pellets are sensitive to moisture and will expand and break down if they get wet. However, we provide moisture-resistant packaging and waterproof covers for transport. If pellets do get wet, they should be dried immediately or may need to be replaced. We offer insurance options to protect against weather-related damage."
    },
    {
      question: "Do you offer technical support for equipment setup and optimization?",
      answer: "Yes, we provide comprehensive technical support including equipment assessment, setup guidance, and optimization services. Our technical team can visit your facility for on-site consultation, provide training for your staff, and offer ongoing support to ensure optimal performance of your bio-pellet burning systems."
    },
    {
      question: "What payment terms do you offer for large orders?",
      answer: "We offer flexible payment terms including net 30 days for established customers, letter of credit options for international orders, and volume discounts for annual contracts. Payment methods include bank transfers, checks, and credit cards. We also offer financing options for equipment upgrades."
    },
    {
      question: "How do you ensure consistent quality across different batches?",
      answer: "We maintain strict quality control through regular testing of moisture content, calorific value, ash content, and pellet durability. Each batch is tested before shipping and comes with a quality certificate. We use advanced manufacturing processes and source materials from certified suppliers to ensure consistency."
    }
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-hero text-primary-foreground py-20">
          <div className="container mx-auto px-4 text-center">
            <HelpCircle className="h-16 w-16 mx-auto mb-6 animate-scale-in" />
            <h1 className="text-4xl md:text-6xl font-bold mb-6 animate-fade-in">
              Frequently Asked Questions
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90 animate-slide-up">
              Find answers to common questions about bio-pellets, ordering, delivery, and more
            </p>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <Accordion type="single" collapsible className="space-y-4">
                {faqData.map((faq, index) => (
                  <AccordionItem 
                    key={index} 
                    value={`item-${index}`}
                    className="bg-card border border-border rounded-lg shadow-subtle"
                  >
                    <AccordionTrigger className="px-6 py-4 text-left font-semibold hover:no-underline hover:bg-muted/50 transition-colors">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-4 text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* Still Have Questions */}
        <section className="py-20 bg-muted">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Still Have Questions?</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Our team is here to help with any additional questions or concerns
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card className="shadow-medium hover:shadow-strong transition-shadow">
                <CardContent className="p-6 text-center">
                  <Phone className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Call Us</h3>
                  <p className="text-muted-foreground mb-4">
                    Speak directly with our experts
                  </p>
                  <p className="font-semibold text-primary mb-4">+1 (555) 123-4567</p>
                  <Button variant="outline" size="sm" className="w-full">
                    Call Now
                  </Button>
                </CardContent>
              </Card>

              <Card className="shadow-medium hover:shadow-strong transition-shadow">
                <CardContent className="p-6 text-center">
                  <Mail className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Email Support</h3>
                  <p className="text-muted-foreground mb-4">
                    Get detailed answers via email
                  </p>
                  <p className="font-semibold text-primary mb-4">info@biopelletspro.com</p>
                  <Button variant="outline" size="sm" className="w-full">
                    Send Email
                  </Button>
                </CardContent>
              </Card>

              <Card className="shadow-medium hover:shadow-strong transition-shadow">
                <CardContent className="p-6 text-center">
                  <MessageCircle className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Contact Form</h3>
                  <p className="text-muted-foreground mb-4">
                    Send us a detailed message
                  </p>
                  <p className="font-semibold text-primary mb-4">Quick Response</p>
                  <Button variant="hero" size="sm" className="w-full" asChild>
                    <Link to="/contact">Contact Us</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Knowledge Base */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Additional Resources</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                Learn more about bio-pellets and sustainable energy
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="shadow-medium hover:shadow-strong transition-shadow">
                <CardContent className="p-6 text-center">
                  <h3 className="font-semibold mb-2">Product Guide</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Detailed specifications and applications
                  </p>
                  <Button variant="outline" size="sm" asChild>
                    <Link to="/products">View Products</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="shadow-medium hover:shadow-strong transition-shadow">
                <CardContent className="p-6 text-center">
                  <h3 className="font-semibold mb-2">Why Biofuel</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Environmental impact and benefits
                  </p>
                  <Button variant="outline" size="sm" asChild>
                    <Link to="/importance">Learn More</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="shadow-medium hover:shadow-strong transition-shadow">
                <CardContent className="p-6 text-center">
                  <h3 className="font-semibold mb-2">About Us</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Our story and mission
                  </p>
                  <Button variant="outline" size="sm" asChild>
                    <Link to="/about">Our Story</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="shadow-medium hover:shadow-strong transition-shadow">
                <CardContent className="p-6 text-center">
                  <h3 className="font-semibold mb-2">Get Quote</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Custom pricing for your needs
                  </p>
                  <Button variant="hero" size="sm" asChild>
                    <Link to="/contact">Get Quote</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default FAQ;