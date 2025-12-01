import { Navbar, Footer } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Truck, Ship, Plane, Package, Warehouse, Map, ArrowUpRight } from "lucide-react";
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
                 End-to-end logistics solutions tailored for the modern world.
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
              
              {/* Card 1 - Road Freight */}
              <div className="lg:col-span-2 bg-[#111] rounded-[3rem] p-10 md:p-16 border border-white/5 relative overflow-hidden group hover:border-accent/30 transition-all">
                 <div className="relative z-10">
                    <Truck className="w-16 h-16 text-accent mb-8" />
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Road Freight</h2>
                    <p className="text-xl text-gray-400 max-w-lg mb-8">
                       Full Truck Load (FTL) and Less Than Truck Load (LTL) services across North America. Our modern fleet ensures your cargo arrives safely.
                    </p>
                    <Button variant="outline" className="rounded-full border-white/20 text-white hover:bg-white hover:text-black">
                       View Coverage Map
                    </Button>
                 </div>
                 <div className="absolute right-0 bottom-0 w-1/2 h-full opacity-30 group-hover:opacity-40 transition-opacity">
                    <img src={truckImage} className="w-full h-full object-cover grayscale mask-image-linear-gradient" alt="Truck" />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#111] to-transparent" />
                 </div>
              </div>

              {/* Card 2 - Tall - Air Freight */}
              <div className="bg-card rounded-[3rem] p-10 border border-white/5 flex flex-col justify-between group hover:bg-white hover:text-black transition-colors duration-500">
                 <div>
                    <Plane className="w-12 h-12 text-white group-hover:text-black mb-6 transition-colors" />
                    <h3 className="text-3xl font-bold text-white group-hover:text-black mb-4 transition-colors">Air <br/>Freight</h3>
                 </div>
                 <div>
                    <p className="text-gray-400 group-hover:text-black/70 mb-6 transition-colors">
                       Expedited global shipping for time-critical cargo.
                    </p>
                    <div className="w-10 h-10 rounded-full border border-white/20 group-hover:border-black/20 flex items-center justify-center">
                       <ArrowUpRight className="w-5 h-5 text-white group-hover:text-black transition-colors" />
                    </div>
                 </div>
              </div>

              {/* Card 3 - Ocean Freight */}
              <div className="bg-card rounded-[3rem] p-10 border border-white/5 flex flex-col justify-between group hover:bg-white hover:text-black transition-colors duration-500">
                 <div>
                    <Ship className="w-12 h-12 text-white group-hover:text-black mb-6 transition-colors" />
                    <h3 className="text-3xl font-bold text-white group-hover:text-black mb-4 transition-colors">Ocean <br/>Freight</h3>
                 </div>
                 <div>
                    <p className="text-gray-400 group-hover:text-black/70 mb-6 transition-colors">
                       Cost-effective international shipping solutions.
                    </p>
                    <div className="w-10 h-10 rounded-full border border-white/20 group-hover:border-black/20 flex items-center justify-center">
                       <ArrowUpRight className="w-5 h-5 text-white group-hover:text-black transition-colors" />
                    </div>
                 </div>
              </div>

              {/* Card 4 - Wide - Warehousing */}
              <div className="lg:col-span-2 bg-[#111] rounded-[3rem] p-10 md:p-16 border border-white/5 relative overflow-hidden group hover:border-accent/30 transition-all flex items-center">
                 <div className="relative z-10 w-full md:w-2/3">
                    <Warehouse className="w-16 h-16 text-accent mb-8" />
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Warehousing</h2>
                    <p className="text-xl text-gray-400 mb-8">
                       Secure, climate-controlled storage with advanced inventory management systems.
                    </p>
                 </div>
                 <div className="absolute right-0 top-0 w-2/5 h-full opacity-40">
                    <img src={warehouseImage} className="w-full h-full object-cover" alt="Warehouse" />
                    <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#111]" />
                 </div>
              </div>

           </div>
        </section>

        {/* CTA */}
        <section className="py-20 text-center">
           <h2 className="text-4xl font-bold text-white mb-8">Need something specific?</h2>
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
