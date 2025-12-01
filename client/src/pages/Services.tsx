import { Navbar, Footer } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Truck, Ship, Plane, Package, Warehouse, Map } from "lucide-react";
import { Link } from "wouter";
import shipImage from "@assets/generated_images/cargo_ship_at_sea.png";

const services = [
  {
    icon: Truck,
    title: "Road Transportation",
    description: "Flexible trucking solutions including FTL (Full Truck Load) and LTL (Less Than Truck Load). We service all major routes in Canada and the USA with our modern fleet."
  },
  {
    icon: Ship,
    title: "Ocean Freight",
    description: "Global import and export services. We handle containerized cargo (FCL & LCL) connecting you to major ports worldwide."
  },
  {
    icon: Plane,
    title: "Air Freight",
    description: "When time is critical, our air freight services ensure your cargo reaches its destination as quickly as possible."
  },
  {
    icon: Warehouse,
    title: "Warehousing & Distribution",
    description: "Secure, climate-controlled storage facilities with pick-and-pack services and real-time inventory management."
  },
  {
    icon: Map,
    title: "Logistics Consulting",
    description: "Let our experts analyze your supply chain to identify efficiencies and cost-saving opportunities."
  },
  {
    icon: Package,
    title: "Specialized Freight",
    description: "Handling of oversized, heavy haul, and temperature-controlled cargo requiring special equipment and care."
  }
];

export default function Services() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-foreground">
      <Navbar />
      
      <main className="flex-grow pt-24 pb-20">
        
        {/* Hero */}
        <div className="bg-primary py-16 md:py-24 text-white relative overflow-hidden">
           <div className="absolute inset-0 opacity-20">
              <img src={shipImage} className="w-full h-full object-cover" alt="Services Background" />
           </div>
           <div className="container px-4 mx-auto text-center relative z-10">
              <h1 className="text-4xl md:text-5xl font-heading font-bold mb-4">Our Services</h1>
              <p className="text-xl text-white/80 max-w-2xl mx-auto">
                 Comprehensive logistics solutions tailored to your business needs.
              </p>
           </div>
        </div>

        {/* Services Grid */}
        <section className="py-20">
          <div className="container px-4 mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <div key={index} className="bg-white p-8 rounded-sm border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-14 h-14 bg-gray-100 rounded-full flex items-center justify-center mb-6 text-primary">
                    <service.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-primary mb-4">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <Link href="/contact">
                    <a className="text-accent font-bold hover:text-accent/80 uppercase text-sm tracking-wide">
                      Request Quote &rarr;
                    </a>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-gray-50 py-20 border-t border-gray-200">
          <div className="container px-4 mx-auto text-center">
            <h2 className="text-3xl font-heading font-bold text-primary mb-6">Need a Custom Solution?</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
              Every supply chain is unique. Contact us to discuss your specific requirements and let us design a solution for you.
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-primary text-white hover:bg-primary/90 px-10 rounded-sm font-bold uppercase">
                Contact Us
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
