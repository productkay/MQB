import { Navbar, Footer } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import { Link } from "wouter";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import { 
  Carousel, 
  CarouselContent, 
  CarouselItem, 
  CarouselNext, 
  CarouselPrevious 
} from "@/components/ui/carousel";

import shipImage from "@assets/generated_images/cargo_ship_at_sea.png";
import truckImage from "@assets/generated_images/autonomous_truck_on_highway.png";
import planeImage from "@assets/generated_images/air_cargo_plane_in_flight.png";
import heroVideo from "@assets/generated_videos/aerial_container_port_timelapse.mp4";

// New Images for the Obstacles Section
import mexicoTruckImage from "@assets/image-1366x1366_1764617830171.jpg";
import containerStackImage from "@assets/image-768x768_1764617820715.jpg";
import projectCargoImage from "@assets/image_1764617832967.jpg";
import generalCargoImage from "@assets/image (28)_1764617824505.png";
import warehousingImage from "@assets/image-768x768 (1)_1764617883614.jpg";

// Industries Images
import constructionImage from "@assets/generated_images/construction_site.png";
import modularImage from "@assets/generated_images/modular_building_construction.png";
import windEnergyImage from "@assets/generated_images/wind_energy_farm.png";
import oilGasImage from "@assets/generated_images/oil_and_gas_refinery.png";
import manufacturingImage from "@assets/generated_images/heavy_manufacturing_plant.png";
import miningImage from "@assets/generated_images/mining_operation.png";

const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8 }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1
    }
  }
};

export default function Home() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <AnimatePresence>
      {isLoaded && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="min-h-screen flex flex-col bg-background text-foreground font-sans selection:bg-accent selection:text-white overflow-x-hidden"
        >
          <Navbar />
          
          <main className="flex-grow pt-24 px-4 md:px-6 pb-10">
            {/* Hero Section */}
            <motion.section 
              ref={ref}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative w-full h-[85vh] min-h-[600px] rounded-[1.5rem] md:rounded-[3rem] overflow-hidden shadow-2xl shadow-accent/5 border border-white/10 mx-auto max-w-[1800px] group mb-6 z-0"
            >
              {/* Background Video with Parallax */}
              <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
                <video 
                  autoPlay 
                  muted 
                  loop 
                  playsInline
                  className="w-full h-full object-cover scale-105"
                >
                  <source src={heroVideo} type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-black/30" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
              </motion.div>
              
              {/* Content */}
              <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="pt-20 md:pt-0" // Added mobile top padding
                >
                  <h1 className="text-5xl md:text-[7rem] font-heading font-black leading-[0.9] tracking-tighter text-white mb-8 drop-shadow-lg uppercase">
                    Experience <br/>
                    <span className="text-accent">In Motion.</span>
                  </h1>
                </motion.div>
                
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7, duration: 0.8 }}
                  className="max-w-3xl mx-auto mb-12"
                >
                   <h2 className="text-2xl md:text-4xl text-white font-bold mb-6">
                      We simplify and solve complex logistical challenges.
                   </h2>
                  <p className="text-lg md:text-2xl text-white/90 font-medium leading-relaxed drop-shadow-md">
                    Get the best of both worlds: the flexibility of a broker and the expertise of a carrier, for efficient, cost-effective, and creative logistics solutions – start to finish.
                  </p>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.9, duration: 0.8 }}
                  className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                >
                  <Link href="/contact">
                    <Button size="lg" className="bg-white text-black hover:bg-gray-200 text-xl px-10 h-16 rounded-full font-bold transition-all hover:scale-105 hover:shadow-[0_0_30px_-5px_rgba(255,255,255,0.5)] uppercase">
                      Get a Quote
                    </Button>
                  </Link>
                  <Link href="/contact">
                    <Button size="lg" variant="outline" className="border-white/30 text-white bg-black/20 hover:bg-white/20 text-xl px-10 h-16 rounded-full font-bold backdrop-blur-md transition-all hover:scale-105 uppercase">
                      Get On Board
                    </Button>
                  </Link>
                </motion.div>
              </div>
            </motion.section>

            {/* Obstacles to Outcomes - New Layout */}
            <section className="py-32 bg-background relative">
              <div className="container px-4 mx-auto">
                {/* Section Header */}
                <motion.div 
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={fadeInUp}
                  className="mb-20"
                >
                   <div className="flex items-center gap-4 mb-4">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: 48 }}
                        transition={{ duration: 1, delay: 0.2 }}
                        className="h-12 bg-accent"
                      />
                      <p className="text-sm font-bold tracking-widest uppercase text-gray-400">You need it done, we've done it.</p>
                   </div>
                   <h2 className="text-5xl md:text-7xl font-heading font-black text-white mb-8 uppercase max-w-5xl">
                     From Obstacles <br/> to Outcomes.
                   </h2>
                </motion.div>

                {/* The Grid (Desktop) */}
                <motion.div 
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={staggerContainer}
                  className="hidden md:grid grid-cols-1 md:grid-cols-2 gap-8"
                >
                   
                   {/* 1. Complex Projects to Mexico - Full Width */}
                   <motion.div variants={fadeInUp} className="md:col-span-2 group relative rounded-[2.5rem] overflow-hidden bg-[#283E4C] border border-white/5 hover:border-accent/30 transition-colors duration-500">
                      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[500px]">
                         <div className="relative h-full min-h-[300px] overflow-hidden">
                            <motion.img 
                              whileHover={{ scale: 1.05 }}
                              transition={{ duration: 0.7 }}
                              src={mexicoTruckImage} 
                              alt="Mexico Logistics" 
                              className="absolute inset-0 w-full h-full object-cover" 
                            />
                            <div className="absolute inset-0 bg-black/20" />
                         </div>
                         <div className="p-10 md:p-16 flex flex-col justify-center">
                            <h3 className="text-3xl md:text-5xl font-black text-white uppercase mb-4">Complex Projects to Mexico</h3>
                            <p className="text-xl text-accent font-bold mb-6 uppercase tracking-widest">Seamless Logistics between Canada & Mexico 🇨🇦🇲🇽</p>
                            <p className="text-lg text-gray-300 leading-relaxed mb-8">
                               We specialize in efficient cross-border transportation solutions tailored to your business needs. Whether it's full truckload, LTL, or specialized freight, our team ensures smooth delivery, reliable timelines, and hassle-free customs handling.
                            </p>
                            <Link href="/contact">
                               <Button variant="outline" className="w-fit rounded-full border-white/20 text-white hover:bg-white hover:text-black font-bold uppercase">
                                  Get a Quote
                               </Button>
                            </Link>
                         </div>
                      </div>
                   </motion.div>

                   {/* 2. Containers */}
                   <motion.div variants={fadeInUp} className="group relative rounded-[2.5rem] overflow-hidden bg-[#283E4C] border border-white/5 hover:border-accent/30 transition-colors duration-500 flex flex-col h-full">
                      <div className="relative h-[300px] overflow-hidden">
                         <motion.img 
                           whileHover={{ scale: 1.05 }}
                           transition={{ duration: 0.7 }}
                           src={containerStackImage} 
                           alt="Containers" 
                           className="absolute inset-0 w-full h-full object-cover" 
                         />
                      </div>
                      <div className="p-10 flex-grow flex flex-col">
                         <h3 className="text-3xl font-black text-white uppercase mb-4">Containers</h3>
                         <p className="text-accent font-bold mb-4 uppercase text-sm tracking-wider">Need a Container in Canada? We've got you covered!</p>
                         <p className="text-gray-400 leading-relaxed mb-6">
                            Whether you're looking to rent or buy containers, we offer high-quality containers tailored to your needs, perfect for storage, shipping, or custom projects.
                         </p>
                         <div className="mt-auto pt-6 border-t border-white/10">
                            <ul className="space-y-2">
                               <li className="flex items-center text-white/80"><CheckCircle2 className="w-4 h-4 mr-2 text-accent" /> Fast delivery</li>
                               <li className="flex items-center text-white/80"><CheckCircle2 className="w-4 h-4 mr-2 text-accent" /> Competitive pricing</li>
                               <li className="flex items-center text-white/80"><CheckCircle2 className="w-4 h-4 mr-2 text-accent" /> Reliable service guaranteed</li>
                            </ul>
                         </div>
                      </div>
                   </motion.div>

                   {/* 3. Project Cargo */}
                   <motion.div variants={fadeInUp} className="group relative rounded-[2.5rem] overflow-hidden bg-[#283E4C] border border-white/5 hover:border-accent/30 transition-colors duration-500 flex flex-col h-full">
                      <div className="relative h-[300px] overflow-hidden">
                         <motion.img 
                           whileHover={{ scale: 1.05 }}
                           transition={{ duration: 0.7 }}
                           src={projectCargoImage} 
                           alt="Project Cargo" 
                           className="absolute inset-0 w-full h-full object-cover" 
                         />
                      </div>
                      <div className="p-10 flex-grow">
                         <h3 className="text-3xl font-black text-white uppercase mb-4">Project Cargo</h3>
                         <p className="text-gray-400 leading-relaxed mb-6">
                            Every client has unique needs; we customize our services to meet your specific logistics requirements. Specialized transport for oversized, heavy-lift, or complex shipments—planned with precision and delivered with confidence across global routes.
                         </p>
                      </div>
                   </motion.div>

                   {/* 4. General Cargo */}
                   <motion.div variants={fadeInUp} className="group relative rounded-[2.5rem] overflow-hidden bg-[#283E4C] border border-white/5 hover:border-accent/30 transition-colors duration-500 flex flex-col h-full">
                      <div className="relative h-[300px] overflow-hidden">
                         <motion.img 
                           whileHover={{ scale: 1.05 }}
                           transition={{ duration: 0.7 }}
                           src={generalCargoImage} 
                           alt="General Cargo" 
                           className="absolute inset-0 w-full h-full object-cover" 
                         />
                      </div>
                      <div className="p-10 flex-grow">
                         <h3 className="text-3xl font-black text-white uppercase mb-4">General Cargo</h3>
                         <p className="text-gray-400 leading-relaxed mb-6">
                            We handle your general cargo with efficiency and care. Whether it’s packaged goods, machinery, or consumer products. Our streamlined processes ensure timely delivery and secure handling across global routes.
                         </p>
                      </div>
                   </motion.div>

                   {/* 5. Transportation & Warehousing */}
                   <motion.div variants={fadeInUp} className="group relative rounded-[2.5rem] overflow-hidden bg-[#283E4C] border border-white/5 hover:border-accent/30 transition-colors duration-500 flex flex-col h-full">
                      <div className="relative h-[300px] overflow-hidden">
                         <motion.img 
                           whileHover={{ scale: 1.05 }}
                           transition={{ duration: 0.7 }}
                           src={warehousingImage} 
                           alt="Warehousing" 
                           className="absolute inset-0 w-full h-full object-cover" 
                         />
                      </div>
                      <div className="p-10 flex-grow">
                         <h3 className="text-3xl font-black text-white uppercase mb-4 text-wrap break-words hyphens-auto">Transportation & Warehousing</h3>
                         <p className="text-gray-400 leading-relaxed mb-6">
                            We leverage a robust network of partners worldwide to facilitate smooth and cost-effective transportation and warehousing solutions. Integrated solutions for secure storage and efficient cargo movement—delivering speed, reliability, and global reach from dock to destination.
                         </p>
                      </div>
                   </motion.div>

                </motion.div>
                
                {/* Carousel (Mobile) */}
                <div className="md:hidden">
                  <Carousel className="w-full max-w-sm mx-auto">
                    <CarouselContent>
                      {/* 1. Complex Projects to Mexico */}
                      <CarouselItem>
                        <div className="group relative rounded-[1.5rem] overflow-hidden bg-[#283E4C] border border-white/5 hover:border-accent/30 transition-colors duration-500 h-full">
                          <div className="relative h-[250px] overflow-hidden">
                              <img 
                                src={mexicoTruckImage} 
                                alt="Mexico Logistics" 
                                className="absolute inset-0 w-full h-full object-cover" 
                              />
                              <div className="absolute inset-0 bg-black/20" />
                          </div>
                          <div className="p-8 flex flex-col justify-center">
                              <h3 className="text-2xl font-black text-white uppercase mb-4">Complex Projects to Mexico</h3>
                              <p className="text-lg text-accent font-bold mb-4 uppercase tracking-widest">Seamless Logistics between Canada & Mexico 🇨🇦🇲🇽</p>
                              <p className="text-gray-300 leading-relaxed mb-6 text-sm">
                                We specialize in efficient cross-border transportation solutions tailored to your business needs.
                              </p>
                              <Link href="/contact">
                                <Button variant="outline" className="w-fit rounded-full border-white/20 text-white hover:bg-white hover:text-black font-bold uppercase text-xs">
                                    Get a Quote
                                </Button>
                              </Link>
                          </div>
                        </div>
                      </CarouselItem>
                      
                      {/* 2. Containers */}
                      <CarouselItem>
                        <div className="group relative rounded-[1.5rem] overflow-hidden bg-[#283E4C] border border-white/5 hover:border-accent/30 transition-colors duration-500 flex flex-col h-full">
                            <div className="relative h-[250px] overflow-hidden">
                              <img 
                                src={containerStackImage} 
                                alt="Containers" 
                                className="absolute inset-0 w-full h-full object-cover" 
                              />
                            </div>
                            <div className="p-8 flex-grow flex flex-col">
                              <h3 className="text-2xl font-black text-white uppercase mb-4">Containers</h3>
                              <p className="text-accent font-bold mb-4 uppercase text-xs tracking-wider">Need a Container in Canada? We've got you covered!</p>
                              <p className="text-gray-400 leading-relaxed mb-6 text-sm">
                                  Whether you're looking to rent or buy containers, we offer high-quality containers tailored to your needs.
                              </p>
                            </div>
                        </div>
                      </CarouselItem>
                      
                      {/* 3. Project Cargo */}
                      <CarouselItem>
                        <div className="group relative rounded-[1.5rem] overflow-hidden bg-[#283E4C] border border-white/5 hover:border-accent/30 transition-colors duration-500 flex flex-col h-full">
                            <div className="relative h-[250px] overflow-hidden">
                              <img 
                                src={projectCargoImage} 
                                alt="Project Cargo" 
                                className="absolute inset-0 w-full h-full object-cover" 
                              />
                            </div>
                            <div className="p-8 flex-grow">
                              <h3 className="text-2xl font-black text-white uppercase mb-4">Project Cargo</h3>
                              <p className="text-gray-400 leading-relaxed mb-6 text-sm">
                                  Specialized transport for oversized, heavy-lift, or complex shipments—planned with precision.
                              </p>
                            </div>
                        </div>
                      </CarouselItem>
                      
                      {/* 4. General Cargo */}
                      <CarouselItem>
                        <div className="group relative rounded-[1.5rem] overflow-hidden bg-[#283E4C] border border-white/5 hover:border-accent/30 transition-colors duration-500 flex flex-col h-full">
                            <div className="relative h-[250px] overflow-hidden">
                              <img 
                                src={generalCargoImage} 
                                alt="General Cargo" 
                                className="absolute inset-0 w-full h-full object-cover" 
                              />
                            </div>
                            <div className="p-8 flex-grow">
                              <h3 className="text-2xl font-black text-white uppercase mb-4">General Cargo</h3>
                              <p className="text-gray-400 leading-relaxed mb-6 text-sm">
                                  We handle your general cargo with efficiency and care. Whether it’s packaged goods, machinery, or consumer products.
                              </p>
                            </div>
                        </div>
                      </CarouselItem>
                      
                      {/* 5. Transportation & Warehousing */}
                      <CarouselItem>
                        <div className="group relative rounded-[1.5rem] overflow-hidden bg-[#283E4C] border border-white/5 hover:border-accent/30 transition-colors duration-500 flex flex-col h-full">
                            <div className="relative h-[250px] overflow-hidden">
                              <img 
                                src={warehousingImage} 
                                alt="Warehousing" 
                                className="absolute inset-0 w-full h-full object-cover" 
                              />
                            </div>
                            <div className="p-8 flex-grow">
                              <h3 className="text-2xl font-black text-white uppercase mb-4">Transportation & Warehousing</h3>
                              <p className="text-gray-400 leading-relaxed mb-6 text-sm">
                                  Integrated solutions for secure storage and efficient cargo movement—delivering speed, reliability, and global reach.
                              </p>
                            </div>
                        </div>
                      </CarouselItem>
                    </CarouselContent>
                    <div className="flex justify-center gap-4 mt-4">
                      <CarouselPrevious className="static translate-y-0 translate-x-0" />
                      <CarouselNext className="static translate-y-0 translate-x-0" />
                    </div>
                  </Carousel>
                </div>
                
              </div>
            </section>

            {/* SKY, LAND, SEA Section */}
            <section className="pb-32 bg-background relative">
              <div className="container px-4 mx-auto">
                <motion.h2 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="text-4xl font-heading font-bold text-white text-center mb-16 uppercase"
                >
                  We excel in all domains
                </motion.h2>
                
                <motion.div 
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-50px" }}
                  variants={staggerContainer}
                  className="grid grid-cols-1 lg:grid-cols-3 gap-6 auto-rows-fr"
                >
                  {/* SKY Card */}
                  <motion.div variants={fadeInUp} className="group relative rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden bg-card border border-white/5 hover:border-accent/30 transition-colors duration-500 h-[600px]">
                     <div className="absolute inset-0 overflow-hidden">
                        <motion.img 
                          whileHover={{ scale: 1.1 }}
                          transition={{ duration: 0.7 }}
                          src={planeImage} 
                          alt="Sky Logistics" 
                          className="w-full h-full object-cover opacity-60" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none" />
                     </div>
                     <div className="absolute bottom-0 left-0 p-10 z-10">
                        <h3 className="text-5xl font-black text-white mb-6 uppercase">SKY</h3>
                        <p className="text-lg text-gray-200 leading-relaxed mb-8">
                          When speed and security matter most, our air logistics deliver. We move urgent cargo across global airspace with efficiency, transparency, and expert coordination.
                        </p>
                        <Button variant="outline" className="rounded-full border-white text-white hover:bg-white hover:text-black font-bold uppercase">Learn More</Button>
                     </div>
                  </motion.div>

                  {/* LAND Card */}
                  <motion.div variants={fadeInUp} className="group relative rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden bg-card border border-white/5 hover:border-accent/30 transition-colors duration-500 h-[600px]">
                     <div className="absolute inset-0 overflow-hidden">
                        <motion.img 
                          whileHover={{ scale: 1.1 }}
                          transition={{ duration: 0.7 }}
                          src={truckImage} 
                          alt="Land Logistics" 
                          className="w-full h-full object-cover opacity-60" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none" />
                     </div>
                     <div className="absolute bottom-0 left-0 p-10 z-10">
                        <h3 className="text-5xl font-black text-white mb-6 uppercase">LAND</h3>
                        <p className="text-lg text-gray-200 leading-relaxed mb-8">
                          Whether it’s cross-country trucking or complex multimodal transport, our land logistics solutions are built for control and consistency.
                        </p>
                        <Button variant="outline" className="rounded-full border-white text-white hover:bg-white hover:text-black font-bold uppercase">Learn More</Button>
                     </div>
                  </motion.div>

                  {/* SEA Card */}
                  <motion.div variants={fadeInUp} className="group relative rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden bg-card border border-white/5 hover:border-accent/30 transition-colors duration-500 h-[600px]">
                     <div className="absolute inset-0 overflow-hidden">
                        <motion.img 
                          whileHover={{ scale: 1.1 }}
                          transition={{ duration: 0.7 }}
                          src={shipImage} 
                          alt="Sea Logistics" 
                          className="w-full h-full object-cover opacity-60" 
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none" />
                     </div>
                     <div className="absolute bottom-0 left-0 p-10 z-10">
                        <h3 className="text-5xl font-black text-white mb-6 uppercase">SEA</h3>
                        <p className="text-lg text-gray-200 leading-relaxed mb-8">
                          We specialize in end-to-end maritime logistics, managing ocean freight with precision and reliability across international waters.
                        </p>
                        <Button variant="outline" className="rounded-full border-white text-white hover:bg-white hover:text-black font-bold uppercase">Learn More</Button>
                     </div>
                  </motion.div>
                </motion.div>
              </div>
            </section>

            {/* Industries Served Section - New Grid Style with Different Font */}
            <section className="py-32 bg-background">
               <div className="container px-4 mx-auto">
                  <motion.div 
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                    className="mb-16 text-center max-w-4xl mx-auto"
                  >
                     <p className="text-sm font-bold tracking-widest uppercase text-accent mb-4">World Class Experience</p>
                     <h2 className="text-5xl md:text-6xl font-heading font-black text-white mb-8 uppercase">
                        Industries Served
                     </h2>
                     <p className="text-xl text-gray-400 leading-relaxed mb-6">
                        Without a doubt, our combined expertise distinguishes Pinnacle from the competition. But it’s how we organize this world-class knowledge and bring it to market that truly separates us.
                     </p>
                     <p className="text-lg text-gray-500 leading-relaxed">
                        That separation, in turn, gives Pinnacle both the confidence and the latitude to service a wide and ever-evolving range of industry verticals.
                     </p>
                  </motion.div>

                  <motion.div 
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    variants={staggerContainer}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6"
                  >
                     {[
                        { name: "CONSTRUCTION", image: constructionImage },
                        { name: "MODULAR BUILD", image: modularImage },
                        { name: "WIND ENERGY", image: windEnergyImage },
                        { name: "OIL & GAS / ENERGY", image: oilGasImage },
                        { name: "MANUFACTURING", image: manufacturingImage },
                        { name: "MINING", image: miningImage }
                     ].map((industry, i) => (
                        <motion.div 
                          key={i} 
                          variants={fadeInUp}
                          className="relative h-[300px] group overflow-hidden border border-white/5 rounded-[1.5rem] md:rounded-[2rem]"
                        >
                           <motion.img 
                             whileHover={{ scale: 1.1 }}
                             transition={{ duration: 0.7 }}
                             src={industry.image} 
                             alt={industry.name} 
                             className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40"
                           />
                           <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                           <div className="absolute inset-0 flex items-center justify-center">
                              <h3 
                                className="text-2xl md:text-4xl lg:text-5xl font-heading font-black text-transparent uppercase tracking-widest text-center px-2 select-none transition-all duration-500 group-hover:text-white/10 break-words"
                                style={{ fontFamily: "'Montserrat', sans-serif", WebkitTextStroke: "1px white" }}
                              >
                                 {industry.name}
                              </h3>
                           </div>
                        </motion.div>
                     ))}
                  </motion.div>
               </div>
            </section>

            {/* CTA Section */}
            <section className="py-40 bg-[#283E4C] text-center px-4 relative overflow-hidden">
               <motion.div 
                 initial={{ opacity: 0, scale: 0.9 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.8 }}
                 className="max-w-4xl mx-auto relative z-10"
               >
                  <h2 className="text-6xl md:text-9xl font-heading font-black text-white mb-10 leading-[0.9]">
                     READY TO <br/>
                     <span className="text-accent">START?</span>
                  </h2>
                  <p className="text-2xl text-gray-400 mb-12">
                     Whether you’re looking for a logistics provider to work with or for, let’s get a conversation started!
                  </p>
                  <Link href="/contact">
                     <Button className="bg-white text-black hover:bg-gray-200 text-xl px-12 h-20 rounded-full font-bold transition-all hover:scale-105 uppercase">
                        Get a Quote
                     </Button>
                  </Link>
               </motion.div>
               
               {/* Background Decoration */}
               <motion.div 
                 animate={{ 
                   scale: [1, 1.2, 1],
                   rotate: [0, 5, -5, 0]
                 }}
                 transition={{ 
                   duration: 20, 
                   repeat: Infinity,
                   ease: "linear"
                 }}
                 className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none"
                 style={{
                   background: 'radial-gradient(circle at center, var(--accent), transparent 70%)'
                 }}
               />
            </section>

          </main>

          <Footer />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
