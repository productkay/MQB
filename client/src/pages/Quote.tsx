import { Navbar, Footer } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useState } from "react";
import { ArrowRight, Search, Box, AlertCircle, MapPin, Truck, Ship, Plane } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Quote() {
  // Origin State
  const [originOpen, setOriginOpen] = useState(false);
  const [originType, setOriginType] = useState("Factory/Warehouse");
  const [originCountry, setOriginCountry] = useState("China");
  const [originCity, setOriginCity] = useState("");

  // Destination State
  const [destOpen, setDestOpen] = useState(false);
  const [destType, setDestType] = useState("Business address");
  const [destCountry, setDestCountry] = useState("United States");
  const [destCity, setDestCity] = useState("");

  // Load State
  const [loadOpen, setLoadOpen] = useState(false);
  const [loadMode, setLoadMode] = useState("loose"); // loose | container
  const [units, setUnits] = useState("1");
  const [packageType, setPackageType] = useState("Pallets");
  const [dims, setDims] = useState({ l: "", w: "", h: "", unit: "CM" });
  const [weight, setWeight] = useState({ val: "", unit: "KG" });

  // Goods State
  const [goodsOpen, setGoodsOpen] = useState(false);
  const [goodsValue, setGoodsValue] = useState("");
  const [goodsCurrency, setGoodsCurrency] = useState("USD");
  const [isHazardous, setIsHazardous] = useState(false);
  const [readiness, setReadiness] = useState("");

  // Helper to close popovers
  const closeAll = () => {
    setOriginOpen(false);
    setDestOpen(false);
    setLoadOpen(false);
    setGoodsOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
      <Navbar />
      
      {/* Hero Section */}
      <div className="bg-[#2B4C8C] pt-32 pb-48 px-4 md:px-8 text-white relative">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">Where would you like to ship?</h1>
          <p className="text-sky-100 text-sm md:text-base mb-8">Start searching to compare, book and manage your freight, all on one platform</p>

          {/* Main Search Bar Container */}
          <div className="bg-white rounded-lg shadow-xl flex flex-col md:flex-row items-stretch p-1 md:p-0 text-slate-900 relative z-20">
            
            {/* Origin Segment */}
            <Popover open={originOpen} onOpenChange={setOriginOpen}>
              <PopoverTrigger asChild>
                <button className={cn(
                  "flex-1 text-left p-4 border-b md:border-b-0 md:border-r border-slate-200 hover:bg-slate-50 transition-colors group relative",
                  originOpen && "bg-slate-100 ring-2 ring-inset ring-blue-600 rounded-t-lg md:rounded-l-lg md:rounded-tr-none z-10"
                )}>
                  <div className="flex items-center gap-1 mb-1">
                     <span className={cn("text-xs font-bold uppercase", !originCity ? "text-red-500" : "text-slate-500")}>Origin</span>
                     {!originCity && <AlertCircle className="w-3 h-3 text-red-500" />}
                  </div>
                  <div className="text-sm font-medium truncate text-slate-800">
                    {originType} | {originCountry}
                  </div>
                  {originCity && <div className="text-xs text-slate-500 truncate">{originCity}</div>}
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-[400px] p-6" align="start" sideOffset={5}>
                <h3 className="font-bold text-lg mb-4 text-slate-800">Where are you shipping from?</h3>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold text-slate-500">Type</Label>
                    <Select value={originType} onValueChange={setOriginType}>
                      <SelectTrigger className="h-10">
                         <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Factory/Warehouse">Factory/Warehouse</SelectItem>
                        <SelectItem value="Business address">Business address</SelectItem>
                        <SelectItem value="Port">Port</SelectItem>
                        <SelectItem value="Airport">Airport</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold text-slate-500">Country</Label>
                    <Select value={originCountry} onValueChange={setOriginCountry}>
                      <SelectTrigger className="h-10">
                         <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="China">🇨🇳 China</SelectItem>
                        <SelectItem value="United States">🇺🇸 United States</SelectItem>
                        <SelectItem value="India">🇮🇳 India</SelectItem>
                        <SelectItem value="Vietnam">🇻🇳 Vietnam</SelectItem>
                        <SelectItem value="Germany">🇩🇪 Germany</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-1.5 mb-6">
                   <Label className="text-xs font-semibold text-slate-500">Address</Label>
                   <div className="flex gap-2">
                     <Input 
                        placeholder="Enter city or zip code" 
                        value={originCity}
                        onChange={(e) => setOriginCity(e.target.value)}
                        className="h-10"
                     />
                     <Button size="icon" className="h-10 w-10 bg-blue-600 hover:bg-blue-700" onClick={() => setOriginOpen(false)}>
                       <ArrowRight className="w-4 h-4" />
                     </Button>
                   </div>
                </div>
                <div className="pt-4 border-t border-slate-100">
                   <p className="text-xs text-slate-500 font-medium mb-2">My recent searches</p>
                   <a href="#" className="text-sm text-blue-600 hover:underline font-medium">Log in / Sign up</a>
                   <span className="text-xs text-slate-400 ml-2">Access your searches on any device</span>
                </div>
              </PopoverContent>
            </Popover>

            {/* Destination Segment */}
            <Popover open={destOpen} onOpenChange={setDestOpen}>
              <PopoverTrigger asChild>
                <button className={cn(
                  "flex-1 text-left p-4 border-b md:border-b-0 md:border-r border-slate-200 hover:bg-slate-50 transition-colors group relative",
                  destOpen && "bg-slate-100 ring-2 ring-inset ring-blue-600 z-10"
                )}>
                  <div className="flex items-center gap-1 mb-1">
                     <span className={cn("text-xs font-bold uppercase", !destCity ? "text-red-500" : "text-slate-500")}>Destination</span>
                     {!destCity && <AlertCircle className="w-3 h-3 text-red-500" />}
                  </div>
                  <div className="text-sm font-medium truncate text-slate-800">
                    {destType} | {destCountry}
                  </div>
                   {destCity && <div className="text-xs text-slate-500 truncate">{destCity}</div>}
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-[400px] p-6" align="start" sideOffset={5}>
                 <h3 className="font-bold text-lg mb-4 text-slate-800">Where are you shipping to?</h3>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold text-slate-500">Type</Label>
                    <Select value={destType} onValueChange={setDestType}>
                      <SelectTrigger className="h-10">
                         <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Business address">Business address</SelectItem>
                        <SelectItem value="Amazon FBA">Amazon FBA</SelectItem>
                        <SelectItem value="Private Residence">Private Residence</SelectItem>
                        <SelectItem value="Port">Port</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs font-semibold text-slate-500">Country</Label>
                    <Select value={destCountry} onValueChange={setDestCountry}>
                      <SelectTrigger className="h-10">
                         <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="United States">🇺🇸 United States</SelectItem>
                        <SelectItem value="Canada">🇨🇦 Canada</SelectItem>
                        <SelectItem value="United Kingdom">🇬🇧 United Kingdom</SelectItem>
                        <SelectItem value="Australia">🇦🇺 Australia</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-1.5 mb-6">
                   <Label className="text-xs font-semibold text-slate-500">Address</Label>
                   <div className="flex gap-2">
                     <Input 
                        placeholder="Enter city or zip code" 
                        value={destCity}
                        onChange={(e) => setDestCity(e.target.value)}
                        className="h-10"
                     />
                     <Button size="icon" className="h-10 w-10 bg-blue-600 hover:bg-blue-700" onClick={() => setDestOpen(false)}>
                       <ArrowRight className="w-4 h-4" />
                     </Button>
                   </div>
                </div>
              </PopoverContent>
            </Popover>

            {/* Load Segment */}
            <Popover open={loadOpen} onOpenChange={setLoadOpen}>
              <PopoverTrigger asChild>
                <button className={cn(
                  "flex-[1.2] text-left p-4 border-b md:border-b-0 md:border-r border-slate-200 hover:bg-slate-50 transition-colors group relative",
                  loadOpen && "bg-slate-100 ring-2 ring-inset ring-blue-600 z-10"
                )}>
                  <div className="flex items-center gap-1 mb-1">
                     <span className="text-xs font-bold uppercase text-slate-500">Load</span>
                  </div>
                  <div className="text-sm font-medium truncate text-slate-800">
                    {units} Unit{parseInt(units) > 1 ? 's' : ''} | Total: 0 cbm, 0 kg
                  </div>
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-[500px] p-6" align="start" sideOffset={5}>
                <div className="flex items-center justify-between mb-4">
                   <h3 className="font-bold text-lg text-slate-800">What are you shipping?</h3>
                </div>
                
                <Tabs defaultValue="loose" className="w-full" onValueChange={setLoadMode}>
                  <TabsList className="grid w-full grid-cols-2 mb-6">
                    <TabsTrigger value="loose" className="flex items-center gap-2"><Box className="w-4 h-4" /> Loose Cargo</TabsTrigger>
                    <TabsTrigger value="containers" className="flex items-center gap-2"><Ship className="w-4 h-4" /> Containers</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="loose" className="space-y-6">
                    <RadioGroup defaultValue="unit_type" className="flex gap-6 mb-4">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="unit_type" id="r1" />
                        <Label htmlFor="r1" className="font-normal">Calculate by unit type</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="total" id="r2" />
                        <Label htmlFor="r2" className="font-normal">Calculate by total shipment</Label>
                      </div>
                    </RadioGroup>

                    <div className="flex gap-4">
                      <div className="flex-1 space-y-1.5">
                        <Label className="text-xs font-semibold text-slate-500">Package type</Label>
                        <div className="flex rounded-md shadow-sm">
                           <button 
                             className={cn("flex-1 px-3 py-2 text-sm border border-r-0 rounded-l-md focus:z-10", packageType === "Pallets" ? "bg-blue-50 border-blue-200 text-blue-700 font-medium" : "bg-white border-slate-300 text-slate-700")}
                             onClick={() => setPackageType("Pallets")}
                           >
                             Pallets
                           </button>
                           <button 
                             className={cn("flex-1 px-3 py-2 text-sm border rounded-r-md focus:z-10", packageType === "Boxes" ? "bg-blue-50 border-blue-200 text-blue-700 font-medium" : "bg-white border-slate-300 text-slate-700")}
                             onClick={() => setPackageType("Boxes")}
                           >
                             Boxes/Crates
                           </button>
                        </div>
                      </div>
                      <div className="w-24 space-y-1.5">
                        <Label className="text-xs font-semibold text-slate-500"># of units</Label>
                        <Input type="number" value={units} onChange={(e) => setUnits(e.target.value)} className="h-10" />
                      </div>
                    </div>

                    {packageType === "Pallets" && (
                       <div className="space-y-1.5">
                          <Label className="text-xs font-semibold text-slate-500">Pallet type</Label>
                          <Select defaultValue="standard">
                            <SelectTrigger className="h-10">
                               <SelectValue placeholder="Select pallet type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="standard">48x40 inches (Standard)</SelectItem>
                              <SelectItem value="euro">120x80 cm (Euro)</SelectItem>
                              <SelectItem value="custom">Custom Dimensions</SelectItem>
                            </SelectContent>
                          </Select>
                       </div>
                    )}

                    <div className="grid grid-cols-2 gap-4">
                       <div className="space-y-1.5">
                          <Label className="text-xs font-semibold text-slate-500">Dimensions (L×W×H per unit)</Label>
                          <div className="flex">
                             <Input placeholder="L" className="rounded-r-none border-r-0 h-10 px-2" value={dims.l} onChange={e => setDims({...dims, l: e.target.value})} />
                             <Input placeholder="W" className="rounded-none border-r-0 h-10 px-2" value={dims.w} onChange={e => setDims({...dims, w: e.target.value})} />
                             <Input placeholder="H" className="rounded-none border-r-0 h-10 px-2" value={dims.h} onChange={e => setDims({...dims, h: e.target.value})} />
                             <div className="bg-slate-50 border border-slate-300 rounded-r-md px-2 flex items-center text-sm text-slate-500 font-medium h-10">CM</div>
                          </div>
                       </div>
                       <div className="space-y-1.5">
                          <Label className="text-xs font-semibold text-slate-500">Weight (Per unit)</Label>
                          <div className="flex">
                             <Input placeholder="0" className="rounded-r-none border-r-0 h-10" value={weight.val} onChange={e => setWeight({...weight, val: e.target.value})} />
                             <div className="bg-slate-50 border border-slate-300 rounded-r-md px-3 flex items-center text-sm text-slate-500 font-medium h-10">KG</div>
                          </div>
                       </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="containers">
                     <div className="p-4 text-center text-slate-500 bg-slate-50 rounded-lg border border-dashed border-slate-200">
                        Container selection options would go here
                     </div>
                  </TabsContent>
                </Tabs>

                <div className="flex justify-between items-center mt-6 pt-4 border-t border-slate-100">
                   <Button variant="outline" className="text-blue-600 border-blue-200 hover:bg-blue-50 h-10">
                     + Add Another Load
                   </Button>
                   <Button className="bg-blue-700 hover:bg-blue-800 h-10 px-6" onClick={() => setLoadOpen(false)}>
                     Confirm
                   </Button>
                </div>
              </PopoverContent>
            </Popover>

            {/* Goods Segment */}
            <Popover open={goodsOpen} onOpenChange={setGoodsOpen}>
              <PopoverTrigger asChild>
                <button className={cn(
                  "flex-1 text-left p-4 border-b md:border-b-0 md:border-r border-slate-200 hover:bg-slate-50 transition-colors group relative",
                  goodsOpen && "bg-slate-100 ring-2 ring-inset ring-blue-600 z-10"
                )}>
                  <div className="flex items-center gap-1 mb-1">
                     <span className={cn("text-xs font-bold uppercase", !goodsValue ? "text-red-500" : "text-slate-500")}>Goods</span>
                     {!goodsValue && <AlertCircle className="w-3 h-3 text-red-500" />}
                  </div>
                  <div className="text-sm font-medium truncate text-slate-800">
                    {goodsValue ? `${goodsCurrency} ${goodsValue}` : "Tell us about your goods"}
                  </div>
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-[400px] p-6" align="start" sideOffset={5}>
                <h3 className="font-bold text-lg mb-4 text-slate-800">Tell us about your goods</h3>
                
                <div className="space-y-4">
                   <div className="space-y-1.5">
                      <Label className="text-xs font-semibold text-slate-500">Goods value</Label>
                      <div className="flex">
                         <Input 
                           placeholder="0.00" 
                           className="rounded-r-none border-r-0 h-10" 
                           value={goodsValue}
                           onChange={(e) => setGoodsValue(e.target.value)}
                         />
                         <Select value={goodsCurrency} onValueChange={setGoodsCurrency}>
                            <SelectTrigger className="w-24 rounded-l-none h-10 bg-slate-50">
                               <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                               <SelectItem value="USD">USD</SelectItem>
                               <SelectItem value="EUR">EUR</SelectItem>
                               <SelectItem value="GBP">GBP</SelectItem>
                               <SelectItem value="CNY">CNY</SelectItem>
                            </SelectContent>
                         </Select>
                      </div>
                      {!goodsValue && <p className="text-xs text-red-500">Required</p>}
                   </div>

                   <div className="flex items-start space-x-2 py-2">
                      <Checkbox id="hazardous" checked={isHazardous} onCheckedChange={(c) => setIsHazardous(!!c)} />
                      <Label htmlFor="hazardous" className="font-normal text-sm leading-tight">
                        Personal Shipment or contains hazardous goods
                      </Label>
                   </div>

                   <div className="space-y-1.5">
                      <Label className="text-xs font-semibold text-slate-500">Are your goods ready?</Label>
                      <Select value={readiness} onValueChange={setReadiness}>
                        <SelectTrigger className="h-10">
                           <SelectValue placeholder="Select timeframe" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="ready">Yes, ready for pickup</SelectItem>
                          <SelectItem value="week">Within a week</SelectItem>
                          <SelectItem value="2weeks">Within 2 weeks</SelectItem>
                          <SelectItem value="month">Within a month</SelectItem>
                        </SelectContent>
                      </Select>
                      {!readiness && <p className="text-xs text-red-500">Required</p>}
                   </div>
                </div>

                <div className="flex justify-end mt-6 pt-4">
                   <Button className="bg-blue-700 hover:bg-blue-800 h-10 px-6" onClick={() => setGoodsOpen(false)}>
                     Confirm
                   </Button>
                </div>
              </PopoverContent>
            </Popover>

            {/* Search Button Segment */}
            <div className="p-2 flex items-center justify-center md:justify-end">
               <Button className="h-12 w-full md:w-14 rounded-md bg-transparent hover:bg-slate-100 text-slate-400 hover:text-blue-600 shadow-none">
                 <Search className="w-6 h-6" />
               </Button>
            </div>

          </div>
        </div>
      </div>

      {/* Content Section (Placeholder for results or marketing) */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
         <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-100">
            <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-4">
              <Truck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-lg mb-2">Manage your shipments</h3>
            <p className="text-slate-600 text-sm mb-4">Once you make your first booking, we make it easy to manage your shipment.</p>
            <a href="#" className="text-sm text-blue-600 font-medium hover:underline">Learn more</a>
         </div>

         <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-100">
            <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mb-4">
              <Box className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-lg mb-2">Instant Quotes</h3>
            <p className="text-slate-600 text-sm mb-4">Get guaranteed quotes from top logistics providers in seconds.</p>
            <a href="#" className="text-sm text-blue-600 font-medium hover:underline">How it works</a>
         </div>

         <div className="bg-white p-6 rounded-lg shadow-sm border border-slate-100">
            <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center mb-4">
              <Truck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-lg mb-2">24/7 Support</h3>
            <p className="text-slate-600 text-sm mb-4">Our logistics experts are here to help you every step of the way.</p>
            <a href="#" className="text-sm text-blue-600 font-medium hover:underline">Contact us</a>
         </div>
      </div>

      <Footer />
    </div>
  );
}