import { Navbar, Footer } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { useEffect, useState } from "react";
import { ArrowLeft, Truck, Package, MapPin, Calendar, FileText, CheckCircle2 } from "lucide-react";

export default function Quote() {
  const [location] = useLocation();
  const [formData, setFormData] = useState({
    from: "",
    to: "",
    date: "",
    loadType: "ltl",
    weight: "",
    dimensions: "",
    commodity: "",
    company: "",
    name: "",
    email: "",
    phone: ""
  });

  useEffect(() => {
    // Parse query params to pre-fill form
    const searchParams = new URLSearchParams(window.location.search);
    setFormData(prev => ({
      ...prev,
      from: searchParams.get("from") || "",
      to: searchParams.get("to") || "",
      date: searchParams.get("date") || ""
    }));
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />
      
      <main className="flex-grow pt-32 pb-20 px-4 md:px-6">
        <div className="max-w-6xl mx-auto">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-8"
          >
            <Button variant="ghost" className="mb-4 pl-0 hover:bg-transparent hover:text-accent" onClick={() => window.history.back()}>
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
            </Button>
            <h1 className="text-4xl md:text-5xl font-heading font-black text-[#283E4C] mb-4 uppercase">
              Request a <span className="text-accent">Quote</span>
            </h1>
            <p className="text-xl text-gray-500 max-w-2xl">
              Provide your shipment details below and our team will get back to you with a competitive rate within 2 hours.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Main Form */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-2 space-y-6"
            >
              {/* 1. Shipment Details */}
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                <div className="flex items-center mb-6">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent mr-4">
                    <Truck className="w-5 h-5" />
                  </div>
                  <h2 className="text-2xl font-bold text-[#283E4C]">Shipment Details</h2>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div className="space-y-2">
                    <Label>Pickup Location (Ship From)</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                      <Input 
                        className="pl-10 bg-gray-50 border-gray-200 h-12 rounded-xl focus:ring-accent focus:border-accent" 
                        placeholder="City, Zip, or Address"
                        value={formData.from}
                        onChange={(e) => setFormData({...formData, from: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label>Delivery Location (Ship To)</Label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                      <Input 
                        className="pl-10 bg-gray-50 border-gray-200 h-12 rounded-xl focus:ring-accent focus:border-accent" 
                        placeholder="City, Zip, or Address"
                        value={formData.to}
                        onChange={(e) => setFormData({...formData, to: e.target.value})}
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="space-y-2">
                    <Label>Ready Date</Label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                      <Input 
                        type="date"
                        className="pl-10 bg-gray-50 border-gray-200 h-12 rounded-xl focus:ring-accent focus:border-accent" 
                        value={formData.date}
                        onChange={(e) => setFormData({...formData, date: e.target.value})}
                      />
                    </div>
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label>Load Type</Label>
                    <Select defaultValue="ltl">
                      <SelectTrigger className="bg-gray-50 border-gray-200 h-12 rounded-xl focus:ring-accent focus:border-accent">
                        <SelectValue placeholder="Select load type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="ltl">LTL (Less Than Truckload)</SelectItem>
                        <SelectItem value="ftl">FTL (Full Truckload)</SelectItem>
                        <SelectItem value="flatbed">Flatbed</SelectItem>
                        <SelectItem value="container">Container / Drayage</SelectItem>
                        <SelectItem value="specialized">Specialized / Oversized</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* 2. Cargo Information */}
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                <div className="flex items-center mb-6">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent mr-4">
                    <Package className="w-5 h-5" />
                  </div>
                  <h2 className="text-2xl font-bold text-[#283E4C]">Cargo Information</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                   <div className="space-y-2">
                      <Label>Total Weight (lbs)</Label>
                      <Input 
                        type="number" 
                        placeholder="e.g. 5000"
                        className="bg-gray-50 border-gray-200 h-12 rounded-xl focus:ring-accent focus:border-accent" 
                      />
                   </div>
                   <div className="space-y-2 md:col-span-2">
                      <Label>Dimensions / Pallet Count</Label>
                      <Input 
                        placeholder="e.g. 4 Standard Pallets (48x40x48)"
                        className="bg-gray-50 border-gray-200 h-12 rounded-xl focus:ring-accent focus:border-accent" 
                      />
                   </div>
                </div>

                <div className="space-y-2 mb-6">
                  <Label>Commodity Description</Label>
                  <Textarea 
                    placeholder="Describe what you are shipping..."
                    className="bg-gray-50 border-gray-200 rounded-xl min-h-[100px] focus:ring-accent focus:border-accent" 
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox id="hazmat" />
                  <Label htmlFor="hazmat" className="font-normal cursor-pointer">This shipment contains Hazardous Materials</Label>
                </div>
              </div>

              {/* 3. Contact Info */}
              <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                <div className="flex items-center mb-6">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent mr-4">
                    <FileText className="w-5 h-5" />
                  </div>
                  <h2 className="text-2xl font-bold text-[#283E4C]">Contact Information</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label>Company Name</Label>
                    <Input className="bg-gray-50 border-gray-200 h-12 rounded-xl focus:ring-accent focus:border-accent" />
                  </div>
                  <div className="space-y-2">
                    <Label>Contact Name</Label>
                    <Input className="bg-gray-50 border-gray-200 h-12 rounded-xl focus:ring-accent focus:border-accent" />
                  </div>
                  <div className="space-y-2">
                    <Label>Email Address</Label>
                    <Input type="email" className="bg-gray-50 border-gray-200 h-12 rounded-xl focus:ring-accent focus:border-accent" />
                  </div>
                  <div className="space-y-2">
                    <Label>Phone Number</Label>
                    <Input type="tel" className="bg-gray-50 border-gray-200 h-12 rounded-xl focus:ring-accent focus:border-accent" />
                  </div>
                </div>
              </div>

              <Button size="lg" className="w-full bg-accent hover:bg-accent/90 text-white h-16 rounded-2xl text-xl font-bold shadow-lg uppercase tracking-wide">
                Submit Quote Request
              </Button>

            </motion.div>

            {/* Sidebar Info */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="lg:col-span-1 space-y-6"
            >
               <div className="bg-[#283E4C] rounded-3xl p-8 text-white shadow-lg">
                  <h3 className="text-2xl font-bold mb-4 uppercase">Why Choose MQB?</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-accent mr-3 mt-1 shrink-0" />
                      <span className="text-gray-300">Fast, reliable quotes within 2 hours</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-accent mr-3 mt-1 shrink-0" />
                      <span className="text-gray-300">Network of 50,000+ vetted carriers</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-accent mr-3 mt-1 shrink-0" />
                      <span className="text-gray-300">Real-time tracking and updates</span>
                    </li>
                    <li className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-accent mr-3 mt-1 shrink-0" />
                      <span className="text-gray-300">Dedicated account manager</span>
                    </li>
                  </ul>
               </div>

               <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                  <h3 className="text-xl font-bold text-[#283E4C] mb-4 uppercase">Need Help?</h3>
                  <p className="text-gray-500 mb-6">
                    Not sure what you need? Our logistics experts are here to help you find the right solution.
                  </p>
                  <div className="space-y-2">
                    <p className="font-bold text-[#283E4C]">Call Us:</p>
                    <a href="tel:1-800-555-0123" className="text-accent text-lg font-bold block hover:underline">1-800-555-0123</a>
                  </div>
                  <div className="space-y-2 mt-4">
                    <p className="font-bold text-[#283E4C]">Email Us:</p>
                    <a href="mailto:quotes@mqbworld.com" className="text-accent text-lg font-bold block hover:underline">quotes@mqbworld.com</a>
                  </div>
               </div>
            </motion.div>

          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
