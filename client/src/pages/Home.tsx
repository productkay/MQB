import { Navbar, Footer } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Globe, Package, Clock } from "lucide-react";
import { Link } from "wouter";
import mapImage from "@assets/generated_images/global_supply_chain_abstract.png";
import heroVideo from "@assets/generated_videos/highway_traffic_at_night_time_lapse.mp4";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[100vh] flex items-center justify-center overflow-hidden bg-black">
          <div className="absolute inset-0 z-0">
            <video 
              autoPlay 
              muted 
              loop 
              playsInline
              className="w-full h-full object-cover opacity-50"
            >
              <source src={heroVideo} type="video/mp4" />
            </video>
            {/* Dark Grey Overlay */}
            <div className="absolute inset-0 bg-black/60" />
          </div>
          
          <div className="container relative z-10 px-4 text-white mt-20">
            <div className="max-w-4xl animate-in slide-in-from-bottom-4 fade-in duration-1000">
              <h1 className="text-5xl md:text-8xl font-heading font-extrabold leading-tight mb-6 tracking-tight">
                Moving Your <br/>Business <span className="text-accent">Forward.</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 mb-10 leading-relaxed max-w-2xl font-light">
                Premier logistics solutions connecting North America to the world. Reliable, efficient, and built for scale.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <Button size="lg" className="bg-accent hover:bg-accent/90 text-white text-lg px-10 h-14 rounded-sm font-bold uppercase tracking-wide border-0">
                    Get a Quote
                  </Button>
                </Link>
                <Link href="/what-we-do">
                  <Button size="lg" variant="outline" className="text-white border-white/20 hover:bg-white/10 text-lg px-10 h-14 rounded-sm font-bold uppercase tracking-wide backdrop-blur-sm">
                    Our Services
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section className="py-24 bg-background">
          <div className="container px-4 mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">
                Why Choose Pinnacle?
              </h2>
              <p className="text-muted-foreground text-lg">
                We deliver more than just cargo. We deliver peace of mind through our comprehensive logistics network.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <div className="group p-8 border border-white/5 rounded-lg bg-card hover:bg-card/80 hover:border-primary/50 transition-all duration-300 shadow-lg shadow-black/20">
                <div className="bg-primary/10 w-14 h-14 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <Globe className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">Global Reach</h3>
                <p className="text-gray-400 leading-relaxed group-hover:text-gray-300">
                  Extensive network covering key markets across North America and international shipping lanes.
                </p>
              </div>

              {/* Feature 2 */}
              <div className="group p-8 border border-white/5 rounded-lg bg-card hover:bg-card/80 hover:border-primary/50 transition-all duration-300 shadow-lg shadow-black/20">
                <div className="bg-primary/10 w-14 h-14 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <Clock className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">Time-Critical</h3>
                <p className="text-gray-400 leading-relaxed group-hover:text-gray-300">
                  Expedited shipping options for when your cargo absolutely needs to be there on time.
                </p>
              </div>

              {/* Feature 3 */}
              <div className="group p-8 border border-white/5 rounded-lg bg-card hover:bg-card/80 hover:border-primary/50 transition-all duration-300 shadow-lg shadow-black/20">
                <div className="bg-primary/10 w-14 h-14 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <Package className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">Secure Handling</h3>
                <p className="text-gray-400 leading-relaxed group-hover:text-gray-300">
                  State-of-the-art warehousing and tracking systems ensure your goods are always safe.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Image Break / CTA */}
        <section className="py-24 bg-secondary/30 relative overflow-hidden border-y border-white/5">
          <div className="container px-4 mx-auto flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/2">
              <img 
                src={mapImage} 
                alt="Global Logistics" 
                className="rounded-xl shadow-2xl shadow-black/50 transform md:-rotate-2 hover:rotate-0 transition-transform duration-500 opacity-90 hover:opacity-100"
              />
            </div>
            <div className="w-full md:w-1/2 space-y-6">
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-white">
                Integrated Supply Chain Solutions
              </h2>
              <div className="space-y-4">
                {[
                  "Customized freight solutions for every industry",
                  "Real-time tracking and advanced analytics",
                  "Dedicated account management support",
                  "Cross-border expertise and customs brokerage"
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                    <p className="text-lg text-gray-300">{item}</p>
                  </div>
                ))}
              </div>
              <div className="pt-4">
                <Link href="/about-us">
                  <Button variant="link" className="text-primary hover:text-primary/80 p-0 text-lg font-semibold flex items-center gap-2">
                    Learn more about our process <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-20 bg-background border-t border-white/5">
          <div className="container px-4 mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-white/5">
              <div>
                <div className="text-4xl md:text-5xl font-heading font-bold text-primary mb-2">25+</div>
                <div className="text-gray-400">Years Experience</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-heading font-bold text-primary mb-2">10k+</div>
                <div className="text-gray-400">Shipments Monthly</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-heading font-bold text-primary mb-2">50+</div>
                <div className="text-gray-400">Global Partners</div>
              </div>
              <div>
                <div className="text-4xl md:text-5xl font-heading font-bold text-primary mb-2">24/7</div>
                <div className="text-gray-400">Customer Support</div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
