import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Phone, Truck } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: "Home", path: "/" },
    { label: "About Us", path: "/about-us" },
    { label: "What We Do", path: "/what-we-do" },
    { label: "Contact", path: "/contact" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/">
          <a className="flex items-center gap-2 group">
            <div className="bg-primary p-2 rounded-sm group-hover:bg-primary/90 transition-colors">
              <Truck className="h-6 w-6 text-white" />
            </div>
            <span className="font-heading font-bold text-xl md:text-2xl text-primary tracking-tight uppercase">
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
                  location === item.path ? "text-accent font-semibold" : "text-foreground"
                }`}
              >
                {item.label}
              </a>
            </Link>
          ))}
          <Link href="/contact">
            <Button className="bg-primary hover:bg-primary/90 text-white font-semibold">
              Get a Quote
            </Button>
          </Link>
        </nav>

        {/* Mobile Nav */}
        <div className="md:hidden">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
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
    <footer className="bg-primary text-primary-foreground">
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
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Providing top-tier logistics and supply chain solutions across North America. Reliable, efficient, and customer-focused.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link href="/"><a className="text-primary-foreground/80 hover:text-white hover:underline transition-all">Home</a></Link></li>
              <li><Link href="/about-us"><a className="text-primary-foreground/80 hover:text-white hover:underline transition-all">About Us</a></Link></li>
              <li><Link href="/what-we-do"><a className="text-primary-foreground/80 hover:text-white hover:underline transition-all">Services</a></Link></li>
              <li><Link href="/contact"><a className="text-primary-foreground/80 hover:text-white hover:underline transition-all">Contact</a></Link></li>
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6">Our Services</h3>
            <ul className="space-y-3">
              <li className="text-primary-foreground/80">Freight Forwarding</li>
              <li className="text-primary-foreground/80">Warehousing</li>
              <li className="text-primary-foreground/80">Supply Chain Management</li>
              <li className="text-primary-foreground/80">Last Mile Delivery</li>
            </ul>
          </div>

          {/* Column 4: Contact */}
          <div>
            <h3 className="font-heading font-bold text-lg mb-6">Contact Us</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Phone className="h-5 w-5 text-accent mt-0.5" />
                <div>
                  <p className="font-semibold">Head Office</p>
                  <p className="text-primary-foreground/80 text-sm">1-800-PINNACLE</p>
                  <p className="text-primary-foreground/80 text-sm mt-1">info@pinnaclelogistics.ca</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-primary-foreground/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/60">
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
