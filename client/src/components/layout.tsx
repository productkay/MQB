import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Phone } from "lucide-react";
import { useState, useEffect } from "react";
import logoImage from "@assets/2e319828-0c84-424c-b5a0-f58f6f2f9f3d-removebg-preview_1764616477753.png";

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
          ? "bg-background/95 backdrop-blur-md border-b border-white/10 shadow-lg" 
          : "bg-transparent border-transparent"
      }`}
    >
      <div className="container mx-auto px-4 h-24 flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <a className="flex items-center gap-3 group">
            <img 
              src={logoImage} 
              alt="MQB World Logistics" 
              className="h-10 md:h-12 w-auto object-contain brightness-0 invert" 
            />
            <span className="font-heading font-black text-xl md:text-2xl tracking-tighter uppercase flex flex-col leading-none md:block md:leading-normal">
               <span className="text-[#27ACE2]">MQB World</span> <span className="text-white">Logistics</span>
            </span>
          </a>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link key={item.path} href={item.path}>
              <a 
                className={`text-sm font-medium tracking-wide uppercase transition-all hover:text-accent ${
                  location === item.path 
                    ? "text-accent font-bold" 
                    : "text-white/80"
                }`}
              >
                {item.label}
              </a>
            </Link>
          ))}
          <Link href="/contact">
            <Button className="bg-white text-black hover:bg-gray-200 rounded-full px-6 font-bold transition-transform hover:scale-105">
              Get a Quote
            </Button>
          </Link>
        </nav>

        {/* Mobile Nav */}
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent className="bg-black/95 border-white/10 text-white">
              <div className="flex flex-col gap-8 mt-10">
                {navItems.map((item) => (
                  <Link key={item.path} href={item.path}>
                    <a 
                      onClick={() => setIsOpen(false)}
                      className={`text-2xl font-heading font-bold transition-colors hover:text-accent ${
                        location === item.path ? "text-accent" : "text-white"
                      }`}
                    >
                      {item.label}
                    </a>
                  </Link>
                ))}
                <Button className="w-full bg-accent hover:bg-accent/90 text-white rounded-full h-12 text-lg font-bold">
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
    <footer className="bg-black text-white border-t border-white/10">
      <div className="container mx-auto px-4 py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Column 1: Brand */}
          <div className="space-y-6">
            <Link href="/">
              <a className="block">
                <div className="flex items-center gap-3">
                  <img 
                    src={logoImage} 
                    alt="MQB World Logistics" 
                    className="h-10 w-auto object-contain brightness-0 invert" 
                  />
                  <span className="font-heading font-black text-xl tracking-tighter uppercase">
                    <span className="text-[#27ACE2]">MQB World</span> <span className="text-white">Logistics</span>
                  </span>
                </div>
              </a>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
              Providing top-tier logistics and supply chain solutions across North America. Reliable, efficient, and customer-focused.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6 text-white tracking-wider">QUICK LINKS</h3>
            <ul className="space-y-4">
              <li><Link href="/"><a className="text-gray-400 hover:text-accent hover:pl-2 transition-all">Home</a></Link></li>
              <li><Link href="/about-us"><a className="text-gray-400 hover:text-accent hover:pl-2 transition-all">About Us</a></Link></li>
              <li><Link href="/what-we-do"><a className="text-gray-400 hover:text-accent hover:pl-2 transition-all">Services</a></Link></li>
              <li><Link href="/contact"><a className="text-gray-400 hover:text-accent hover:pl-2 transition-all">Contact</a></Link></li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6 text-white tracking-wider">SERVICES</h3>
            <ul className="space-y-4">
              <li className="text-gray-400 hover:text-white transition-colors cursor-default">Freight Forwarding</li>
              <li className="text-gray-400 hover:text-white transition-colors cursor-default">Warehousing</li>
              <li className="text-gray-400 hover:text-white transition-colors cursor-default">Supply Chain Management</li>
              <li className="text-gray-400 hover:text-white transition-colors cursor-default">Last Mile Delivery</li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6 text-white tracking-wider">CONTACT</h3>
            <div className="space-y-4">
              <div>
                <p className="text-white font-bold mb-1">Head Office</p>
                <p className="text-gray-400 text-sm">1-800-PINNACLE</p>
                <p className="text-gray-400 text-sm">info@mqbworld.com</p>
              </div>
              <div>
                 <p className="text-white font-bold mb-1">Location</p>
                 <p className="text-gray-400 text-sm">Toronto, ON, Canada</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} MQB World Logistics. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
