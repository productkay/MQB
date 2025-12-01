import { Navbar, Footer } from "@/components/layout";
import warehouseImage from "@assets/generated_images/modern_warehouse_interior.png";
import teamImage from "@assets/generated_images/logistics_office_team.png";
import heroVideo from "@assets/generated_videos/highway_traffic_at_night_time_lapse.mp4";
import { ArrowRight } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      
      <main className="flex-grow pt-24 pb-10 px-4 md:px-6">
        
        {/* Hero Section - Moises Style */}
        <section className="relative w-full min-h-[70vh] rounded-[3rem] overflow-hidden border border-white/10 mx-auto max-w-[1800px] mb-6">
          <div className="absolute inset-0 z-0">
            <img 
              src={warehouseImage} 
              alt="Warehouse Interior" 
              className="w-full h-full object-cover opacity-50 scale-105 hover:scale-100 transition-transform duration-[2s]" 
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent" />
          </div>
          
          <div className="relative z-10 h-full flex flex-col justify-center px-10 md:px-20 py-20">
            <div className="max-w-3xl animate-in slide-in-from-left-8 fade-in duration-1000">
              <h5 className="text-accent font-bold tracking-widest uppercase mb-6">Who We Are</h5>
              <h1 className="text-6xl md:text-8xl font-heading font-black text-white mb-8 leading-[0.9]">
                DRIVING <br/> THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">FUTURE.</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-2xl">
                We are not just a logistics company. We are the architects of modern supply chains, building the infrastructure for tomorrow's commerce.
              </p>
            </div>
          </div>
        </section>

        {/* Split Section 1 - "The Musician's App" equivalent */}
        <section className="py-20 max-w-[1800px] mx-auto">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-card rounded-[3rem] p-10 md:p-20 border border-white/5 flex flex-col justify-center">
                 <h2 className="text-4xl md:text-6xl font-heading font-bold text-white mb-6">
                    Built for <span className="text-accent">Speed.</span>
                 </h2>
                 <p className="text-xl text-gray-400 leading-relaxed mb-8">
                    Our mission is to eliminate friction in global trade. By leveraging advanced AI and real-time data, we turn complex logistics challenges into simple, automated workflows.
                 </p>
                 <div className="flex gap-4">
                    <div className="h-20 w-1 bg-accent rounded-full" />
                    <div>
                       <p className="text-white font-bold text-lg mb-1">Innovation First</p>
                       <p className="text-gray-500">We constantly evolve our tech stack to stay ahead.</p>
                    </div>
                 </div>
              </div>
              
              <div className="relative h-[600px] lg:h-auto rounded-[3rem] overflow-hidden border border-white/5 group">
                 <img 
                   src={teamImage} 
                   alt="Our Team" 
                   className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                 <div className="absolute bottom-10 left-10">
                    <p className="text-white font-bold text-2xl">The Team Behind the Tech</p>
                    <p className="text-gray-400">Experts in freight, code, and strategy.</p>
                 </div>
              </div>
           </div>
        </section>

        {/* Scrolling Gallery / Values */}
        <section className="py-20 overflow-hidden">
           <div className="container mx-auto px-4 mb-10">
              <h2 className="text-4xl font-heading font-bold text-white text-center">Our Core Principles</h2>
           </div>
           
           <div className="flex gap-6 overflow-x-auto pb-10 snap-x px-4 no-scrollbar">
              {[
                { title: "Transparency", desc: "Real-time visibility into every shipment." },
                { title: "Reliability", desc: "99.9% on-time delivery track record." },
                { title: "Sustainability", desc: "Eco-friendly routes and carbon tracking." },
                { title: "Security", desc: "Military-grade protection for your cargo." }
              ].map((item, i) => (
                 <div key={i} className="flex-none w-[350px] h-[450px] bg-[#111] rounded-[2.5rem] border border-white/10 p-10 flex flex-col justify-end group hover:border-accent/50 transition-colors snap-center">
                    <div className="w-12 h-12 bg-white/5 rounded-full mb-auto flex items-center justify-center text-white font-bold text-xl group-hover:bg-accent transition-colors">
                       {i + 1}
                    </div>
                    <h3 className="text-3xl font-bold text-white mb-4">{item.title}</h3>
                    <p className="text-gray-400 text-lg">{item.desc}</p>
                 </div>
              ))}
           </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
