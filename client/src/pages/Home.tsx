import { Navbar, Footer } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Globe, Package, Clock, ArrowUpRight, Zap, Shield, TrendingUp } from "lucide-react";
import { Link } from "wouter";
import shipImage from "@assets/generated_images/cargo_ship_at_sea.png";
import heroVideo from "@assets/generated_videos/aerial_container_port_timelapse.mp4";
import commandImage from "@assets/generated_images/logistics_command_center.png";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground font-sans selection:bg-accent selection:text-white">
      <Navbar />
      
      <main className="flex-grow pt-24 px-4 md:px-6 pb-10">
        {/* Hero Section - Single Unified Card with Video Background */}
        <section className="relative w-full h-[85vh] min-h-[600px] rounded-[3rem] overflow-hidden shadow-2xl shadow-accent/5 border border-white/10 mx-auto max-w-[1800px] group">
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
              <h1 className="text-6xl md:text-[9rem] font-heading font-black leading-[0.85] tracking-tighter text-white mb-8 drop-shadow-lg">
                FUTURE <br/>
                <span className="text-accent">LOGISTICS</span>
              </h1>
            </div>
            
            <div className="max-w-2xl mx-auto mb-12 animate-in slide-in-from-bottom-8 fade-in duration-1000 delay-300">
              <p className="text-xl md:text-3xl text-white/90 font-medium leading-relaxed drop-shadow-md">
                We take logistics to the next level. <br className="hidden md:block"/>
                High. Wide. Heavy. Air. Land. Sea.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-in slide-in-from-bottom-8 fade-in duration-1000 delay-500">
              <Link href="/contact">
                <Button size="lg" className="bg-white text-black hover:bg-gray-200 text-xl px-10 h-16 rounded-full font-bold transition-all hover:scale-105 hover:shadow-[0_0_30px_-5px_rgba(255,255,255,0.5)]">
                  Get Started
                </Button>
              </Link>
              <Link href="/what-we-do">
                <Button size="lg" variant="outline" className="border-white/30 text-white bg-black/20 hover:bg-white/20 text-xl px-10 h-16 rounded-full font-bold backdrop-blur-md transition-all hover:scale-105">
                  See How It Works
                </Button>
              </Link>
            </div>

            {/* Status Indicator */}
            <div className="absolute bottom-10 left-10 hidden md:block animate-in fade-in duration-1000 delay-700">
               <div className="flex items-center gap-3 bg-black/40 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.8)]" />
                  <span className="text-white/90 text-sm font-mono font-bold tracking-wider">LIVE NETWORK STATUS: OPERATIONAL</span>
               </div>
            </div>
          </div>
        </section>

        {/* Bento Grid Section */}
        <section className="py-32 bg-background relative">
          <div className="container px-4 mx-auto">
            <div className="mb-20 text-center">
               <h2 className="text-5xl md:text-7xl font-heading font-black text-white mb-6">
                 BUILT FOR <span className="text-accent">SCALE</span>
               </h2>
               <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                 No matter where your cargo originates, or where it’s headed, we develop custom transport and logistics solutions.
               </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[400px]">
              
              {/* Large Card 1 - Global Reach (Ship Image) */}
              <div className="md:col-span-2 group relative rounded-[2.5rem] overflow-hidden bg-card border border-white/5 hover:border-accent/30 transition-all duration-500">
                 <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                 <img 
                   src={shipImage} 
                   alt="Global Shipping" 
                   className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-110 transition-transform duration-[1.5s]" 
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
                 <div className="absolute bottom-0 left-0 p-10">
                    <Globe className="w-12 h-12 text-accent mb-6" />
                    <h3 className="text-4xl font-bold text-white mb-4">Global Network Coverage</h3>
                    <p className="text-xl text-gray-300 max-w-md">
                      Access over 100+ shipping lanes worldwide with real-time tracking and predictive analytics.
                    </p>
                 </div>
              </div>

              {/* Tall Card 2 */}
              <div className="md:row-span-2 group relative rounded-[2.5rem] overflow-hidden bg-[#111] border border-white/5 hover:border-accent/30 transition-all duration-500 p-10 flex flex-col justify-between">
                 <div>
                    <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center mb-8 group-hover:bg-accent group-hover:text-white transition-colors">
                       <Zap className="w-8 h-8 text-accent group-hover:text-white" />
                    </div>
                    <h3 className="text-4xl font-bold text-white mb-4">Project Management</h3>
                    <p className="text-lg text-gray-400">
                      Boots on the ground. Rapid response time. We function as an extension of your business.
                    </p>
                 </div>
                 <div className="relative h-60 mt-10 rounded-2xl bg-white/5 overflow-hidden">
                    {/* Mock UI Elements */}
                    <div className="absolute top-4 left-4 right-4 h-2 bg-white/10 rounded-full" />
                    <div className="absolute top-8 left-4 w-2/3 h-2 bg-white/10 rounded-full" />
                    <div className="absolute bottom-4 right-4 px-4 py-2 bg-accent text-white rounded-lg text-sm font-bold">
                       $1,240.00
                    </div>
                 </div>
              </div>

              {/* Small Card 3 */}
              <div className="group relative rounded-[2.5rem] overflow-hidden bg-card border border-white/5 hover:border-accent/30 transition-all duration-500 p-10">
                 <Shield className="w-10 h-10 text-white mb-6" />
                 <h3 className="text-3xl font-bold text-white mb-4">Safety First</h3>
                 <p className="text-gray-400">
                    Our brand promise: to do our best at all times. Safety is at the forefront of everything we do.
                 </p>
                 <div className="absolute bottom-10 right-10">
                    <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors">
                       <ArrowUpRight className="w-6 h-6" />
                    </div>
                 </div>
              </div>

              {/* Small Card 4 */}
              <div className="group relative rounded-[2.5rem] overflow-hidden bg-accent border border-white/5 transition-all duration-500 p-10 flex flex-col justify-center items-center text-center">
                 <h3 className="text-6xl font-black text-white mb-2">99.9%</h3>
                 <p className="text-white/80 font-medium text-lg">On-Time Delivery Rate</p>
              </div>

              {/* Wide Card 5 - Data Driven (Command Center) */}
              <div className="md:col-span-2 group relative rounded-[2.5rem] overflow-hidden bg-[#0A0A0A] border border-white/5 hover:border-accent/30 transition-all duration-500 flex items-center">
                 <div className="w-1/2 p-10 z-10">
                    <TrendingUp className="w-10 h-10 text-accent mb-6" />
                    <h3 className="text-3xl font-bold text-white mb-4">Logistics Planning</h3>
                    <p className="text-gray-400">
                       Evaluating alternative modes, consolidation points, and routing considerations from the start.
                    </p>
                 </div>
                 <div className="absolute right-0 top-0 w-3/5 h-full">
                    <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#0A0A0A] z-10" />
                    <img src={commandImage} className="w-full h-full object-cover opacity-50" alt="Analytics" />
                 </div>
              </div>

            </div>
          </div>
        </section>

        {/* Scrolling Marquee Section */}
        <section className="py-20 bg-accent text-white overflow-hidden">
           <div className="container px-4 mx-auto mb-10 text-center">
              <p className="text-sm font-bold tracking-widest uppercase opacity-80">Industries Served</p>
           </div>
           
           <div className="relative flex overflow-x-hidden">
              <div className="py-4 animate-scroll whitespace-nowrap flex items-center gap-32">
                 {["CONSTRUCTION", "MODULAR BUILD", "WIND ENERGY", "OIL & GAS", "MANUFACTURING", "MINING"].map((item, i) => (
                    <span key={i} className="text-5xl md:text-7xl font-heading font-black opacity-30 hover:opacity-100 transition-opacity cursor-pointer">
                       {item}
                    </span>
                 ))}
                 {["CONSTRUCTION", "MODULAR BUILD", "WIND ENERGY", "OIL & GAS", "MANUFACTURING", "MINING"].map((item, i) => (
                    <span key={`dup-${i}`} className="text-5xl md:text-7xl font-heading font-black opacity-30 hover:opacity-100 transition-opacity cursor-pointer">
                       {item}
                    </span>
                 ))}
              </div>
           </div>
        </section>

        {/* CTA Section */}
        <section className="py-40 bg-black text-center px-4">
           <div className="max-w-4xl mx-auto">
              <h2 className="text-6xl md:text-9xl font-heading font-black text-white mb-10 leading-[0.9]">
                 READY TO <br/>
                 <span className="text-accent">SHIP?</span>
              </h2>
              <p className="text-2xl text-gray-400 mb-12">
                 Whether you’re looking for a logistics provider to work with or for, let’s get a conversation started!
              </p>
              <Link href="/contact">
                 <Button className="bg-white text-black hover:bg-gray-200 text-xl px-12 h-20 rounded-full font-bold transition-all hover:scale-105">
                    Start Your Quote
                 </Button>
              </Link>
           </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
