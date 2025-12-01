import { Navbar, Footer } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import { useEffect, useState } from "react";
import { ArrowLeft, Truck, Package, MapPin, Calendar, FileText, CheckCircle2, Plus, Trash2, Info } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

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

  const renderLoadTypeSelector = () => (
    <div className="mb-8">
      <div className="bg-gray-100 p-1.5 rounded-md flex flex-wrap sm:flex-nowrap gap-1 shadow-inner">
        {[
          { id: "ltl", label: "LTL" },
          { id: "ftl", label: "FTL" },
          { id: "flatbed", label: "Flatbed" },
          { id: "container", label: "Container" },
          { id: "parcel", label: "Parcel" }
        ].map((type) => (
          <button
            key={type.id}
            onClick={() => setLoadType(type.id as LoadType)}
            className={`flex-1 px-4 py-3 text-sm font-bold uppercase tracking-wider rounded-sm transition-all duration-200 ${
              loadType === type.id
                ? "bg-white text-[#27ACE2] shadow-sm border border-gray-200"
                : "text-gray-500 hover:text-gray-700 hover:bg-gray-200"
            }`}
          >
            {type.label}
          </button>
        ))}
      </div>
      
      <div className="mt-8 mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-[#283E4C] flex items-center gap-2">
          Get {loadType === "ltl" ? "LTL (Less than Truckload)" : 
               loadType === "ftl" ? "FTL (Full Truckload)" :
               loadType === "flatbed" ? "Flatbed / Open Deck" :
               loadType === "container" ? "Container" : "Parcel"} Quotes
        </h2>
        <p className="text-gray-500 mt-2">
          Fill out the details below to receive your instant quote.
        </p>
      </div>
    </div>
  );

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
            <Button variant="ghost" className="mb-4 pl-0 hover:bg-transparent hover:text-[#283E4C]" onClick={() => window.history.back()}>
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
            </Button>
            <h1 className="text-4xl md:text-5xl font-heading font-black text-[#283E4C] mb-4 uppercase">
              Request a <span className="text-accent">Quote</span>
            </h1>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Main Form */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-2 space-y-8"
            >
              {/* Pickup/Delivery Section (kept for functionality, styled to fit) */}
              <div className="bg-white rounded-md p-8 shadow-sm border border-gray-200">
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label className="text-xs font-bold text-gray-500 uppercase">Pickup Location</Label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                        <Input 
                          className="pl-10 bg-gray-50 border-gray-300 h-12 rounded-md focus:ring-[#283E4C] focus:border-[#283E4C]" 
                          placeholder="Zip/Postal Code or City"
                          value={pickupLocation}
                          onChange={(e) => setPickupLocation(e.target.value)}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-bold text-gray-500 uppercase">Delivery Location</Label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                        <Input 
                          className="pl-10 bg-gray-50 border-gray-300 h-12 rounded-md focus:ring-[#283E4C] focus:border-[#283E4C]" 
                          placeholder="Zip/Postal Code or City"
                          value={deliveryLocation}
                          onChange={(e) => setDeliveryLocation(e.target.value)}
                        />
                      </div>
                    </div>
                 </div>
              </div>

              {/* Dynamic Load Form */}
              <div className="bg-white rounded-md p-6 md:p-8 shadow-sm border border-gray-200 overflow-hidden">
                {renderLoadTypeSelector()}

                {/* Common Date Field */}
                <div className="mb-8">
                  <Label className="text-xs font-bold text-gray-500 uppercase mb-2 block">* Choose a Pickup Date</Label>
                  <div className="relative max-w-md">
                    <Calendar className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                    <Input 
                      type="date" 
                      className="pl-10 bg-gray-50 border-gray-300 h-12 rounded-none focus:ring-[#283E4C] focus:border-[#283E4C]"
                      value={pickupDate}
                      onChange={(e) => setPickupDate(e.target.value)}
                    />
                  </div>
                </div>

                {/* LTL Form */}
                {loadType === "ltl" && (
                  <div className="space-y-6">
                    {ltlItems.map((item, index) => (
                      <div key={index} className="p-4 bg-gray-50 rounded-md border border-gray-200 relative">
                         {index > 0 && (
                           <Button variant="ghost" size="icon" className="absolute top-2 right-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-md" onClick={() => {
                             const newItems = [...ltlItems];
                             newItems.splice(index, 1);
                             setLtlItems(newItems);
                           }}>
                             <Trash2 className="w-4 h-4" />
                           </Button>
                         )}
                         <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                            <div className="md:col-span-4 space-y-1">
                              <Label className="text-[10px] font-bold text-gray-500 uppercase flex items-center gap-1">
                                * Description of Goods <TooltipProvider><Tooltip><TooltipTrigger><Info className="w-3 h-3" /></TooltipTrigger><TooltipContent>What are you shipping?</TooltipContent></Tooltip></TooltipProvider>
                              </Label>
                              <Input placeholder="Description of Goods" className="bg-white h-10 rounded-md border-gray-300 focus:ring-[#283E4C] focus:border-[#283E4C]" value={item.description} onChange={(e) => {
                                const newItems = [...ltlItems];
                                newItems[index].description = e.target.value;
                                setLtlItems(newItems);
                              }} />
                            </div>
                            <div className="md:col-span-2 space-y-1">
                              <Label className="text-[10px] font-bold text-gray-500 uppercase">* Number of Items</Label>
                              <div className="flex">
                                <Input placeholder="#" className="bg-white h-10 rounded-l-md rounded-r-none border-r-0 w-12 px-2 text-center border-gray-300 focus:ring-[#283E4C] focus:border-[#283E4C]" value={item.quantity} onChange={(e) => {
                                  const newItems = [...ltlItems];
                                  newItems[index].quantity = e.target.value;
                                  setLtlItems(newItems);
                                }} />
                                <Select value={item.unit} onValueChange={(v) => {
                                  const newItems = [...ltlItems];
                                  newItems[index].unit = v;
                                  setLtlItems(newItems);
                                }}>
                                  <SelectTrigger className="bg-white h-10 rounded-l-none rounded-r-md border-l-0 border-gray-300"><SelectValue /></SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="Pallets">Pallets</SelectItem>
                                    <SelectItem value="Bundles">Bundles</SelectItem>
                                    <SelectItem value="Crates">Crates</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>
                            <div className="md:col-span-3 space-y-1">
                              <Label className="text-[10px] font-bold text-gray-500 uppercase">* Dimensions</Label>
                              <div className="flex">
                                <Input placeholder="L" className="bg-white h-10 rounded-l-md rounded-r-none border-r-0 text-center px-1 border-gray-300 focus:ring-[#283E4C] focus:border-[#283E4C]" value={item.length} onChange={(e) => {
                                  const newItems = [...ltlItems];
                                  newItems[index].length = e.target.value;
                                  setLtlItems(newItems);
                                }} />
                                <Input placeholder="W" className="bg-white h-10 rounded-none border-r-0 text-center px-1 border-gray-300 focus:ring-[#283E4C] focus:border-[#283E4C]" value={item.width} onChange={(e) => {
                                  const newItems = [...ltlItems];
                                  newItems[index].width = e.target.value;
                                  setLtlItems(newItems);
                                }} />
                                <Input placeholder="H" className="bg-white h-10 rounded-none border-r-0 text-center px-1 border-gray-300 focus:ring-[#283E4C] focus:border-[#283E4C]" value={item.height} onChange={(e) => {
                                  const newItems = [...ltlItems];
                                  newItems[index].height = e.target.value;
                                  setLtlItems(newItems);
                                }} />
                                <div className="bg-gray-100 h-10 flex items-center px-2 border border-l-0 border-gray-300 rounded-r-md text-xs text-gray-500 font-bold">IN</div>
                              </div>
                            </div>
                            <div className="md:col-span-3 space-y-1">
                              <Label className="text-[10px] font-bold text-gray-500 uppercase">* Weight per Item</Label>
                              <div className="flex">
                                <Input className="bg-white h-10 rounded-l-md rounded-r-none border-r-0 border-gray-300 focus:ring-[#283E4C] focus:border-[#283E4C]" value={item.weight} onChange={(e) => {
                                  const newItems = [...ltlItems];
                                  newItems[index].weight = e.target.value;
                                  setLtlItems(newItems);
                                }} />
                                <div className="bg-gray-100 h-10 flex items-center px-2 border border-l-0 border-gray-300 rounded-r-md text-xs text-gray-500 font-bold">LB</div>
                              </div>
                            </div>
                         </div>
                         <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mt-4 items-center">
                            <div className="md:col-span-3 space-y-1">
                              <Label className="text-[10px] font-bold text-gray-500 uppercase">Class (USA)</Label>
                              <Select value={item.class} onValueChange={(v) => {
                                const newItems = [...ltlItems];
                                newItems[index].class = v;
                                setLtlItems(newItems);
                              }}>
                                <SelectTrigger className="bg-white h-10"><SelectValue /></SelectTrigger>
                                <SelectContent>
                                  <SelectItem value="None">None</SelectItem>
                                  <SelectItem value="50">50</SelectItem>
                                  <SelectItem value="60">60</SelectItem>
                                  <SelectItem value="70">70</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="md:col-span-9 flex gap-6 pt-4">
                              <div className="flex items-center space-x-2">
                                <Checkbox id={`hazmat-${index}`} checked={item.hazmat} onCheckedChange={(c) => {
                                  const newItems = [...ltlItems];
                                  newItems[index].hazmat = c as boolean;
                                  setLtlItems(newItems);
                                }} />
                                <Label htmlFor={`hazmat-${index}`} className="font-normal cursor-pointer text-sm text-gray-600">Hazmat?</Label>
                              </div>
                              <div className="flex items-center space-x-2">
                                <Checkbox id={`stack-${index}`} checked={item.nonStackable} onCheckedChange={(c) => {
                                  const newItems = [...ltlItems];
                                  newItems[index].nonStackable = c as boolean;
                                  setLtlItems(newItems);
                                }} />
                                <Label htmlFor={`stack-${index}`} className="font-normal cursor-pointer text-sm text-gray-600">Non-Stackable?</Label>
                              </div>
                            </div>
                         </div>
                      </div>
                    ))}

                    <Button variant="outline" className="w-full border-dashed border-2 h-14 text-gray-500 hover:text-accent hover:border-accent" onClick={() => setLtlItems([...ltlItems, { description: "", quantity: "", unit: "Pallets", length: "", width: "", height: "", dimUnit: "IN", weight: "", weightUnit: "LB", class: "None", hazmat: false, nonStackable: false }])}>
                      <Plus className="w-4 h-4 mr-2" /> Click to Add Another Item
                    </Button>

                    <div className="space-y-2">
                      <Label className="text-[10px] font-bold text-gray-500 uppercase">Temperature Control</Label>
                      <Select value={ltlTempControl} onValueChange={setLtlTempControl}>
                        <SelectTrigger className="bg-white h-12"><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="None (Not Required)">None (Not Required)</SelectItem>
                          <SelectItem value="Refrigerated">Refrigerated</SelectItem>
                          <SelectItem value="Frozen">Frozen</SelectItem>
                          <SelectItem value="Heated">Heated</SelectItem>
                        </SelectContent>
                      </Select>
                      <p className="text-xs text-gray-400">Note: We are not able to insure temperature controlled loads at this time.</p>
                    </div>
                  </div>
                )}

                {/* Flatbed Form */}
                {loadType === "flatbed" && (
                  <div className="space-y-6">
                     <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                        <div className="md:col-span-4 space-y-1">
                          <Label className="text-[10px] font-bold text-gray-500 uppercase">* Description of Goods</Label>
                          <Input placeholder="Description of Goods" className="bg-white h-10" value={flatbedData.description} onChange={(e) => setFlatbedData({...flatbedData, description: e.target.value})} />
                        </div>
                        <div className="md:col-span-3 space-y-1">
                          <Label className="text-[10px] font-bold text-gray-500 uppercase">* Dimensions</Label>
                          <div className="flex">
                            <Input placeholder="L" className="bg-white h-10 rounded-none border-r-0 text-center px-1" value={flatbedData.length} onChange={(e) => setFlatbedData({...flatbedData, length: e.target.value})} />
                            <Input placeholder="W" className="bg-white h-10 rounded-none border-r-0 text-center px-1" value={flatbedData.width} onChange={(e) => setFlatbedData({...flatbedData, width: e.target.value})} />
                            <Input placeholder="H" className="bg-white h-10 rounded-none border-r-0 text-center px-1" value={flatbedData.height} onChange={(e) => setFlatbedData({...flatbedData, height: e.target.value})} />
                            <div className="bg-gray-100 h-10 flex items-center px-2 border border-l-0 border-gray-200 rounded-r-md text-xs text-gray-500 font-bold">IN</div>
                          </div>
                        </div>
                        <div className="md:col-span-3 space-y-1">
                          <Label className="text-[10px] font-bold text-gray-500 uppercase">* Total Weight</Label>
                          <div className="flex">
                            <Input className="bg-white h-10 rounded-r-none border-r-0" value={flatbedData.weight} onChange={(e) => setFlatbedData({...flatbedData, weight: e.target.value})} />
                            <div className="bg-gray-100 h-10 flex items-center px-2 border border-l-0 border-gray-200 rounded-r-md text-xs text-gray-500 font-bold">LB</div>
                          </div>
                        </div>
                        <div className="md:col-span-2 space-y-1">
                          <Label className="text-[10px] font-bold text-gray-500 uppercase">* Truck Type</Label>
                          <Select value={flatbedData.truckType} onValueChange={(v) => setFlatbedData({...flatbedData, truckType: v})}>
                            <SelectTrigger className="bg-white h-10"><SelectValue /></SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Flatbed">Flatbed</SelectItem>
                              <SelectItem value="Step Deck">Step Deck</SelectItem>
                              <SelectItem value="Double Drop">Double Drop</SelectItem>
                              <SelectItem value="RGN">RGN</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                     </div>
                     <div className="space-y-2">
                        <Label className="text-[10px] font-bold text-gray-500 uppercase">Special Instructions</Label>
                        <Textarea 
                          placeholder="Please enter additional information about dimensions, packaging, special services..." 
                          className="bg-white min-h-[100px] rounded-xl"
                          value={flatbedData.instructions}
                          onChange={(e) => setFlatbedData({...flatbedData, instructions: e.target.value})}
                        />
                     </div>
                  </div>
                )}

                {/* Container Form */}
                {loadType === "container" && (
                  <div className="space-y-6">
                     <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                        <div className="md:col-span-3 space-y-1">
                          <Label className="text-[10px] font-bold text-gray-500 uppercase">* Description of Goods</Label>
                          <Input placeholder="Description of Goods" className="bg-white h-10" value={containerData.description} onChange={(e) => setContainerData({...containerData, description: e.target.value})} />
                        </div>
                        <div className="md:col-span-2 space-y-1">
                          <Label className="text-[10px] font-bold text-gray-500 uppercase">* Type</Label>
                          <Select value={containerData.type} onValueChange={(v) => setContainerData({...containerData, type: v})}>
                            <SelectTrigger className="bg-white h-10"><SelectValue /></SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Empty">Empty</SelectItem>
                              <SelectItem value="Full">Full</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="md:col-span-4 space-y-1">
                          <Label className="text-[10px] font-bold text-gray-500 uppercase">* # and Length of Containers</Label>
                          <div className="flex">
                            <Input placeholder="#" className="bg-white h-10 rounded-r-none border-r-0 w-16 px-2 text-center" value={containerData.quantity} onChange={(e) => setContainerData({...containerData, quantity: e.target.value})} />
                            <Select value={containerData.size} onValueChange={(v) => setContainerData({...containerData, size: v})}>
                              <SelectTrigger className="bg-white h-10 rounded-l-none border-l-0"><SelectValue /></SelectTrigger>
                              <SelectContent>
                                <SelectItem value="20' Standard">20' Standard</SelectItem>
                                <SelectItem value="40' Standard">40' Standard</SelectItem>
                                <SelectItem value="40' High Cube">40' High Cube</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        <div className="md:col-span-3 space-y-1">
                          <Label className="text-[10px] font-bold text-gray-500 uppercase">* Weight per Container</Label>
                          <div className="flex">
                            <Input className="bg-white h-10 rounded-r-none border-r-0" value={containerData.weight} onChange={(e) => setContainerData({...containerData, weight: e.target.value})} />
                            <div className="bg-gray-100 h-10 flex items-center px-2 border border-l-0 border-gray-200 rounded-r-md text-xs text-gray-500 font-bold">LB</div>
                          </div>
                        </div>
                     </div>
                     <div className="flex items-center space-x-2">
                        <Checkbox id="hazmat-cont" checked={containerData.hazmat} onCheckedChange={(c) => setContainerData({...containerData, hazmat: c as boolean})} />
                        <Label htmlFor="hazmat-cont" className="font-normal cursor-pointer text-sm text-gray-600">Hazmat?</Label>
                     </div>
                     <div className="space-y-2">
                        <Label className="text-[10px] font-bold text-gray-500 uppercase">Special Instructions</Label>
                        <Textarea 
                          placeholder="Additional shipment details and special instructions..." 
                          className="bg-white min-h-[100px] rounded-xl"
                          value={containerData.instructions}
                          onChange={(e) => setContainerData({...containerData, instructions: e.target.value})}
                        />
                     </div>
                  </div>
                )}

                {/* Parcel Form */}
                {loadType === "parcel" && (
                  <div className="space-y-6">
                    {parcelItems.map((item, index) => (
                      <div key={index} className="p-4 bg-gray-50 rounded-2xl border border-gray-100 relative">
                         {index > 0 && (
                           <Button variant="ghost" size="icon" className="absolute top-2 right-2 text-red-400 hover:text-red-600 hover:bg-red-50" onClick={() => {
                             const newItems = [...parcelItems];
                             newItems.splice(index, 1);
                             setParcelItems(newItems);
                           }}>
                             <Trash2 className="w-4 h-4" />
                           </Button>
                         )}
                         <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
                            <div className="md:col-span-4 space-y-1">
                              <Label className="text-[10px] font-bold text-gray-500 uppercase">* Description of Goods</Label>
                              <Input placeholder="Description of Goods" className="bg-white h-10" value={item.description} onChange={(e) => {
                                const newItems = [...parcelItems];
                                newItems[index].description = e.target.value;
                                setParcelItems(newItems);
                              }} />
                            </div>
                            <div className="md:col-span-2 space-y-1">
                              <Label className="text-[10px] font-bold text-gray-500 uppercase">* Number of Items</Label>
                              <div className="flex">
                                <Input placeholder="#" className="bg-white h-10 rounded-r-none border-r-0 w-12 px-2 text-center" value={item.quantity} onChange={(e) => {
                                  const newItems = [...parcelItems];
                                  newItems[index].quantity = e.target.value;
                                  setParcelItems(newItems);
                                }} />
                                <div className="bg-gray-100 h-10 flex items-center px-2 border border-l-0 border-gray-200 rounded-r-md text-xs text-gray-500 font-bold min-w-[60px] justify-center">BOX</div>
                              </div>
                            </div>
                            <div className="md:col-span-3 space-y-1">
                              <Label className="text-[10px] font-bold text-gray-500 uppercase">* Dimensions</Label>
                              <div className="flex">
                                <Input placeholder="L" className="bg-white h-10 rounded-none border-r-0 text-center px-1" value={item.length} onChange={(e) => {
                                  const newItems = [...parcelItems];
                                  newItems[index].length = e.target.value;
                                  setParcelItems(newItems);
                                }} />
                                <Input placeholder="W" className="bg-white h-10 rounded-none border-r-0 text-center px-1" value={item.width} onChange={(e) => {
                                  const newItems = [...parcelItems];
                                  newItems[index].width = e.target.value;
                                  setParcelItems(newItems);
                                }} />
                                <Input placeholder="H" className="bg-white h-10 rounded-none border-r-0 text-center px-1" value={item.height} onChange={(e) => {
                                  const newItems = [...parcelItems];
                                  newItems[index].height = e.target.value;
                                  setParcelItems(newItems);
                                }} />
                                <div className="bg-gray-100 h-10 flex items-center px-2 border border-l-0 border-gray-200 rounded-r-md text-xs text-gray-500 font-bold">IN</div>
                              </div>
                            </div>
                            <div className="md:col-span-3 space-y-1">
                              <Label className="text-[10px] font-bold text-gray-500 uppercase">* Weight per Item</Label>
                              <div className="flex">
                                <Input className="bg-white h-10 rounded-r-none border-r-0" value={item.weight} onChange={(e) => {
                                  const newItems = [...parcelItems];
                                  newItems[index].weight = e.target.value;
                                  setParcelItems(newItems);
                                }} />
                                <div className="bg-gray-100 h-10 flex items-center px-2 border border-l-0 border-gray-200 rounded-r-md text-xs text-gray-500 font-bold">LB</div>
                              </div>
                            </div>
                         </div>
                         <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mt-4 items-center">
                            <div className="md:col-span-4 space-y-1">
                              <Label className="text-[10px] font-bold text-gray-500 uppercase">* Declared Value per Item</Label>
                              <div className="flex">
                                <Input className="bg-white h-10 rounded-r-none border-r-0" value={item.declaredValue} onChange={(e) => {
                                  const newItems = [...parcelItems];
                                  newItems[index].declaredValue = e.target.value;
                                  setParcelItems(newItems);
                                }} />
                                <div className="bg-gray-100 h-10 flex items-center px-2 border border-l-0 border-gray-200 rounded-r-md text-xs text-gray-500 font-bold">CAD</div>
                              </div>
                            </div>
                            <div className="md:col-span-8 flex gap-6 pt-4">
                              <div className="flex items-center space-x-2">
                                <Checkbox id={`hazmat-parcel-${index}`} checked={item.hazmat} onCheckedChange={(c) => {
                                  const newItems = [...parcelItems];
                                  newItems[index].hazmat = c as boolean;
                                  setParcelItems(newItems);
                                }} />
                                <Label htmlFor={`hazmat-parcel-${index}`} className="font-normal cursor-pointer text-sm text-gray-600">Hazmat?</Label>
                              </div>
                            </div>
                         </div>
                      </div>
                    ))}

                    <Button variant="outline" className="w-full border-dashed border-2 h-14 text-gray-500 hover:text-accent hover:border-accent" onClick={() => setParcelItems([...parcelItems, { description: "", quantity: "", unit: "BOX", length: "", width: "", height: "", dimUnit: "IN", weight: "", weightUnit: "LB", declaredValue: "", currency: "CAD", hazmat: false }])}>
                      <Plus className="w-4 h-4 mr-2" /> Click to Add Another Item
                    </Button>
                  </div>
                )}

                {/* FTL Form (Fallback / Simple) */}
                {loadType === "ftl" && (
                  <div className="space-y-6 text-center py-10">
                    <Truck className="w-16 h-16 text-gray-200 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-400">Full Truckload Quote</h3>
                    <p className="text-gray-500 max-w-md mx-auto">For FTL quotes, please provide your shipment details below or contact our dedicated FTL team directly.</p>
                    {/* Use Flatbed layout as base for FTL for now */}
                     <div className="text-left mt-8">
                        <div className="space-y-2">
                          <Label className="text-[10px] font-bold text-gray-500 uppercase">Special Instructions</Label>
                          <Textarea 
                            placeholder="Describe your full truckload requirements..." 
                            className="bg-white min-h-[100px] rounded-xl"
                          />
                       </div>
                     </div>
                  </div>
                )}

                {/* Total Weight Footer */}
                <div className="mt-8 pt-6 border-t border-gray-100 flex flex-col md:flex-row justify-end items-center gap-4">
                   <div className="text-xl font-bold text-gray-400 uppercase">
                      Total Quote Weight <span className="text-3xl text-[#27ACE2] ml-2">{calculateTotalWeight().toLocaleString()} LB</span>
                   </div>
                   <Button size="lg" className="bg-[#77BC1F] hover:bg-[#6da61d] text-white h-14 px-10 rounded-md text-lg font-bold shadow-lg uppercase tracking-wide">
                      Get Quotes
                   </Button>
                </div>

              </div>

              {/* 3. Contact Info (Simplified for flow) */}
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
                    <Input className="bg-gray-50 border-gray-200 h-12 rounded-xl text-[#283E4C]" />
                  </div>
                  <div className="space-y-2">
                    <Label>Contact Name</Label>
                    <Input className="bg-gray-50 border-gray-200 h-12 rounded-xl text-[#283E4C]" />
                  </div>
                  <div className="space-y-2">
                    <Label>Email Address</Label>
                    <Input type="email" className="bg-gray-50 border-gray-200 h-12 rounded-xl text-[#283E4C]" />
                  </div>
                  <div className="space-y-2">
                    <Label>Phone Number</Label>
                    <Input type="tel" className="bg-gray-50 border-gray-200 h-12 rounded-xl text-[#283E4C]" />
                  </div>
                </div>
              </div>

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
