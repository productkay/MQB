import { Navbar, Footer } from "@/components/layout";
import warehouseImage from "@assets/generated_images/modern_warehouse_interior.png";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      
      <main className="flex-grow">
        {/* Header */}
        <div className="bg-card border-b border-white/5 py-16 md:py-24 mt-20">
          <div className="container px-4 mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">About Us</h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Built on trust, driven by excellence. We are your strategic partner in global logistics.
            </p>
          </div>
        </div>

        {/* Content */}
        <section className="py-20 bg-background">
          <div className="container px-4 mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl font-heading font-bold text-white">Our Story</h2>
                <p className="text-lg text-gray-400 leading-relaxed">
                  Founded with a vision to simplify the complex world of supply chain management, Pinnacle Logistics has grown from a local carrier to a comprehensive North American logistics provider.
                </p>
                <p className="text-lg text-gray-400 leading-relaxed">
                  Our success is built on a foundation of unwavering commitment to our clients. We understand that behind every shipment is a business promise, and we take that responsibility seriously.
                </p>
                
                <div className="pt-6">
                  <h3 className="text-2xl font-heading font-bold text-white mb-4">Our Mission</h3>
                  <div className="pl-6 border-l-4 border-primary bg-secondary/10 py-4 pr-4 rounded-r-lg">
                    <p className="text-xl italic text-gray-300">
                      "To provide innovative, reliable, and cost-effective logistics solutions that empower our clients to grow their businesses without boundaries."
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <div className="absolute -inset-4 bg-primary/10 rounded-xl transform rotate-3 border border-primary/20"></div>
                <img 
                  src={warehouseImage} 
                  alt="Pinnacle Warehouse" 
                  className="relative rounded-xl shadow-2xl shadow-black/50 w-full h-auto object-cover aspect-[4/3] opacity-90 hover:opacity-100 transition-opacity duration-500"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 bg-secondary/20 border-t border-white/5">
          <div className="container px-4 mx-auto">
            <h2 className="text-3xl font-heading font-bold text-center text-white mb-12">Core Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { title: "Integrity", desc: "We believe in transparent, honest communication. No hidden fees, no surprises." },
                { title: "Reliability", desc: "When we say we'll deliver, we do. Our track record speaks for itself." },
                { title: "Innovation", desc: "Constantly adopting new technologies to optimize your supply chain." }
              ].map((val, i) => (
                <div key={i} className="bg-card p-8 rounded-lg shadow-lg border border-white/5 text-center hover:bg-card/80 hover:border-primary/30 transition-all duration-300">
                  <h3 className="text-xl font-bold text-primary mb-3">{val.title}</h3>
                  <p className="text-gray-400">{val.desc}</p>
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
