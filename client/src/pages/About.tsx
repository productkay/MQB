import { Navbar, Footer } from "@/components/layout";
import warehouseImage from "@assets/generated_images/modern_warehouse_interior.png";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-foreground">
      <Navbar />
      
      <main className="flex-grow pt-24 pb-20">
        
        {/* Header */}
        <div className="bg-gray-100 py-16 md:py-24 border-b border-gray-200">
          <div className="container px-4 mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary mb-4">About Pinnacle Logistics</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Your trusted partner in transportation and supply chain excellence.
            </p>
          </div>
        </div>

        {/* Main Content */}
        <section className="py-20">
          <div className="container px-4 mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
              <div>
                <h2 className="text-3xl font-heading font-bold text-primary mb-6">Our Company</h2>
                <div className="space-y-6 text-lg text-gray-600 leading-relaxed">
                  <p>
                    Pinnacle Logistics was founded on a simple principle: to provide reliable, transparent, and efficient logistics solutions to businesses of all sizes. What started as a small fleet has grown into a comprehensive logistics network serving clients across North America.
                  </p>
                  <p>
                    We understand that in today's fast-paced economy, your supply chain is the backbone of your business. That's why we treat every shipment as if it were our own, ensuring it arrives safely and on schedule.
                  </p>
                </div>

                <div className="mt-10">
                  <h3 className="text-2xl font-bold text-primary mb-4">Why Partner With Us?</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      "Experienced Team",
                      "Modern Fleet",
                      "Real-Time Technology",
                      "Customer-Centric Approach",
                      "Safety First Culture",
                      "Cost-Effective Solutions"
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <CheckCircle2 className="w-5 h-5 text-accent" />
                        <span className="text-gray-700 font-medium">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="relative">
                <img 
                  src={warehouseImage} 
                  alt="Pinnacle Warehouse" 
                  className="rounded-sm shadow-lg w-full object-cover"
                />
                <div className="bg-primary p-8 rounded-sm shadow-xl absolute -bottom-10 -left-10 max-w-xs hidden md:block">
                  <p className="text-white font-bold text-lg italic">
                    "Excellence is not an act, but a habit. We strive for perfection in every delivery."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-20 bg-primary text-white">
          <div className="container px-4 mx-auto text-center">
            <h2 className="text-3xl font-heading font-bold mb-12">Our Core Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white/5 p-8 rounded-sm border border-white/10">
                <h3 className="text-xl font-bold text-accent mb-4">Integrity</h3>
                <p className="text-white/80">We conduct our business with the highest ethical standards, building trust through honesty and transparency.</p>
              </div>
              <div className="bg-white/5 p-8 rounded-sm border border-white/10">
                <h3 className="text-xl font-bold text-accent mb-4">Reliability</h3>
                <p className="text-white/80">We deliver on our promises. You can count on us to get the job done right, every time.</p>
              </div>
              <div className="bg-white/5 p-8 rounded-sm border border-white/10">
                <h3 className="text-xl font-bold text-accent mb-4">Safety</h3>
                <p className="text-white/80">The safety of our drivers, your cargo, and the public is our top priority. We never compromise on safety.</p>
              </div>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
