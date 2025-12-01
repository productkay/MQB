import { Navbar, Footer } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Globe, Package, Clock, ArrowUpRight, Zap, Shield, TrendingUp, ChevronDown } from "lucide-react";
import { Link } from "wouter";
import shipImage from "@assets/generated_images/cargo_ship_at_sea.png";
import truckImage from "@assets/generated_images/autonomous_truck_on_highway.png";
import planeImage from "@assets/generated_images/air_cargo_plane_in_flight.png";
import heroVideo from "@assets/generated_videos/aerial_container_port_timelapse.mp4";
import commandImage from "@assets/generated_images/logistics_command_center.png";

// New Images for the Projects Section
import windImage from "@assets/generated_images/wind_turbine_blade_transport.png";
import heavyImage from "@assets/generated_images/heavy_oversize_load_transport.png";
import secureImage from "@assets/generated_images/secure_industrial_module_transport.png";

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
        {/* Hero Section - Single Unified Card with Video Background */}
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
            {/* Overlays */}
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

        {/* Obstacles to Outcomes Section - Replaced with Grid Style */}
        <section className="py-32 bg-background relative">
          <div className="container px-4 mx-auto">
            {/* Section Header */}
            <div className="mb-24">
               <div className="flex items-center gap-4 mb-4">
                  <div className="h-12 w-1 bg-accent"></div>
                  <p className="text-sm font-bold tracking-widest uppercase text-gray-400">You need it done, we've done it.</p>
               </div>
               <h2 className="text-5xl md:text-7xl font-heading font-black text-white mb-8 uppercase max-w-5xl">
                 From Obstacles <br/> to Outcomes.
               </h2>
               <p className="text-xl text-gray-400 max-w-4xl leading-relaxed mb-6">
                 Pinnacle delivers world-class transport solutions – any time, any place, any project.
               </p>
               <p className="text-lg text-gray-500 max-w-4xl leading-relaxed">
                 When you work with us, you don’t just get the right logistics answer; you gain decades of hard-earned knowledge from some of the most experienced professionals in the business. Check out these expert-led logistics solutions – strategically designed, precisely executed, and tailored to the toughest challenges.
               </p>
            </div>

            {/* The Grid - Big, Heavy, Secure */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
               
               {/* Item 1 - BIG */}
               <div className="flex flex-col items-center">
                  <div className="mb-6 text-center">
                     <div className="inline-flex flex-col items-center">
                        <ChevronDown className="w-6 h-6 text-accent animate-bounce" />
                        <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-600 uppercase tracking-widest">BIG</span>
                     </div>
                  </div>
                  <div className="w-full h-[300px] md:h-[400px] relative group overflow-hidden border border-white/10">
                     <img src={windImage} alt="Wind Transportation" className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-700" />
                     <div className="absolute inset-0 bg-gradient-to-t from-accent/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                     <div className="absolute bottom-0 left-0 w-full p-8 text-center bg-black/40 backdrop-blur-sm border-t border-white/10">
                        <h3 className="text-3xl font-black text-white uppercase mb-1">Fort Macleod</h3>
                        <p className="text-sm font-bold tracking-widest text-white/80 uppercase">Wind Transportation</p>
                     </div>
                  </div>
               </div>

               {/* Item 2 - HEAVY */}
               <div className="flex flex-col items-center">
                  <div className="mb-6 text-center">
                     <div className="inline-flex flex-col items-center">
                        <ChevronDown className="w-6 h-6 text-accent animate-bounce delay-100" />
                        <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-600 uppercase tracking-widest">HEAVY</span>
                     </div>
                  </div>
                  <div className="w-full h-[300px] md:h-[400px] relative group overflow-hidden border border-white/10">
                     <img src={heavyImage} alt="Oversize Delivery" className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-700" />
                     <div className="absolute inset-0 bg-gradient-to-t from-accent/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                     <div className="absolute bottom-0 left-0 w-full p-8 text-center bg-black/40 backdrop-blur-sm border-t border-white/10">
                        <h3 className="text-3xl font-black text-white uppercase mb-1">White Hills</h3>
                        <p className="text-sm font-bold tracking-widest text-white/80 uppercase">Oversize Delivery</p>
                     </div>
                  </div>
               </div>

               {/* Item 3 - SECURE */}
               <div className="flex flex-col items-center">
                  <div className="mb-6 text-center">
                     <div className="inline-flex flex-col items-center">
                        <ChevronDown className="w-6 h-6 text-accent animate-bounce delay-200" />
                        <span className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-600 uppercase tracking-widest">SECURE</span>
                     </div>
                  </div>
                  <div className="w-full h-[300px] md:h-[400px] relative group overflow-hidden border border-white/10">
                     <img src={secureImage} alt="Secure Modules" className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-700" />
                     <div className="absolute inset-0 bg-gradient-to-t from-accent/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                     <div className="absolute bottom-0 left-0 w-full p-8 text-center bg-black/40 backdrop-blur-sm border-t border-white/10">
                        <h3 className="text-3xl font-black text-white uppercase mb-1">Raytheon</h3>
                        <p className="text-sm font-bold tracking-widest text-white/80 uppercase">Secure Modules</p>
                     </div>
                  </div>
               </div>

            </div>
          </div>
        </section>

        {/* SKY, LAND, SEA Section - 3 Cards with Images */}
        <section className="pb-32 bg-background relative">
          <div className="container px-4 mx-auto">
            <h2 className="text-4xl font-heading font-bold text-white text-center mb-16 uppercase">We excel in all domains</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 auto-rows-fr">
              
              {/* SKY Card */}
              <div className="group relative rounded-[2.5rem] overflow-hidden bg-card border border-white/5 hover:border-accent/30 transition-all duration-500 h-[600px]">
                 {/* Background Image */}
                 <div className="absolute inset-0">
                    <img 
                      src={planeImage} 
                      alt="Sky Logistics" 
                      className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-[1.5s]" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                 </div>
                 
                 {/* Content */}
                 <div className="absolute bottom-0 left-0 p-10 z-10">
                    <h3 className="text-5xl font-black text-white mb-6 uppercase">SKY</h3>
                    <p className="text-lg text-gray-200 leading-relaxed mb-8">
                      When speed and security matter most, our air logistics deliver. We move urgent cargo across global airspace with efficiency, transparency, and expert coordination.
                    </p>
                    <Button variant="outline" className="rounded-full border-white text-white hover:bg-white hover:text-black font-bold uppercase">
                       Learn More
                    </Button>
                 </div>
              </div>

              {/* LAND Card */}
              <div className="group relative rounded-[2.5rem] overflow-hidden bg-card border border-white/5 hover:border-accent/30 transition-all duration-500 h-[600px]">
                 {/* Background Image */}
                 <div className="absolute inset-0">
                    <img 
                      src={truckImage} 
                      alt="Land Logistics" 
                      className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-[1.5s]" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                 </div>
                 
                 {/* Content */}
                 <div className="absolute bottom-0 left-0 p-10 z-10">
                    <h3 className="text-5xl font-black text-white mb-6 uppercase">LAND</h3>
                    <p className="text-lg text-gray-200 leading-relaxed mb-8">
                      Whether it’s cross-country trucking or complex multimodal transport, our land logistics solutions are built for control and consistency.
                    </p>
                    <Button variant="outline" className="rounded-full border-white text-white hover:bg-white hover:text-black font-bold uppercase">
                       Learn More
                    </Button>
                 </div>
              </div>

              {/* SEA Card */}
              <div className="group relative rounded-[2.5rem] overflow-hidden bg-card border border-white/5 hover:border-accent/30 transition-all duration-500 h-[600px]">
                 {/* Background Image */}
                 <div className="absolute inset-0">
                    <img 
                      src={shipImage} 
                      alt="Sea Logistics" 
                      className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-[1.5s]" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                 </div>
                 
                 {/* Content */}
                 <div className="absolute bottom-0 left-0 p-10 z-10">
                    <h3 className="text-5xl font-black text-white mb-6 uppercase">SEA</h3>
                    <p className="text-lg text-gray-200 leading-relaxed mb-8">
                      We specialize in end-to-end maritime logistics, managing ocean freight with precision and reliability across international waters.
                    </p>
                    <Button variant="outline" className="rounded-full border-white text-white hover:bg-white hover:text-black font-bold uppercase">
                       Learn More
                    </Button>
                 </div>
              </div>

            </div>
          </div>
        </section>

        {/* Wide Card - The Pinnacle Story */}
        <section className="pb-32 bg-background">
           <div className="container px-4 mx-auto">
              <div className="group relative rounded-[2.5rem] overflow-hidden bg-[#0A0A0A] border border-white/5 hover:border-accent/30 transition-all duration-500 flex items-center min-h-[400px]">
                 <div className="w-full md:w-2/3 p-10 md:p-16 z-10">
                    <TrendingUp className="w-12 h-12 text-accent mb-6" />
                    <h3 className="text-4xl md:text-5xl font-bold text-white mb-6 uppercase">Aligned Interests</h3>
                    <p className="text-gray-400 text-xl mb-8 leading-relaxed">
                       We raise the bar by coming up with new and creative solutions to help you realize your goals. We move forward together, which is what we think this work is all about.
                    </p>
                    <Link href="/about-us">
                       <Button variant="link" className="text-accent p-0 h-auto font-bold text-lg uppercase tracking-widest">Read Our Story &rarr;</Button>
                    </Link>
                 </div>
                 <div className="absolute right-0 top-0 w-full md:w-1/2 h-full">
                    <div className="absolute inset-0 bg-gradient-to-l from-[#0A0A0A] via-[#0A0A0A]/90 to-transparent z-10" />
                    <img src={commandImage} className="w-full h-full object-cover opacity-40" alt="Analytics" />
                 </div>
              </div>
           </div>
        </section>

        {/* Industries Served Section - New Grid Style */}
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-0 rounded-[2rem] overflow-hidden border border-white/10">
                 {[
                    { name: "CONSTRUCTION", image: constructionImage },
                    { name: "MODULAR BUILD", image: modularImage },
                    { name: "WIND ENERGY", image: windEnergyImage },
                    { name: "OIL & GAS / ENERGY", image: oilGasImage },
                    { name: "MANUFACTURING", image: manufacturingImage },
                    { name: "MINING", image: miningImage }
                 ].map((industry, i) => (
                    <div key={i} className="relative h-[300px] group overflow-hidden border border-white/5">
                       <img 
                         src={industry.image} 
                         alt={industry.name} 
                         className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-40"
                       />
                       <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                       <div className="absolute inset-0 flex items-center justify-center">
                          <h3 
                            className="text-3xl md:text-5xl font-black text-transparent stroke-text uppercase tracking-widest text-center px-4 select-none"
                            style={{ WebkitTextStroke: "1px white" }}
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
        <section className="py-40 bg-black text-center px-4">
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
