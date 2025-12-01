import { Navbar, Footer } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Truck, Ship, Plane, Package, Warehouse, Map, ArrowUpRight, Anchor, Box, Settings, BarChart } from "lucide-react";
import { Link } from "wouter";
import shipImage from "@assets/generated_images/cargo_ship_at_sea.png";
import truckImage from "@assets/generated_images/autonomous_truck_on_highway.png";
import warehouseImage from "@assets/generated_images/automated_warehouse_robots.png";

export default function Services() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      
      <main className="flex-grow pt-24 pb-10 px-4 md:px-6">
        
        {/* Hero - Centered Big Text */}
        <section className="relative w-full min-h-[60vh] rounded-[3rem] overflow-hidden bg-accent mx-auto max-w-[1800px] mb-6 flex items-center justify-center text-center px-4">
           <div className="relative z-10 max-w-4xl">
              <h1 className="text-6xl md:text-9xl font-heading font-black text-white mb-6 leading-[0.9]">
                 WHAT <br/> WE DO
              </h1>
              <p className="text-xl md:text-2xl text-white/80 font-medium max-w-2xl mx-auto">
                 We take logistics to the next level. High. Wide. Heavy. Air. Land. Sea.
              </p>
           </div>
           {/* Abstract BG */}
           <div className="absolute inset-0 opacity-30 mix-blend-overlay">
              <img src={shipImage} className="w-full h-full object-cover" alt="Logistics Background" />
           </div>
        </section>

        {/* Service Cards - Bento Style Grid */}
        <section className="py-20 max-w-[1800px] mx-auto">
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              
              {/* Card 1 - Logistics Planning */}
              <div className="lg:col-span-2 bg-[#111] rounded-[3rem] p-10 md:p-16 border border-white/5 relative overflow-hidden group hover:border-accent/30 transition-all">
                 <div className="relative z-10">
                    <Map className="w-16 h-16 text-accent mb-8" />
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Logistics Planning</h2>
                    <p className="text-xl text-gray-400 max-w-lg mb-8">
                       Whether evaluating alternative modes of transportation, consolidation points, site modifications, feasibility, engineering, or routing considerations, we offer a wide range of service offerings.
                    </p>
                    <Button variant="outline" className="rounded-full border-white/20 text-white hover:bg-white hover:text-black">
                       Start Planning
                    </Button>
                 </div>
                 <div className="absolute right-0 bottom-0 w-1/2 h-full opacity-30 group-hover:opacity-40 transition-opacity">
                    <img src={truckImage} className="w-full h-full object-cover grayscale mask-image-linear-gradient" alt="Truck" />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#111] to-transparent" />
                 </div>
              </div>

              {/* Card 2 - Tall - Project Management */}
              <div className="bg-card rounded-[3rem] p-10 border border-white/5 flex flex-col justify-between group hover:bg-white hover:text-black transition-colors duration-500">
                 <div>
                    <Settings className="w-12 h-12 text-white group-hover:text-black mb-6 transition-colors" />
                    <h3 className="text-3xl font-bold text-white group-hover:text-black mb-4 transition-colors">Project <br/>Management</h3>
                 </div>
                 <div>
                    <p className="text-gray-400 group-hover:text-black/70 mb-6 transition-colors">
                       We believe in boots on the ground. We function as an extension of our clients’ business, both onsite and in the back office.
                    </p>
                    <div className="w-10 h-10 rounded-full border border-white/20 group-hover:border-black/20 flex items-center justify-center">
                       <ArrowUpRight className="w-5 h-5 text-white group-hover:text-black transition-colors" />
                    </div>
                 </div>
              </div>

              {/* Card 3 - Transportation */}
              <div className="bg-card rounded-[3rem] p-10 border border-white/5 flex flex-col justify-between group hover:bg-white hover:text-black transition-colors duration-500">
                 <div>
                    <Truck className="w-12 h-12 text-white group-hover:text-black mb-6 transition-colors" />
                    <h3 className="text-3xl font-bold text-white group-hover:text-black mb-4 transition-colors">Transportation <br/>Services</h3>
                 </div>
                 <div>
                    <p className="text-gray-400 group-hover:text-black/70 mb-6 transition-colors">
                       Sourcing the right equipment and engaging the right partners. We deliver the capacity you need no matter the challenge.
                    </p>
                    <div className="w-10 h-10 rounded-full border border-white/20 group-hover:border-black/20 flex items-center justify-center">
                       <ArrowUpRight className="w-5 h-5 text-white group-hover:text-black transition-colors" />
                    </div>
                 </div>
              </div>

              {/* Card 4 - Wide - Freight Under Management */}
              <div className="lg:col-span-2 bg-[#111] rounded-[3rem] p-10 md:p-16 border border-white/5 relative overflow-hidden group hover:border-accent/30 transition-all flex items-center">
                 <div className="relative z-10 w-full md:w-2/3">
                    <BarChart className="w-16 h-16 text-accent mb-8" />
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Freight Under Management</h2>
                    <p className="text-xl text-gray-400 mb-8">
                       Buy well on behalf of our clients regardless of how demanding capacity and cost constraints may be. We execute projects to reduce your workload.
                    </p>
                 </div>
                 <div className="absolute right-0 top-0 w-2/5 h-full opacity-40">
                    <img src={warehouseImage} className="w-full h-full object-cover" alt="Warehouse" />
                    <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#111]" />
                 </div>
              </div>

           </div>
        </section>

        {/* Domains / Transport Modes */}
        <section className="py-20 max-w-[1800px] mx-auto">
           <h2 className="text-4xl font-heading font-bold text-white text-center mb-12">We Excel in All Domains</h2>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                 { icon: Plane, title: "SKY", desc: "Moving urgent cargo across global airspace with efficiency and transparency." },
                 { icon: Truck, title: "LAND", desc: "Cross-country trucking and multimodal transport built for control and consistency." },
                 { icon: Anchor, title: "SEA", desc: "End-to-end maritime logistics managing ocean freight with precision." }
              ].map((domain, i) => (
                 <div key={i} className="bg-[#111] rounded-[2.5rem] p-10 border border-white/5 text-center">
                    <domain.icon className="w-16 h-16 text-accent mx-auto mb-6" />
                    <h3 className="text-3xl font-bold text-white mb-4">{domain.title}</h3>
                    <p className="text-gray-400">{domain.desc}</p>
                 </div>
              ))}
           </div>
        </section>

        {/* CTA */}
        <section className="py-20 text-center">
           <h2 className="text-4xl font-bold text-white mb-8">Ready to get started?</h2>
           <Link href="/contact">
              <Button size="lg" className="bg-white text-black hover:bg-gray-200 text-lg px-10 h-16 rounded-full font-bold">
                 Contact Our Team
              </Button>
           </Link>
        </section>

      </main>

      <Footer />
    </div>
  );
}
