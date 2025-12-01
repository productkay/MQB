import { Navbar, Footer } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Globe, Package, Clock, ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import mapImage from "@assets/generated_images/global_supply_chain_abstract.png";
import heroVideo from "@assets/generated_videos/highway_traffic_at_night_time_lapse.mp4";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero Section - Agency Style (Massive Typography, Minimalist) */}
        <section className="relative h-[100vh] flex items-center overflow-hidden bg-black">
          <div className="absolute inset-0 z-0">
            <video 
              autoPlay 
              muted 
              loop 
              playsInline
              className="w-full h-full object-cover opacity-40"
            >
              <source src={heroVideo} type="video/mp4" />
            </video>
            {/* Dark Gradient Overlay for better text pop */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-black/40" />
          </div>
          
          <div className="container relative z-10 px-4 mt-20">
            <div className="max-w-6xl animate-in slide-in-from-bottom-8 fade-in duration-1000">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-accent/30 bg-accent/10 text-accent text-sm font-medium mb-6 backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
                </span>
                Global Logistics Partner
              </div>
              
              <h1 className="text-6xl md:text-9xl font-heading font-black leading-[0.9] tracking-tighter text-white mb-8">
                MOVING <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">BUSINESS</span> <br/>
                <span className="text-accent">FORWARD.</span>
              </h1>
              
              <p className="text-xl md:text-2xl text-gray-400 mb-12 leading-relaxed max-w-xl font-light border-l-2 border-accent pl-6">
                Premier logistics solutions connecting North America to the world. Reliable, efficient, and built for scale.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 items-center">
                <Link href="/contact">
                  <Button size="lg" className="bg-accent hover:bg-accent/80 text-white text-lg px-12 h-16 rounded-full font-bold uppercase tracking-widest transition-all hover:scale-105 shadow-[0_0_30px_-10px_rgba(0,127,255,0.5)]">
                    Get Started
                  </Button>
                </Link>
                <Link href="/what-we-do">
                  <a className="group flex items-center gap-2 text-white font-medium hover:text-accent transition-colors uppercase tracking-widest text-sm">
                    Explore Services <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                  </a>
                </Link>
              </div>
            </div>
          </div>
          
          {/* Scroll Indicator */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white/30">
             <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
                <div className="w-1 h-2 bg-white/50 rounded-full" />
             </div>
          </div>
        </section>

        {/* Agency Ticker / Stats Strip */}
        <div className="border-y border-white/5 bg-black/20 backdrop-blur-sm overflow-hidden whitespace-nowrap py-6">
          <div className="inline-flex gap-20 animate-scroll items-center">
            {/* Duplicated content for infinite scroll illusion - simpler implementation for now */}
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="flex items-center gap-4 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                 <span className="text-2xl font-heading font-bold text-white">TRUSTED PARTNER</span>
                 <Globe className="w-6 h-6 text-accent" />
              </div>
            ))}
          </div>
        </div>

        {/* Features Grid - Glassmorphism */}
        <section className="py-32 bg-background relative">
          {/* Background Glow */}
          <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="container px-4 mx-auto relative">
            <div className="flex flex-col md:flex-row justify-between items-end mb-20">
              <div className="max-w-2xl">
                <h2 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6 leading-tight">
                  Why Choose <br/><span className="text-accent">Pinnacle?</span>
                </h2>
                <p className="text-gray-400 text-lg max-w-lg">
                  We deliver more than just cargo. We deliver peace of mind through our comprehensive logistics network.
                </p>
              </div>
              <Button variant="outline" className="hidden md:flex border-white/10 text-white hover:bg-white/5 rounded-full px-8">
                View All Features
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  icon: Globe,
                  title: "Global Reach",
                  desc: "Extensive network covering key markets across North America and international shipping lanes."
                },
                {
                  icon: Clock,
                  title: "Time-Critical",
                  desc: "Expedited shipping options for when your cargo absolutely needs to be there on time."
                },
                {
                  icon: Package,
                  title: "Secure Handling",
                  desc: "State-of-the-art warehousing and tracking systems ensure your goods are always safe."
                }
              ].map((feature, idx) => (
                <div key={idx} className="group p-10 border border-white/5 bg-white/[0.02] backdrop-blur-sm hover:bg-white/[0.05] transition-all duration-500 hover:-translate-y-2">
                  <div className="mb-8 opacity-50 group-hover:opacity-100 transition-opacity">
                    <feature.icon className="w-12 h-12 text-accent" strokeWidth={1} />
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-white mb-4 group-hover:translate-x-2 transition-transform duration-300">{feature.title}</h3>
                  <p className="text-gray-500 leading-relaxed group-hover:text-gray-300 transition-colors">
                    {feature.desc}
                  </p>
                  <div className="mt-8 w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-all">
                    <ArrowUpRight className="w-4 h-4 text-white" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Image Break / CTA - Asymmetric Layout */}
        <section className="py-32 bg-black relative overflow-hidden">
          <div className="absolute right-0 top-0 w-2/3 h-full bg-gradient-to-l from-secondary/20 to-transparent pointer-events-none" />
          
          <div className="container px-4 mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
              <div className="md:col-span-7 relative z-10">
                <div className="relative">
                   <div className="absolute -inset-4 bg-accent/20 blur-xl rounded-full opacity-50" />
                   <img 
                    src={mapImage} 
                    alt="Global Logistics" 
                    className="relative rounded-sm shadow-2xl grayscale hover:grayscale-0 transition-all duration-700 opacity-90"
                  />
                </div>
              </div>
              
              <div className="md:col-span-5 space-y-10 pl-0 md:pl-10">
                <h2 className="text-4xl md:text-5xl font-heading font-bold text-white leading-tight">
                  Integrated Supply <br/> Chain <span className="text-gray-600">Solutions</span>
                </h2>
                
                <div className="space-y-6">
                  {[
                    "Customized freight solutions",
                    "Real-time tracking analytics",
                    "Dedicated account management",
                    "Cross-border expertise"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 group cursor-pointer">
                      <div className="w-12 h-[1px] bg-white/20 group-hover:bg-accent transition-colors" />
                      <p className="text-xl text-gray-400 group-hover:text-white transition-colors">{item}</p>
                    </div>
                  ))}
                </div>
                
                <div className="pt-8">
                  <Link href="/about-us">
                    <Button className="bg-white text-black hover:bg-gray-200 rounded-full px-8 h-12 font-bold uppercase tracking-widest">
                      Our Process
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats - Minimalist */}
        <section className="py-32 bg-background border-t border-white/5">
          <div className="container px-4 mx-auto">
            <div className="flex flex-wrap justify-between items-end gap-12">
              <div>
                 <p className="text-accent font-mono text-sm mb-2">ESTABLISHED 1998</p>
                 <h3 className="text-3xl text-white font-heading font-bold">Our Impact <br/>By The Numbers</h3>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-16 md:gap-24">
                {[
                  { number: "25+", label: "Years" },
                  { number: "10k+", label: "Shipments" },
                  { number: "50+", label: "Partners" },
                  { number: "24/7", label: "Support" }
                ].map((stat, i) => (
                  <div key={i}>
                    <div className="text-5xl md:text-6xl font-heading font-black text-white mb-2">{stat.number}</div>
                    <div className="text-gray-500 uppercase tracking-widest text-sm font-medium">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
