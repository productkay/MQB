import { Navbar, Footer } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Truck, Ship, Plane, Package, Warehouse, Map } from "lucide-react";
import { Link } from "wouter";
import abstractImage from "@assets/generated_images/global_supply_chain_abstract.png";

const services = [
  {
    icon: Truck,
    title: "Road Freight",
    description: "Full Truck Load (FTL) and Less Than Truck Load (LTL) services across North America. Our modern fleet ensures your cargo arrives safely and on time."
  },
  {
    icon: Ship,
    title: "Ocean Freight",
    description: "Comprehensive sea freight solutions for international trade. FCL and LCL shipments with competitive rates and reliable schedules."
  },
  {
    icon: Plane,
    title: "Air Freight",
    description: "Expedited air cargo services for time-sensitive shipments. Global coverage with priority handling for urgent deliveries."
  },
  {
    icon: Warehouse,
    title: "Warehousing",
    description: "Secure, climate-controlled storage facilities with advanced inventory management systems. Pick and pack services available."
  },
  {
    icon: Map,
    title: "Logistics Planning",
    description: "Strategic supply chain consulting to optimize your routes, reduce costs, and improve overall efficiency."
  },
  {
    icon: Package,
    title: "Last Mile Delivery",
    description: "Professional final-mile delivery services for e-commerce and retail businesses, ensuring customer satisfaction."
  }
];

export default function Services() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero */}
        <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden bg-black">
          <div className="absolute inset-0 z-0">
            <img 
              src={abstractImage} 
              alt="Logistics Network" 
              className="w-full h-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/20 to-background" />
          </div>
          <div className="container relative z-10 px-4 text-center text-white mt-20">
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">What We Do</h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              End-to-end logistics solutions tailored to your business needs.
            </p>
          </div>
        </section>

        {/* Services Grid */}
        <section className="py-24 bg-background">
          <div className="container px-4 mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <div key={index} className="group p-8 bg-card border border-white/5 rounded-lg hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 hover:border-primary/40 transition-all duration-300">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                    <service.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-white mb-4">{service.title}</h3>
                  <p className="text-gray-400 leading-relaxed mb-6 group-hover:text-gray-300 transition-colors">
                    {service.description}
                  </p>
                  <Link href="/contact">
                    <a className="inline-flex items-center text-primary font-semibold hover:text-primary/80 transition-colors">
                      Get a Quote &rarr;
                    </a>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-card border-t border-white/5 py-20">
          <div className="container px-4 mx-auto text-center">
            <h2 className="text-3xl font-heading font-bold text-white mb-6">Need a Custom Solution?</h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-8">
              We understand that every business is unique. Contact our logistics experts to design a supply chain strategy that fits your specific requirements.
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white border-0">
                Contact Us Today
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
