import { Navbar, Footer } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Globe, Package, Clock, ArrowUpRight, Zap, Shield, TrendingUp, ChevronDown, MoveRight, Plane, Ship, Truck } from "lucide-react";
import { Link } from "wouter";
import shipImage from "@assets/generated_images/cargo_ship_at_sea.png";
import truckImage from "@assets/generated_images/autonomous_truck_on_highway.png";
import planeImage from "@assets/generated_images/air_cargo_plane_in_flight.png";
import heroVideo from "@assets/generated_videos/aerial_container_port_timelapse.mp4";
import commandImage from "@assets/generated_images/logistics_command_center.png";
import trackingContainerImage from "@assets/generated_images/orange_shipping_container_hanging_from_crane.png";
import workerImage from "@assets/generated_images/logistics_worker_portrait.png";

// New Images for the Obstacles Section
import mexicoTruckImage from "@assets/image-1366x1366_1764617830171.jpg";
import containerStackImage from "@assets/image-768x768_1764617820715.jpg";
import projectCargoImage from "@assets/image_1764617832967.jpg";
import generalCargoImage from "@assets/image (28)_1764617824505.png";
import warehousingImage from "@assets/image-768x768 (1)_1764617883614.jpg";

// Industries Images
import constructionImage from "@assets/generated_images/construction_site.png";
import modularImage from "@assets/generated_images/modular_building_construction.png";
import windEnergyImage from "@assets/generated_images/wind_energy_farm.png";
import oilGasImage from "@assets/generated_images/oil_and_gas_refinery.png";
import manufacturingImage from "@assets/generated_images/heavy_manufacturing_plant.png";
import miningImage from "@assets/generated_images/mining_operation.png";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground font-sans selection:bg-accent selection:text-white">
      <Navbar />
      
      <main className="flex-grow pt-24 px-4 md:px-6 pb-10">
        {/* Hero Section */}
        <section className="relative w-full h-[85vh] min-h-[600px] rounded-[3rem] overflow-hidden shadow-2xl shadow-accent/5 border border-white/10 mx-auto max-w-[1800px] group mb-6">
          {/* Background Video */}
          <div className="absolute inset-0 z-0">
            <video 
              autoPlay 
              muted 
              loop 
              playsInline
              className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-[3s] ease-out"
            >
              <source src={heroVideo} type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-black/30" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
          </div>
          
          {/* Content */}
          <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
            <div className="animate-in slide-in-from-bottom-8 fade-in duration-1000 delay-100">
              <h1 className="text-5xl md:text-[7rem] font-heading font-black leading-[0.9] tracking-tighter text-white mb-8 drop-shadow-lg uppercase">
                Experience <br/>
                <span className="text-accent">In Motion.</span>
              </h1>
            </div>
            
            <div className="max-w-3xl mx-auto mb-12 animate-in slide-in-from-bottom-8 fade-in duration-1000 delay-300">
               <h2 className="text-2xl md:text-4xl text-white font-bold mb-6">
                  We simplify and solve complex logistical challenges.
               </h2>
              <p className="text-lg md:text-2xl text-white/90 font-medium leading-relaxed drop-shadow-md">
                Get the best of both worlds: the flexibility of a broker and the expertise of a carrier, for efficient, cost-effective, and creative logistics solutions – start to finish.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-in slide-in-from-bottom-8 fade-in duration-1000 delay-500">
              <Link href="/contact">
                <Button size="lg" className="bg-white text-black hover:bg-gray-200 text-xl px-10 h-16 rounded-full font-bold transition-all hover:scale-105 hover:shadow-[0_0_30px_-5px_rgba(255,255,255,0.5)] uppercase">
                  Get a Quote
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="border-white/30 text-white bg-black/20 hover:bg-white/20 text-xl px-10 h-16 rounded-full font-bold backdrop-blur-md transition-all hover:scale-105 uppercase">
                  Get On Board
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Seamless Transportation Grid */}
        <section className="py-24 bg-background relative">
          <div className="container px-4 mx-auto">
            <div className="text-center mb-16">
               <div className="inline-block px-4 py-1 rounded-full bg-white/10 border border-white/20 text-sm font-bold uppercase tracking-widest text-white mb-6">
                 Services
               </div>
               <h2 className="text-4xl md:text-6xl font-heading font-black text-white mb-8">
                 All set for seamless <br/> transportation
               </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-auto lg:h-[600px]">
               {/* Global Freight - Wide Card */}
               <div className="lg:col-span-6 group relative rounded-[2.5rem] overflow-hidden bg-card border border-white/5 hover:border-accent/30 transition-all duration-500 h-[500px] lg:h-full">
                  <div className="absolute inset-0">
                     <img src={shipImage} alt="Global Freight" className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-[1.5s]" />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                  </div>
                  <div className="absolute bottom-0 left-0 p-10 z-10 max-w-xl">
                     <h3 className="text-3xl md:text-4xl font-heading font-medium text-white mb-4">Global freight in motion</h3>
                     <p className="text-white/70 text-lg leading-relaxed">
                        At the heart of international trade lies the efficiency of port logistics. Our operations span major shipping hubs worldwide, ensuring smooth, secure, and timely handling of containerized cargo.
                     </p>
                  </div>
               </div>

               {/* Air Freight - Tall Card */}
               <div className="lg:col-span-3 group relative rounded-[2.5rem] overflow-hidden bg-card border border-white/5 hover:border-accent/30 transition-all duration-500 h-[500px] lg:h-full">
                  <div className="absolute inset-0">
                     <img src={planeImage} alt="Air Freight" className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-[1.5s]" />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                  </div>
                  <div className="absolute bottom-0 left-0 p-8 z-10">
                     <h3 className="text-3xl font-heading font-medium text-white">Air freight at full speed</h3>
                  </div>
               </div>

               {/* People - Tall Card */}
               <div className="lg:col-span-3 group relative rounded-[2.5rem] overflow-hidden bg-card border border-white/5 hover:border-accent/30 transition-all duration-500 h-[500px] lg:h-full">
                  <div className="absolute inset-0">
                     <img src={workerImage} alt="People behind precision" className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-[1.5s]" />
                     <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
                  </div>
                  <div className="absolute bottom-0 left-0 p-8 z-10">
                     <h3 className="text-3xl font-heading font-medium text-white">People behind precision</h3>
                  </div>
               </div>
            </div>
          </div>
        </section>

        {/* Tracking Visualization Section */}
        <section className="py-24 bg-white rounded-[3rem] mx-4 relative overflow-hidden">
           <div className="container px-4 mx-auto">
              <div className="text-center mb-20">
                 <h2 className="text-4xl md:text-6xl font-heading font-black text-[#283E4C] mb-4">
                    All set for seamless <br/> transportation
                 </h2>
                 <p className="text-[#283E4C]/70 max-w-2xl mx-auto">
                    We make logistic shipping much and straightforward. Combining good service and technology make everything efficient.
                 </p>
              </div>

              {/* Arc Visualization */}
              <div className="relative max-w-4xl mx-auto mb-12 hidden md:block">
                 <div className="flex justify-between items-end px-20 mb-4">
                    <div className="text-center relative z-10">
                       <div className="bg-black text-white text-xs font-bold px-4 py-1 rounded-full mb-2">From</div>
                       <div className="text-[#283E4C] font-bold text-xl">Hongkong</div>
                    </div>
                    <div className="mb-10 relative z-10">
                       <div className="w-12 h-12 bg-[#FF5722] rounded-full flex items-center justify-center shadow-lg shadow-orange-500/30">
                          <ArrowRight className="text-white w-6 h-6" />
                       </div>
                    </div>
                    <div className="text-center relative z-10">
                       <div className="bg-black text-white text-xs font-bold px-4 py-1 rounded-full mb-2">To</div>
                       <div className="text-[#283E4C] font-bold text-xl">Los Angeles</div>
                    </div>
                 </div>
                 {/* Dashed Arc */}
                 <svg className="absolute top-6 left-0 w-full h-32 pointer-events-none" viewBox="0 0 800 100" preserveAspectRatio="none">
                    <path d="M 100,100 Q 400,-50 700,100" fill="none" stroke="#e5e7eb" strokeWidth="2" strokeDasharray="8 8" />
                 </svg>
              </div>

              {/* Tracking Card */}
              <div className="max-w-5xl mx-auto bg-[#FFC107] rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden shadow-2xl">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    {/* Left: Timeline */}
                    <div className="relative z-10">
                       <h3 className="text-2xl font-bold text-[#283E4C] mb-8">Shipment No 88-729534</h3>
                       
                       <div className="space-y-8 relative">
                          {/* Vertical Line */}
                          <div className="absolute left-[15px] top-2 bottom-2 w-[2px] bg-[#283E4C]/20 border-l border-dashed border-[#283E4C]/40"></div>

                          {/* Step 1 */}
                          <div className="relative flex gap-6">
                             <div className="w-8 h-8 rounded-full bg-[#FF5722] text-white flex items-center justify-center font-bold shrink-0 z-10 text-sm">3</div>
                             <div>
                                <p className="font-bold text-[#283E4C]">Arrived at Port of Los Angeles</p>
                                <p className="text-sm text-[#283E4C]/70">Los Angeles, CA, USA</p>
                                <p className="text-sm text-[#283E4C]/70">Shipment waiting for dispatched</p>
                             </div>
                          </div>

                          {/* Step 2 */}
                          <div className="relative flex gap-6 opacity-70">
                             <div className="w-8 h-8 rounded-full bg-white/50 text-[#283E4C] flex items-center justify-center font-bold shrink-0 z-10 text-sm">2</div>
                             <div>
                                <p className="font-bold text-[#283E4C]">Reached to Port Jebel Ali</p>
                                <p className="text-sm text-[#283E4C]/70">Dubai, United Arab Emirates</p>
                                <p className="text-sm text-[#283E4C]/70">Port clearance completed</p>
                             </div>
                          </div>

                          {/* Step 3 */}
                          <div className="relative flex gap-6 opacity-50">
                             <div className="w-8 h-8 rounded-full bg-white/30 text-[#283E4C] flex items-center justify-center font-bold shrink-0 z-10 text-sm">1</div>
                             <div>
                                <p className="font-bold text-[#283E4C]">Depart from Tsim Sha Tsui</p>
                                <p className="text-sm text-[#283E4C]/70">Harbour Building, 38 Pier Road, HK</p>
                                <p className="text-sm text-[#283E4C]/70">9114901075742164800018</p>
                             </div>
                          </div>
                       </div>
                    </div>

                    {/* Right: Container Image */}
                    <div className="relative h-[300px] md:h-[400px] flex items-center justify-center">
                       {/* Crane Lines Mockup */}
                       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
                          <div className="w-[2px] h-[20%] bg-black/80 absolute left-[30%] top-0 rotate-[-15deg] origin-bottom"></div>
                          <div className="w-[2px] h-[20%] bg-black/80 absolute right-[30%] top-0 rotate-[15deg] origin-bottom"></div>
                       </div>
                       
                       <img 
                          src={trackingContainerImage} 
                          alt="Shipping Container" 
                          className="relative z-10 w-full h-full object-contain drop-shadow-2xl transform hover:scale-105 transition-transform duration-700" 
                       />
                       
                       {/* Container Number Overlay on Image if needed, but image has one */}
                       <div className="absolute bottom-10 left-10 text-white/80 font-mono text-sm z-20 mix-blend-overlay">
                          88-729534
                       </div>
                    </div>
                 </div>
              </div>
           </div>
        </section>

        {/* Industries Served Section - New Grid Style with Different Font */}
        <section className="py-32 bg-background">
           <div className="container px-4 mx-auto">
              <div className="mb-16 text-center max-w-4xl mx-auto">
                 <p className="text-sm font-bold tracking-widest uppercase text-accent mb-4">World Class Experience</p>
                 <h2 className="text-5xl md:text-6xl font-heading font-black text-white mb-8 uppercase">
                    Industries Served
                 </h2>
                 <p className="text-xl text-gray-400 leading-relaxed mb-6">
                    Without a doubt, our combined expertise distinguishes Pinnacle from the competition. But it’s how we organize this world-class knowledge and bring it to market that truly separates us.
                 </p>
                 <p className="text-lg text-gray-500 leading-relaxed">
                    That separation, in turn, gives Pinnacle both the confidence and the latitude to service a wide and ever-evolving range of industry verticals.
                 </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 {[
                    { name: "CONSTRUCTION", image: constructionImage },
                    { name: "MODULAR BUILD", image: modularImage },
                    { name: "WIND ENERGY", image: windEnergyImage },
                    { name: "OIL & GAS / ENERGY", image: oilGasImage },
                    { name: "MANUFACTURING", image: manufacturingImage },
                    { name: "MINING", image: miningImage }
                 ].map((industry, i) => (
                    <div key={i} className="relative h-[300px] group overflow-hidden border border-white/5 rounded-[2rem]">
                       <img 
                         src={industry.image} 
                         alt={industry.name} 
                         className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-40"
                       />
                       <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                       <div className="absolute inset-0 flex items-center justify-center">
                          <h3 
                            className="text-2xl md:text-4xl lg:text-5xl font-heading font-black text-transparent uppercase tracking-widest text-center px-2 select-none transition-all duration-500 group-hover:text-white/10 break-words"
                            style={{ fontFamily: "'Montserrat', sans-serif", WebkitTextStroke: "1px white" }}
                          >
                             {industry.name}
                          </h3>
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        </section>

        {/* CTA Section */}
        <section className="py-40 bg-[#283E4C] text-center px-4">
           <div className="max-w-4xl mx-auto">
              <h2 className="text-6xl md:text-9xl font-heading font-black text-white mb-10 leading-[0.9]">
                 READY TO <br/>
                 <span className="text-accent">START?</span>
              </h2>
              <p className="text-2xl text-gray-400 mb-12">
                 Whether you’re looking for a logistics provider to work with or for, let’s get a conversation started!
              </p>
              <Link href="/contact">
                 <Button className="bg-white text-black hover:bg-gray-200 text-xl px-12 h-20 rounded-full font-bold transition-all hover:scale-105 uppercase">
                    Get a Quote
                 </Button>
              </Link>
           </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
