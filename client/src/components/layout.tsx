import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Phone, Truck } from "lucide-react";
import { useState, useEffect } from "react";

export function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", path: "/" },
    { label: "About Us", path: "/about-us" },
    { label: "What We Do", path: "/what-we-do" },
    { label: "Contact", path: "/contact" },
  ];

  return (
    <header 
      className={`fixed top-0 z-50 w-full transition-all duration-300 ${
        isScrolled 
          ? "bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b shadow-sm" 
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <a className="flex items-center gap-2 group">
            <div className={`p-2 rounded-sm transition-colors ${isScrolled ? "bg-primary group-hover:bg-primary/90" : "bg-white/10 backdrop-blur-sm group-hover:bg-white/20"}`}>
              <Truck className={`h-6 w-6 ${isScrolled ? "text-white" : "text-white"}`} />
            </div>
            <span className={`font-heading font-bold text-xl md:text-2xl tracking-tight uppercase transition-colors ${isScrolled ? "text-primary" : "text-white"}`}>
              Pinnacle <span className="text-accent">Logistics</span>
            </span>
          </a>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link key={item.path} href={item.path}>
              <a 
                className={`text-sm font-medium transition-colors hover:text-accent ${
                  location === item.path 
                    ? "text-accent font-semibold" 
                    : isScrolled ? "text-foreground" : "text-white/90"
                }`}
              >
                {item.label}
              </a>
            </Link>
          ))}
          <Link href="/contact">
            <Button className={`${isScrolled ? "bg-primary hover:bg-primary/90" : "bg-accent hover:bg-accent/90"} text-white font-semibold transition-colors`}>
              Get a Quote
            </Button>
          </Link>
        </nav>

        {/* Mobile Nav */}
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className={isScrolled ? "text-foreground" : "text-white hover:bg-white/10"}>
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <div className="flex flex-col gap-6 mt-10">
                {navItems.map((item) => (
                  <Link key={item.path} href={item.path}>
                    <a 
                      onClick={() => setIsOpen(false)}
                      className={`text-lg font-medium transition-colors hover:text-accent ${
                        location === item.path ? "text-accent" : "text-foreground"
                      }`}
                    >
                      {item.label}
                    </a>
                  </Link>
                ))}
                <Button className="w-full bg-primary hover:bg-primary/90 text-white">
                  Get a Quote
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="bg-[#2A2A2A] text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Truck className="h-6 w-6 text-accent" />
              <span className="font-heading font-bold text-xl tracking-tight uppercase">
                Pinnacle <span className="text-accent">Logistics</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Providing top-tier logistics and supply chain solutions across North America. Reliable, efficient, and customer-focused.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6 text-white">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link href="/"><a className="text-gray-400 hover:text-accent hover:underline transition-all">Home</a></Link></li>
              <li><Link href="/about-us"><a className="text-gray-400 hover:text-accent hover:underline transition-all">About Us</a></Link></li>
              <li><Link href="/what-we-do"><a className="text-gray-400 hover:text-accent hover:underline transition-all">Services</a></Link></li>
              <li><Link href="/contact"><a className="text-gray-400 hover:text-accent hover:underline transition-all">Contact</a></Link></li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6 text-white">Our Services</h3>
            <ul className="space-y-3">
              <li className="text-gray-400">Freight Forwarding</li>
              <li className="text-gray-400">Warehousing</li>
              <li className="text-gray-400">Supply Chain Management</li>
              <li className="text-gray-400">Last Mile Delivery</li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6 text-white">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-accent mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Head Office</p>
                  <p className="text-gray-400 text-sm">1-800-PINNACLE</p>
                  <p className="text-gray-400 text-sm mt-1">info@pinnaclelogistics.ca</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Pinnacle Logistics. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
