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
import { ArrowLeft, MapPin, Trash2, Info } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

type LoadType = "ltl" | "ftl" | "flatbed" | "container" | "parcel";

export default function Quote() {
  const [location] = useLocation();
  const [loadType, setLoadType] = useState<LoadType>("ltl");
  
  // Common State
  const [pickupDate, setPickupDate] = useState("");
  const [pickupLocation, setPickupLocation] = useState("");
  const [deliveryLocation, setDeliveryLocation] = useState("");

  // LTL State
  const [ltlItems, setLtlItems] = useState([
    { description: "", quantity: "", unit: "Pallets", length: "", width: "", height: "", dimUnit: "IN", weight: "", weightUnit: "LB", class: "None", hazmat: false, nonStackable: false }
  ]);
  const [ltlTempControl, setLtlTempControl] = useState("None (Not Required)");

  // Flatbed State
  const [flatbedData, setFlatbedData] = useState({
    description: "",
    length: "", width: "", height: "", dimUnit: "IN",
    weight: "", weightUnit: "LB",
    truckType: "Flatbed",
    instructions: ""
  });

  // Container State
  const [containerData, setContainerData] = useState({
    description: "",
    type: "Empty",
    quantity: "",
    size: "40' Standard",
    weight: "", weightUnit: "LB",
    hazmat: false,
    instructions: ""
  });

  // Parcel State
  const [parcelItems, setParcelItems] = useState([
    { description: "", quantity: "", unit: "BOX", length: "", width: "", height: "", dimUnit: "IN", weight: "", weightUnit: "LB", declaredValue: "", currency: "CAD", hazmat: false }
  ]);

  useEffect(() => {
    const searchParams = new URLSearchParams(window.location.search);
    setPickupLocation(searchParams.get("from") || "");
    setDeliveryLocation(searchParams.get("to") || "");
    setPickupDate(searchParams.get("date") || "");
  }, []);

  // Helper to calculate total weight (mock logic)
  const calculateTotalWeight = () => {
    if (loadType === "ltl") {
      return ltlItems.reduce((acc, item) => acc + (parseFloat(item.weight) || 0) * (parseFloat(item.quantity) || 1), 0);
    }
    if (loadType === "flatbed") return parseFloat(flatbedData.weight) || 0;
    if (loadType === "container") return (parseFloat(containerData.weight) || 0) * (parseFloat(containerData.quantity) || 1);
    if (loadType === "parcel") {
      return parcelItems.reduce((acc, item) => acc + (parseFloat(item.weight) || 0) * (parseFloat(item.quantity) || 1), 0);
    }
    return 0;
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-100 text-slate-900 font-sans">
      <Navbar />
      
      <main className="flex-grow flex items-start justify-center py-32 px-4">
        <section className="w-full max-w-5xl bg-white shadow-sm border border-slate-200 rounded-lg">
          
          {/* Header / Pickup & Delivery Location Section (Preserved per request) */}
           <div className="p-6 md:p-8 border-b border-slate-200 bg-slate-50/50 rounded-t-lg">
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4 }}
                className="mb-6"
              >
                 <Button variant="ghost" className="mb-2 pl-0 hover:bg-transparent hover:text-[#283E4C] text-slate-500" onClick={() => window.history.back()}>
                  <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
                </Button>
                <h1 className="text-2xl font-bold text-slate-800 uppercase tracking-tight">
                   Request a Quote
                </h1>
              </motion.div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="space-y-1">
                   <Label className="text-xs font-semibold tracking-wide text-slate-500">PICKUP LOCATION</Label>
                   <div className="relative">
                     <MapPin className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                     <Input 
                       className="pl-10 border-slate-300 rounded-md bg-white h-10 focus:ring-sky-500 focus:border-sky-500 text-slate-900" 
                       placeholder="Zip/Postal Code or City"
                       value={pickupLocation}
                       onChange={(e) => setPickupLocation(e.target.value)}
                     />
                   </div>
                 </div>
                 <div className="space-y-1">
                   <Label className="text-xs font-semibold tracking-wide text-slate-500">DELIVERY LOCATION</Label>
                   <div className="relative">
                     <MapPin className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                     <Input 
                       className="pl-10 border-slate-300 rounded-md bg-white h-10 focus:ring-sky-500 focus:border-sky-500 text-slate-900" 
                       placeholder="Zip/Postal Code or City"
                       value={deliveryLocation}
                       onChange={(e) => setDeliveryLocation(e.target.value)}
                     />
                   </div>
                 </div>
              </div>
           </div>

          {/* Tabs */}
          <div className="border-b border-slate-200">
            <nav className="flex text-sm font-medium overflow-x-auto">
              {[
                { id: "ltl", label: "LTL" },
                { id: "ftl", label: "FTL" },
                { id: "flatbed", label: "FLATBED" },
                { id: "container", label: "CONTAINER" },
                { id: "parcel", label: "PARCEL" }
              ].map((type) => (
                <button
                  key={type.id}
                  onClick={() => setLoadType(type.id as LoadType)}
                  className={cn(
                    "flex-1 py-4 px-4 text-center whitespace-nowrap hover:bg-slate-50 transition-colors border-b-2 focus:outline-none",
                    loadType === type.id
                      ? "bg-sky-50 text-sky-700 border-sky-500 font-bold"
                      : "text-slate-600 border-transparent hover:border-slate-200"
                  )}
                >
                  {type.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Panels wrapper */}
          <div className="p-6 md:p-8 space-y-8">
            
            {/* LTL PANEL */}
            {loadType === "ltl" && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <header className="space-y-1 mb-6">
                  <h1 className="text-2xl md:text-3xl font-semibold text-slate-900">
                    Get LTL (Less than Truckload) Quotes
                  </h1>
                  <p className="text-sm text-slate-600">
                    Fill out the details below to receive your instant quote.
                  </p>
                </header>

                <div className="space-y-6">
                  {/* Pickup date */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold tracking-wide text-slate-500">
                      * CHOOSE A PICKUP DATE
                    </label>
                    <input 
                      type="date" 
                      value={pickupDate}
                      onChange={(e) => setPickupDate(e.target.value)}
                      className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 bg-white text-slate-900" 
                    />
                  </div>

                  {ltlItems.map((item, index) => (
                    <div key={index} className="space-y-6 pt-6 first:pt-0 border-t first:border-t-0 border-slate-100 relative">
                        {index > 0 && (
                           <button 
                             onClick={() => {
                               const newItems = [...ltlItems];
                               newItems.splice(index, 1);
                               setLtlItems(newItems);
                             }}
                             className="absolute top-0 right-0 text-red-500 text-xs hover:underline flex items-center gap-1"
                           >
                             <Trash2 className="w-3 h-3" /> Remove Item
                           </button>
                        )}
                        
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                          <div className="lg:col-span-3 space-y-1">
                            <label className="text-xs font-semibold tracking-wide text-slate-500 flex items-center justify-between">
                              <span>* DESCRIPTION OF GOODS</span>
                              <TooltipProvider>
                                <Tooltip>
                                  <TooltipTrigger asChild>
                                    <span className="ml-2 inline-flex items-center justify-center w-4 h-4 border border-slate-300 rounded-full text-[10px] text-slate-500 cursor-help">i</span>
                                  </TooltipTrigger>
                                  <TooltipContent>What are you shipping?</TooltipContent>
                                </Tooltip>
                              </TooltipProvider>
                            </label>
                            <input 
                              type="text" 
                              placeholder="Description of Goods" 
                              value={item.description}
                              onChange={(e) => {
                                const newItems = [...ltlItems];
                                newItems[index].description = e.target.value;
                                setLtlItems(newItems);
                              }}
                              className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 text-slate-900" 
                            />
                          </div>

                          <div className="lg:col-span-2 space-y-1">
                            <label className="text-xs font-semibold tracking-wide text-slate-500">
                              * NUMBER OF ITEMS
                            </label>
                            <div className="flex gap-2">
                                <input 
                                  type="number" 
                                  min="1" 
                                  placeholder="#" 
                                  value={item.quantity}
                                  onChange={(e) => {
                                    const newItems = [...ltlItems];
                                    newItems[index].quantity = e.target.value;
                                    setLtlItems(newItems);
                                  }}
                                  className="flex-1 border border-slate-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 text-slate-900" 
                                />
                                <select 
                                  value={item.unit}
                                  onChange={(e) => {
                                    const newItems = [...ltlItems];
                                    newItems[index].unit = e.target.value;
                                    setLtlItems(newItems);
                                  }}
                                  className="w-24 border border-slate-300 rounded px-2 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 text-slate-900"
                                >
                                    <option value="Pallets">Pallets</option>
                                    <option value="Bundles">Bundles</option>
                                    <option value="Crates">Crates</option>
                                </select>
                            </div>
                          </div>

                          <div className="lg:col-span-3 space-y-1">
                            <label className="text-xs font-semibold tracking-wide text-slate-500">
                              * DIMENSIONS
                            </label>
                            <div className="flex gap-2">
                              <input type="number" placeholder="L" value={item.length} onChange={(e) => { const newItems = [...ltlItems]; newItems[index].length = e.target.value; setLtlItems(newItems); }} className="w-full border border-slate-300 rounded px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 text-slate-900" />
                              <input type="number" placeholder="W" value={item.width} onChange={(e) => { const newItems = [...ltlItems]; newItems[index].width = e.target.value; setLtlItems(newItems); }} className="w-full border border-slate-300 rounded px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 text-slate-900" />
                              <input type="number" placeholder="H" value={item.height} onChange={(e) => { const newItems = [...ltlItems]; newItems[index].height = e.target.value; setLtlItems(newItems); }} className="w-full border border-slate-300 rounded px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 text-slate-900" />
                              <span className="self-center text-xs font-semibold text-slate-500 ml-1">IN</span>
                            </div>
                          </div>

                          <div className="lg:col-span-2 space-y-1">
                            <label className="text-xs font-semibold tracking-wide text-slate-500">
                              * WEIGHT PER ITEM
                            </label>
                            <div className="flex">
                              <input type="number" placeholder="0" value={item.weight} onChange={(e) => { const newItems = [...ltlItems]; newItems[index].weight = e.target.value; setLtlItems(newItems); }} className="flex-1 border border-r-0 border-slate-300 rounded-l rounded-r-none px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 text-slate-900" />
                              <span className="inline-flex items-center px-3 border border-l-0 border-slate-300 rounded-r rounded-l-none text-xs font-semibold text-slate-500 bg-slate-50">LB</span>
                            </div>
                          </div>

                          <div className="lg:col-span-2 space-y-1">
                            <label className="text-xs font-semibold tracking-wide text-slate-500">
                              CLASS (USA)
                            </label>
                            <select 
                              value={item.class}
                              onChange={(e) => { const newItems = [...ltlItems]; newItems[index].class = e.target.value; setLtlItems(newItems); }}
                              className="w-full border border-slate-300 rounded px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 text-slate-900"
                            >
                              <option value="None">None</option>
                              <option value="50">50</option>
                              <option value="55">55</option>
                              <option value="60">60</option>
                              <option value="65">65</option>
                              <option value="70">70</option>
                            </select>
                          </div>
                        </div>

                        {/* Flags */}
                        <div className="flex items-center justify-end gap-6 pt-2">
                            <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                              <input 
                                type="checkbox" 
                                checked={item.hazmat}
                                onChange={(e) => { const newItems = [...ltlItems]; newItems[index].hazmat = e.target.checked; setLtlItems(newItems); }}
                                className="w-4 h-4 border-slate-300 rounded-sm text-sky-600 focus:ring-sky-500" 
                              />
                              <span>Hazmat?</span>
                            </label>
                            <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                              <input 
                                type="checkbox" 
                                checked={item.nonStackable}
                                onChange={(e) => { const newItems = [...ltlItems]; newItems[index].nonStackable = e.target.checked; setLtlItems(newItems); }}
                                className="w-4 h-4 border-slate-300 rounded-sm text-sky-600 focus:ring-sky-500" 
                              />
                              <span>Non-Stackable?</span>
                            </label>
                        </div>
                    </div>
                  ))}

                  {/* Add another item */}
                  <button 
                    type="button" 
                    onClick={() => setLtlItems([...ltlItems, { description: "", quantity: "", unit: "Pallets", length: "", width: "", height: "", dimUnit: "IN", weight: "", weightUnit: "LB", class: "None", hazmat: false, nonStackable: false }])}
                    className="w-full border-2 border-dashed border-slate-300 rounded-md py-3 text-sm text-slate-600 hover:border-slate-400 hover:bg-slate-50 transition-colors"
                  >
                    + Click to Add Another Item
                  </button>

                  {/* Special instructions */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold tracking-wide text-slate-500">
                      SPECIAL INSTRUCTIONS
                    </label>
                    <textarea 
                        rows={4} 
                        placeholder="Describe any additional details (packaging, services, notes)…" 
                        className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm resize-y focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 text-slate-900"
                    ></textarea>
                  </div>

                  {/* Footer */}
                  <div className="flex flex-col md:flex-row items-center justify-end gap-4 pt-4 border-t border-slate-200">
                    <div className="text-sm font-medium text-slate-400 uppercase tracking-wider flex items-baseline gap-2">
                      TOTAL QUOTE WEIGHT
                      <span className="text-4xl font-light text-sky-500 ml-2">{calculateTotalWeight()} LB</span>
                    </div>
                    <button className="inline-flex items-center justify-center px-8 py-4 rounded bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-bold shadow-sm transition-colors w-full md:w-auto uppercase tracking-wide">
                      GET QUOTES
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* FTL PANEL */}
            {loadType === "ftl" && (
               <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <header className="space-y-1 mb-6">
                  <h1 className="text-2xl md:text-3xl font-semibold text-slate-900">
                    Get FTL (Full Truckload) Quotes
                  </h1>
                  <p className="text-sm text-slate-600">
                    Fill out the details below to receive your instant quote.
                  </p>
                </header>

                <div className="space-y-6">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold tracking-wide text-slate-500">
                      * CHOOSE A PICKUP DATE
                    </label>
                    <input 
                      type="date" 
                      value={pickupDate}
                      onChange={(e) => setPickupDate(e.target.value)}
                      className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 bg-white text-slate-900" 
                    />
                  </div>

                  <div className="border border-dashed border-slate-300 rounded-md p-8 flex flex-col items-center text-center gap-3 bg-slate-50">
                    <div className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 text-xl">
                      🚚
                    </div>
                    <div>
                      <h2 className="text-lg font-semibold text-slate-800">Full Truckload Quote</h2>
                      <p className="text-sm text-slate-600 mt-1 max-w-xl">
                        For FTL quotes, please provide your shipment details below or contact our dedicated FTL team directly.
                      </p>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold tracking-wide text-slate-500">
                      SPECIAL INSTRUCTIONS
                    </label>
                    <textarea rows={5} placeholder="Describe your full truckload requirements…" className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm resize-y focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 text-slate-900"></textarea>
                  </div>

                  <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-4 border-t border-slate-200">
                    <div className="text-sm font-medium text-slate-700">
                      TOTAL QUOTE WEIGHT
                      <span className="text-sky-600 font-semibold ml-1">0 LB</span>
                    </div>
                    <button className="inline-flex items-center justify-center px-6 py-3 rounded-md bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-semibold shadow-sm transition-colors w-full md:w-auto">
                      GET QUOTES
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* FLATBED PANEL */}
            {loadType === "flatbed" && (
               <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <header className="space-y-1 mb-6">
                  <h1 className="text-2xl md:text-3xl font-semibold text-slate-900">
                    Get Flatbed / Open Deck Quotes
                  </h1>
                  <p className="text-sm text-slate-600">
                    Fill out the details below to receive your instant quote.
                  </p>
                </header>

                <div className="space-y-6">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold tracking-wide text-slate-500">
                      * CHOOSE A PICKUP DATE
                    </label>
                    <input 
                      type="date" 
                      value={pickupDate}
                      onChange={(e) => setPickupDate(e.target.value)}
                      className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 bg-white text-slate-900" 
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold tracking-wide text-slate-500">
                        * DESCRIPTION OF GOODS
                      </label>
                      <input type="text" placeholder="Description of Goods" value={flatbedData.description} onChange={(e) => setFlatbedData({...flatbedData, description: e.target.value})} className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 text-slate-900" />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold tracking-wide text-slate-500">
                        * DIMENSIONS
                      </label>
                      <div className="flex gap-2">
                        <input type="number" placeholder="L" value={flatbedData.length} onChange={(e) => setFlatbedData({...flatbedData, length: e.target.value})} className="w-1/3 border border-slate-300 rounded-md px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 text-slate-900" />
                        <input type="number" placeholder="W" value={flatbedData.width} onChange={(e) => setFlatbedData({...flatbedData, width: e.target.value})} className="w-1/3 border border-slate-300 rounded-md px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 text-slate-900" />
                        <input type="number" placeholder="H" value={flatbedData.height} onChange={(e) => setFlatbedData({...flatbedData, height: e.target.value})} className="w-1/3 border border-slate-300 rounded-md px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 text-slate-900" />
                        <span className="self-center text-xs font-semibold text-slate-500 ml-1">IN</span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold tracking-wide text-slate-500">
                        * TOTAL WEIGHT
                      </label>
                      <div className="flex">
                        <input type="number" placeholder="0" value={flatbedData.weight} onChange={(e) => setFlatbedData({...flatbedData, weight: e.target.value})} className="flex-1 border border-r-0 border-slate-300 rounded-l-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 text-slate-900" />
                        <span className="inline-flex items-center px-3 border border-l-0 border-slate-300 rounded-r-md text-xs font-semibold text-slate-500 bg-slate-50">LB</span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold tracking-wide text-slate-500">
                        * TRUCK TYPE
                      </label>
                      <select value={flatbedData.truckType} onChange={(e) => setFlatbedData({...flatbedData, truckType: e.target.value})} className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 text-slate-900">
                        <option value="Flatbed">Flatbed</option>
                        <option value="Step Deck">Step Deck</option>
                        <option value="Double Drop">Double Drop</option>
                        <option value="RGN">RGN</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold tracking-wide text-slate-500">
                      SPECIAL INSTRUCTIONS
                    </label>
                    <textarea rows={4} placeholder="Please enter additional information about dimensions, packaging, special services…" value={flatbedData.instructions} onChange={(e) => setFlatbedData({...flatbedData, instructions: e.target.value})} className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm resize-y focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 text-slate-900"></textarea>
                  </div>

                  <div className="flex flex-col md:flex-row items-center justify-end gap-4 pt-4 border-t border-slate-200">
                    <div className="text-sm font-medium text-slate-400 uppercase tracking-wider flex items-baseline gap-2">
                      TOTAL QUOTE WEIGHT
                      <span className="text-4xl font-light text-sky-500 ml-2">{calculateTotalWeight()} LB</span>
                    </div>
                    <button className="inline-flex items-center justify-center px-8 py-4 rounded bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-bold shadow-sm transition-colors w-full md:w-auto uppercase tracking-wide">
                      GET QUOTES
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* CONTAINER PANEL */}
            {loadType === "container" && (
               <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <header className="space-y-1 mb-6">
                  <h1 className="text-2xl md:text-3xl font-semibold text-slate-900">
                    Get Container Quotes
                  </h1>
                  <p className="text-sm text-slate-600">
                    Fill out the details below to receive your instant quote.
                  </p>
                </header>

                <div className="space-y-6">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold tracking-wide text-slate-500">
                      * CHOOSE A PICKUP DATE
                    </label>
                    <input 
                      type="date" 
                      value={pickupDate}
                      onChange={(e) => setPickupDate(e.target.value)}
                      className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 bg-white text-slate-900" 
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold tracking-wide text-slate-500">
                        * DESCRIPTION OF GOODS
                      </label>
                      <input type="text" placeholder="Description of Goods" value={containerData.description} onChange={(e) => setContainerData({...containerData, description: e.target.value})} className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 text-slate-900" />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold tracking-wide text-slate-500">
                        * TYPE
                      </label>
                      <select value={containerData.type} onChange={(e) => setContainerData({...containerData, type: e.target.value})} className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 text-slate-900">
                        <option value="Empty">Empty</option>
                        <option value="Full">Full</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold tracking-wide text-slate-500">
                        * # AND LENGTH OF CONTAINERS
                      </label>
                      <div className="flex gap-2">
                        <input type="number" placeholder="#" value={containerData.quantity} onChange={(e) => setContainerData({...containerData, quantity: e.target.value})} className="w-1/3 border border-slate-300 rounded-md px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 text-slate-900" />
                        <select value={containerData.size} onChange={(e) => setContainerData({...containerData, size: e.target.value})} className="flex-1 border border-slate-300 rounded-md px-2 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 text-slate-900">
                          <option value="40' Standard">40' Standard</option>
                          <option value="20' Standard">20' Standard</option>
                          <option value="45' High Cube">45' High Cube</option>
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold tracking-wide text-slate-500">
                        * WEIGHT PER CONTAINER
                      </label>
                      <div className="flex">
                        <input type="number" placeholder="0" value={containerData.weight} onChange={(e) => setContainerData({...containerData, weight: e.target.value})} className="flex-1 border border-r-0 border-slate-300 rounded-l-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 text-slate-900" />
                        <span className="inline-flex items-center px-3 border border-l-0 border-slate-300 rounded-r-md text-xs font-semibold text-slate-500 bg-slate-50">LB</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                      <input type="checkbox" checked={containerData.hazmat} onChange={(e) => setContainerData({...containerData, hazmat: e.target.checked})} className="w-4 h-4 border-slate-300 rounded-sm text-sky-600 focus:ring-sky-500" />
                      <span>Hazmat?</span>
                    </label>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold tracking-wide text-slate-500">
                      SPECIAL INSTRUCTIONS
                    </label>
                    <textarea rows={4} placeholder="Additional shipment details and special instructions…" value={containerData.instructions} onChange={(e) => setContainerData({...containerData, instructions: e.target.value})} className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm resize-y focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 text-slate-900"></textarea>
                  </div>

                  <div className="flex flex-col md:flex-row items-center justify-end gap-4 pt-4 border-t border-slate-200">
                    <div className="text-sm font-medium text-slate-400 uppercase tracking-wider flex items-baseline gap-2">
                      TOTAL QUOTE WEIGHT
                      <span className="text-4xl font-light text-sky-500 ml-2">{calculateTotalWeight()} LB</span>
                    </div>
                    <button className="inline-flex items-center justify-center px-8 py-4 rounded bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-bold shadow-sm transition-colors w-full md:w-auto uppercase tracking-wide">
                      GET QUOTES
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* PARCEL PANEL */}
            {loadType === "parcel" && (
               <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <header className="space-y-1 mb-6">
                  <h1 className="text-2xl md:text-3xl font-semibold text-slate-900">
                    Get Parcel Quotes
                  </h1>
                  <p className="text-sm text-slate-600">
                    Fill out the details below to receive your instant quote.
                  </p>
                </header>

                <div className="space-y-6">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold tracking-wide text-slate-500">
                      * CHOOSE A PICKUP DATE
                    </label>
                    <input 
                      type="date" 
                      value={pickupDate}
                      onChange={(e) => setPickupDate(e.target.value)}
                      className="w-full border border-slate-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 bg-white text-slate-900" 
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-1 md:col-span-2">
                      <label className="text-xs font-semibold tracking-wide text-slate-500">
                        * DESCRIPTION OF GOODS
                      </label>
                      <input type="text" placeholder="Description of Goods" value={parcelItems[0].description} onChange={(e) => { const newItems = [...parcelItems]; newItems[0].description = e.target.value; setParcelItems(newItems); }} className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 text-slate-900" />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold tracking-wide text-slate-500">
                        * NUMBER OF PARCELS
                      </label>
                      <input type="number" min="1" placeholder="0" value={parcelItems[0].quantity} onChange={(e) => { const newItems = [...parcelItems]; newItems[0].quantity = e.target.value; setParcelItems(newItems); }} className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 text-slate-900" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold tracking-wide text-slate-500">
                        * TOTAL WEIGHT
                      </label>
                      <div className="flex">
                        <input type="number" placeholder="0" value={parcelItems[0].weight} onChange={(e) => { const newItems = [...parcelItems]; newItems[0].weight = e.target.value; setParcelItems(newItems); }} className="flex-1 border border-r-0 border-slate-300 rounded-l-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 text-slate-900" />
                        <span className="inline-flex items-center px-3 border border-l-0 border-slate-300 rounded-r-md text-xs font-semibold text-slate-500 bg-slate-50">LB</span>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold tracking-wide text-slate-500">
                        SERVICE LEVEL
                      </label>
                      <select className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 text-slate-900">
                        <option>Standard</option>
                        <option>Express</option>
                        <option>Overnight</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-semibold tracking-wide text-slate-500">
                      SPECIAL INSTRUCTIONS
                    </label>
                    <textarea rows={4} placeholder="Additional shipment details and special instructions…" className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm resize-y focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 text-slate-900"></textarea>
                  </div>

                  <div className="flex flex-col md:flex-row items-center justify-end gap-4 pt-4 border-t border-slate-200">
                    <div className="text-sm font-medium text-slate-400 uppercase tracking-wider flex items-baseline gap-2">
                      TOTAL QUOTE WEIGHT
                      <span className="text-4xl font-light text-sky-500 ml-2">{calculateTotalWeight()} LB</span>
                    </div>
                    <button className="inline-flex items-center justify-center px-8 py-4 rounded bg-emerald-500 hover:bg-emerald-600 text-white text-sm font-bold shadow-sm transition-colors w-full md:w-auto uppercase tracking-wide">
                      GET QUOTES
                    </button>
                  </div>
                </div>
              </div>
            )}
            
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}