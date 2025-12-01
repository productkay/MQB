import { Navbar, Footer } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle2, Globe, Package, Clock, Truck, Ship, Warehouse } from "lucide-react";
import { Link } from "wouter";
import heroVideo from "@assets/generated_videos/aerial_container_port_timelapse.mp4";
import truckImage from "@assets/generated_images/autonomous_truck_on_highway.png";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-foreground font-sans">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero Section - Classic Corporate Style */}
        <section className="relative h-[85vh] flex items-center justify-center overflow-hidden bg-primary">
          {/* Background Video */}
          <div className="absolute inset-0 z-0">
            <video 
              autoPlay 
              muted 
              loop 
              playsInline
              className="w-full h-full object-cover opacity-60"
            >
              <source src={heroVideo} type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/60 to-transparent" />
          </div>
          
          <div className="container relative z-10 px-4 md:px-6">
            <div className="max-w-3xl animate-in slide-in-from-bottom-4 fade-in duration-700">
              <h1 className="text-5xl md:text-7xl font-heading font-bold leading-tight text-white mb-6 drop-shadow-sm">
                Reliable Logistics <br/>
                <span className="text-accent">Global Solutions</span>
              </h1>
              <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed font-light max-w-2xl">
                Providing top-tier transportation, warehousing, and supply chain management services across North America and beyond.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <Button size="lg" className="bg-accent hover:bg-accent/90 text-white text-lg px-8 h-14 rounded-sm font-bold uppercase tracking-wide shadow-md">
                    Get a Quote
                  </Button>
                </Link>
                <Link href="/what-we-do">
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary text-lg px-8 h-14 rounded-sm font-bold uppercase tracking-wide bg-transparent">
                    Our Services
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Introduction / About Teaser */}
        <section className="py-24 bg-white">
          <div className="container px-4 mx-auto">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="lg:w-1/2">
                <div className="relative">
                  <div className="absolute -top-4 -left-4 w-24 h-24 bg-accent/10 z-0"></div>
                  <img 
                    src={truckImage} 
                    alt="Pinnacle Truck" 
                    className="relative z-10 rounded-sm shadow-xl w-full object-cover"
                  />
                  <div className="absolute -bottom-4 -right-4 w-full h-full border-2 border-primary z-20 pointer-events-none"></div>
                </div>
              </div>
              <div className="lg:w-1/2">
                <h4 className="text-accent font-bold uppercase tracking-widest mb-2">Who We Are</h4>
                <h2 className="text-4xl font-heading font-bold text-primary mb-6">Pinnacle Logistics</h2>
                <p className="text-gray-600 text-lg leading-relaxed mb-6">
                  We are a premier logistics provider dedicated to simplifying your supply chain. With a fleet of modern vehicles and a network of strategic partners, we ensure your cargo reaches its destination safely and on time.
                </p>
                <ul className="space-y-4 mb-8">
                  {[
                    "Cross-Border Freight Specialists",
                    "24/7 Dispatch & Tracking",
                    "Custom Warehousing Solutions",
                    "Dedicated Fleet Services"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-accent" />
                      <span className="text-primary font-medium text-lg">{item}</span>
                    </li>
                  ))}
                </ul>
                <Link href="/about-us">
                  <Button variant="link" className="text-primary hover:text-accent p-0 text-lg font-bold flex items-center gap-2">
                    Learn More About Us <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Services Grid - Corporate Style */}
        <section className="py-24 bg-gray-50">
          <div className="container px-4 mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h4 className="text-accent font-bold uppercase tracking-widest mb-2">What We Do</h4>
              <h2 className="text-4xl font-heading font-bold text-primary mb-4">Comprehensive Logistics Services</h2>
              <p className="text-gray-600 text-lg">
                From single pallet shipments to complex supply chain management, we have the expertise to handle it all.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: Truck,
                  title: "Transportation",
                  desc: "Reliable FTL and LTL trucking services across Canada, USA, and Mexico."
                },
                {
                  icon: Warehouse,
                  title: "Warehousing",
                  desc: "Secure storage, cross-docking, and inventory management in our modern facilities."
                },
                {
                  icon: Globe,
                  title: "Freight Forwarding",
                  desc: "Seamless international shipping solutions via air, ocean, and rail."
                }
              ].map((service, idx) => (
                <div key={idx} className="bg-white p-10 rounded-sm shadow-md border-b-4 border-transparent hover:border-accent transition-all hover:-translate-y-1 group">
                  <div className="mb-6 text-primary group-hover:text-accent transition-colors">
                    <service.icon className="w-12 h-12" />
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-primary mb-4">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {service.desc}
                  </p>
                  <Link href="/what-we-do">
                    <a className="inline-flex items-center text-primary font-bold hover:text-accent transition-colors">
                      Read More <ArrowRight className="w-4 h-4 ml-2" />
                    </a>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Bar */}
        <section className="py-16 bg-primary text-white">
          <div className="container px-4 mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { number: "15+", label: "Years in Business" },
                { number: "500+", label: "Trucks in Network" },
                { number: "10k+", label: "Successful Deliveries" },
                { number: "99%", label: "On-Time Performance" }
              ].map((stat, i) => (
                <div key={i} className="p-4">
                  <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.number}</div>
                  <div className="text-accent font-bold uppercase tracking-wider text-sm">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 bg-white text-center">
          <div className="container px-4 mx-auto">
            <h2 className="text-4xl font-heading font-bold text-primary mb-6">Ready to Move Your Cargo?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-10">
              Contact our team today for a competitive quote and experience the Pinnacle difference.
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-white text-xl px-10 h-16 rounded-sm font-bold uppercase tracking-wide shadow-lg">
                Contact Us Today
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
