import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, MapPin, Calendar } from "lucide-react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";

export function HeroSearch() {
  const [location, setLocation] = useLocation();
  const [searchParams, setSearchParams] = useState({
    from: "",
    to: "",
    date: ""
  });

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Navigate to quote page with params
    const params = new URLSearchParams(searchParams);
    setLocation(`/quote?${params.toString()}`);
  };

  return (
    <motion.div 
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.8 }}
      className="w-full max-w-4xl mx-auto bg-white rounded-full p-2 pl-6 shadow-[0_8px_30px_rgb(0,0,0,0.12)] flex flex-col md:flex-row items-center gap-2 md:gap-0 border border-gray-100"
    >
      {/* Ship From */}
      <div className="flex-1 w-full md:w-auto flex items-center relative group px-4 py-2 md:border-r border-gray-200">
        <div className="mr-3 text-accent">
          <MapPin className="w-5 h-5" />
        </div>
        <div className="flex flex-col w-full">
          <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-0.5">Ship From</label>
          <input 
            type="text"
            placeholder="City or Zip" 
            className="w-full bg-transparent border-none p-0 text-gray-900 font-medium focus:ring-0 focus:outline-none placeholder:text-gray-400 text-sm md:text-base"
            value={searchParams.from}
            onChange={(e) => setSearchParams({...searchParams, from: e.target.value})}
          />
        </div>
      </div>

      {/* Ship To */}
      <div className="flex-1 w-full md:w-auto flex items-center relative group px-4 py-2 md:border-r border-gray-200">
        <div className="mr-3 text-accent">
          <MapPin className="w-5 h-5" />
        </div>
        <div className="flex flex-col w-full">
          <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-0.5">Ship To</label>
          <input 
            type="text"
            placeholder="City or Zip" 
            className="w-full bg-transparent border-none p-0 text-gray-900 font-medium focus:ring-0 focus:outline-none placeholder:text-gray-400 text-sm md:text-base"
            value={searchParams.to}
            onChange={(e) => setSearchParams({...searchParams, to: e.target.value})}
          />
        </div>
      </div>

      {/* Departure Date */}
      <div className="flex-1 w-full md:w-auto flex items-center relative group px-4 py-2">
        <div className="mr-3 text-accent">
          <Calendar className="w-5 h-5" />
        </div>
        <div className="flex flex-col w-full">
          <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-0.5">Departure</label>
          <input 
            type="date"
            className="w-full bg-transparent border-none p-0 text-gray-900 font-medium focus:ring-0 focus:outline-none placeholder:text-gray-400 text-sm md:text-base"
            value={searchParams.date}
            onChange={(e) => setSearchParams({...searchParams, date: e.target.value})}
          />
        </div>
      </div>

      {/* Search Button */}
      <div className="p-1 w-full md:w-auto">
        <Button 
          onClick={handleSearch}
          className="w-full md:w-auto rounded-full bg-accent hover:bg-accent/90 text-white h-12 md:h-14 px-8 text-lg font-bold shadow-lg transition-all hover:scale-105 uppercase tracking-wide flex items-center justify-center gap-2"
        >
          <Search className="w-5 h-5" />
          <span>Get Quote</span>
        </Button>
      </div>
    </motion.div>
  );
}
