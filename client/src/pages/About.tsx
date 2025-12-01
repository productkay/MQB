import { Navbar, Footer } from "@/components/layout";
import warehouseImage from "@assets/generated_images/modern_warehouse_interior.png";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-grow">
        {/* Header */}
        <div className="bg-secondary py-16 md:py-24">
          <div className="container px-4 mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-4">About Us</h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Built on trust, driven by excellence. We are your strategic partner in global logistics.
            </p>
          </div>
        </div>

        {/* Content */}
        <section className="py-20">
          <div className="container px-4 mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl font-heading font-bold text-primary">Our Story</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Founded with a vision to simplify the complex world of supply chain management, Pinnacle Logistics has grown from a local carrier to a comprehensive North American logistics provider.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Our success is built on a foundation of unwavering commitment to our clients. We understand that behind every shipment is a business promise, and we take that responsibility seriously.
                </p>
                
                <div className="pt-6">
                  <h3 className="text-2xl font-heading font-bold text-primary mb-4">Our Mission</h3>
                  <div className="pl-6 border-l-4 border-accent">
                    <p className="text-xl italic text-primary/80">
                      "To provide innovative, reliable, and cost-effective logistics solutions that empower our clients to grow their businesses without boundaries."
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <div className="absolute -inset-4 bg-accent/10 rounded-xl transform rotate-3"></div>
                <img 
                  src={warehouseImage} 
                  alt="Pinnacle Warehouse" 
                  className="relative rounded-xl shadow-lg w-full h-auto object-cover aspect-[4/3]"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-primary/5">
          <div className="container px-4 mx-auto">
            <h2 className="text-3xl font-heading font-bold text-center text-primary mb-12">Core Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: "Integrity", desc: "We believe in transparent, honest communication. No hidden fees, no surprises." },
                { title: "Reliability", desc: "When we say we'll deliver, we do. Our track record speaks for itself." },
                { title: "Innovation", desc: "Constantly adopting new technologies to optimize your supply chain." }
              ].map((val, i) => (
                <div key={i} className="bg-white p-8 rounded-lg shadow-sm border border-border text-center">
                  <h3 className="text-xl font-bold text-primary mb-3">{val.title}</h3>
                  <p className="text-muted-foreground">{val.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
