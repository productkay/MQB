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
import { HeroSearch } from "@/components/HeroSearch";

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

const SERVICES_DATA = [
  {
    id: "containers",
    title: "Containers",
    subtitle: "Need a Container in Canada? We've got you covered!",
    description: "Whether you're looking to rent or buy containers, we offer high-quality containers tailored to your needs, perfect for storage, shipping, or custom projects.",
    list: ["Fast delivery", "Competitive pricing", "Reliable service guaranteed"],
    image: containerStackImage
  },
  {
    id: "project-cargo",
    title: "Project Cargo",
    description: "Every client has unique needs; we customize our services to meet your specific logistics requirements. Specialized transport for oversized, heavy-lift, or complex shipments—planned with precision and delivered with confidence across global routes.",
    image: projectCargoImage
  },
  {
    id: "general-cargo",
    title: "General Cargo",
    description: "We handle your general cargo with efficiency and care. Whether it’s packaged goods, machinery, or consumer products. Our streamlined processes ensure timely delivery and secure handling across global routes.",
    image: generalCargoImage
  },
  {
    id: "warehousing",
    title: "Transportation & Warehousing",
    description: "We leverage a robust network of partners worldwide to facilitate smooth and cost-effective transportation and warehousing solutions. Integrated solutions for secure storage and efficient cargo movement—delivering speed, reliability, and global reach from dock to destination.",
    image: warehousingImage
  }
];

export default function Home() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const [activeImage, setActiveImage] = useState(mexicoTruckImage);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground font-sans selection:bg-accent selection:text-white overflow-x-hidden">
      <Navbar />
      
      <main className="flex-grow pt-24 px-4 md:px-6 pb-10">
        {/* Hero Section */}
        <motion.section 
          ref={ref}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }} // Custom ease similar to Salient
          className="relative w-full h-[85vh] min-h-[600px] rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl shadow-accent/5 border border-white/10 mx-auto max-w-[1800px] group mb-6 z-0"
        >
              {/* Background Video with Parallax */}
              <motion.div 
                initial={{ scale: 1.1 }} 
                animate={{ scale: 1 }} 
                transition={{ duration: 2.0, ease: "easeOut" }}
                style={{ y, opacity }} 
                className="absolute inset-0 z-0"
              >
                <video 
                  autoPlay 
                  muted 
                  loop 
                  playsInline
                  className="w-full h-full object-cover"
                >
                  <source src={heroVideo} type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-black/30" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
              </motion.div>
              
              {/* Content */}
              <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
                <div className="overflow-hidden pt-20 md:pt-0">
                  <motion.div 
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                  >
                    <h1 className="text-4xl md:text-[5rem] font-heading font-black leading-[1.1] tracking-tighter text-white mb-8 drop-shadow-lg uppercase max-w-6xl mx-auto">
                      We simplify and solve complex logistical <span className="text-accent">challenges</span>
                    </h1>
                  </motion.div>
                </div>
                
                <div className="overflow-hidden max-w-4xl mx-auto mb-12">
                   <motion.div 
                    initial={{ y: 50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.4 }}
                   >
                    <p className="text-lg md:text-2xl text-white/90 font-medium leading-relaxed drop-shadow-md">
                      MQB World Logistics optimizes project cargo through multimodal import/export solutions engineered to meet complex logistical demands
                    </p>
                   </motion.div>
                </div>

                <div className="w-full px-4 md:px-0 mb-16 md:mb-0">
                  <HeroSearch />
                </div>
              </div>
            </motion.section>

            {/* Obstacles to Outcomes - Sticky Scroll Layout */}
            <section className="py-32 bg-background relative">
              <div className="container px-4 mx-auto">
                
                {/* Desktop Sticky Scroll Layout */}
                <div className="hidden md:flex gap-20 relative">
                   {/* Left Column: Sticky Image */}
                   <div className="w-1/2 h-screen sticky top-24 flex items-center justify-center rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-[#283E4C]">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeImage}
                          initial={{ opacity: 0, scale: 0.97, y: 20 }}
                          animate={{ opacity: 1, scale: 1, y: 0 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.7, ease: "easeInOut" }}
                          className="absolute inset-0 w-full h-full"
                        >
                          <img 
                            src={activeImage}
                            alt="Logistics Service"
                            className="w-full h-full object-cover"
                          />
                        </motion.div>
                      </AnimatePresence>
                      <div className="absolute inset-0 bg-black/20 z-10" />
                   </div>

                   {/* Right Column: Scrollable Text Content */}
                   <div className="w-1/2 py-20 flex flex-col gap-32">
                      {/* Header Section - Triggers Default Image */}
                      <motion.div 
                        onViewportEnter={() => setActiveImage(mexicoTruckImage)}
                        viewport={{ amount: 0.5, margin: "0px 0px -50% 0px" }}
                        className="min-h-[50vh] flex flex-col justify-center pl-10"
                      >
                         <motion.div
                           initial="hidden"
                           whileInView="visible"
                           viewport={{ once: true }}
                           variants={staggerContainer}
                         >
                           <motion.div variants={fadeInUp} className="flex flex-col gap-1 mb-6">
                             <span className="text-xs md:text-sm font-bold tracking-widest uppercase text-accent">Transportation & Warehousing</span>
                             <span className="text-xs md:text-sm font-bold tracking-widest uppercase text-accent">Complex Projects to Mexico</span>
                             <span className="text-xs md:text-sm font-bold tracking-widest uppercase text-accent">Seamless Logistics between Canada & Mexico 🇨🇦🇲🇽</span>
                           </motion.div>
                           
                           <motion.h2 variants={fadeInUp} className="text-3xl md:text-6xl font-heading font-black text-white mb-8 uppercase leading-tight">
                             You need it done, <br/> we've done it. <br/>
                             <span className="text-gray-400">From Obstacles <br/> to Outcomes.</span>
                           </motion.h2>

                           <motion.p variants={fadeInUp} className="text-lg text-gray-300 leading-relaxed mb-10 max-w-xl">
                             We specialize in efficient cross-border transportation solutions tailored to your business needs. Whether it's full truckload, LTL, or specialized freight, our team ensures smooth delivery, reliable timelines, and hassle-free customs handling.
                           </motion.p>

                           <motion.div variants={fadeInUp}>
                             <Link href="/contact">
                               <Button className="bg-white text-black hover:bg-gray-200 rounded-full px-8 py-6 font-bold text-lg uppercase transition-transform hover:scale-105">
                                  Get a Quote
                               </Button>
                             </Link>
                           </motion.div>
                         </motion.div>
                      </motion.div>

                      {/* Service Blocks */}
                      {SERVICES_DATA.map((item) => (
                        <motion.div 
                          key={item.id}
                          initial={{ opacity: 0, y: 50 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ amount: 0.5, margin: "-10% 0px -40% 0px" }}
                          onViewportEnter={() => setActiveImage(item.image)}
                          className="min-h-[60vh] flex flex-col justify-center pl-10"
                        >
                           <h3 className="text-4xl font-black text-white uppercase mb-6">{item.title}</h3>
                           {item.subtitle && (
                             <p className="text-lg text-accent font-bold mb-6 uppercase tracking-widest">{item.subtitle}</p>
                           )}
                           <p className="text-lg text-gray-300 leading-relaxed mb-8 text-xl">
                              {item.description}
                           </p>
                           
                           {item.list && (
                              <ul className="space-y-4 mb-8">
                                {item.list.map((listItem, i) => (
                                  <li key={i} className="flex items-center text-white/90 text-lg">
                                    <CheckCircle2 className="w-6 h-6 mr-3 text-accent" /> {listItem}
                                  </li>
                                ))}
                              </ul>
                           )}
                        </motion.div>
                      ))}
                   </div>
                </div>
                
                {/* Mobile Layout (Stack) */}
                <div className="md:hidden flex flex-col gap-12">
                  {/* Header Section */}
                  <div className="text-center px-4">
                     <div className="flex flex-col gap-1 mb-6 items-center">
                       <span className="text-xs font-bold tracking-widest uppercase text-accent">Transportation & Warehousing</span>
                       <span className="text-xs font-bold tracking-widest uppercase text-accent">Complex Projects to Mexico</span>
                       <span className="text-xs font-bold tracking-widest uppercase text-accent">Seamless Logistics between Canada & Mexico 🇨🇦🇲🇽</span>
                     </div>
                     <h2 className="text-3xl font-heading font-black text-white mb-6 uppercase leading-tight">
                       You need it done, <br/> we've done it. <br/>
                       <span className="text-gray-400">From Obstacles <br/> to Outcomes.</span>
                     </h2>
                     <p className="text-base text-gray-300 leading-relaxed mb-8">
                       We specialize in efficient cross-border transportation solutions tailored to your business needs. Whether it's full truckload, LTL, or specialized freight, our team ensures smooth delivery, reliable timelines, and hassle-free customs handling.
                     </p>
                     <Link href="/contact">
                       <Button className="bg-white text-black hover:bg-gray-200 rounded-full px-8 py-6 font-bold text-lg uppercase w-full">
                          Get a Quote
                       </Button>
                     </Link>
                  </div>

                  {/* Services List */}
                  <div className="space-y-16">
                     {/* Default / Mexico */}
                     <div className="space-y-6">
                        <div className="rounded-2xl overflow-hidden h-[300px] shadow-lg border border-white/10">
                           <img src={mexicoTruckImage} alt="Mexico Logistics" className="w-full h-full object-cover" />
                        </div>
                     </div>

                     {SERVICES_DATA.map((item) => (
                        <div key={item.id} className="space-y-6 px-4">
                           <div className="rounded-2xl overflow-hidden h-[300px] shadow-lg border border-white/10 sticky top-24 z-10">
                              <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                           </div>
                           <div className="relative z-20 bg-background/80 backdrop-blur-sm p-4 rounded-xl border border-white/5">
                              <h3 className="text-3xl font-black text-white uppercase mb-4">{item.title}</h3>
                              {item.subtitle && (
                                <p className="text-sm text-accent font-bold mb-4 uppercase tracking-widest">{item.subtitle}</p>
                              )}
                              <p className="text-gray-300 leading-relaxed mb-6">
                                 {item.description}
                              </p>
                              {item.list && (
                                <ul className="space-y-3">
                                  {item.list.map((listItem, i) => (
                                    <li key={i} className="flex items-center text-white/90 text-sm">
                                      <CheckCircle2 className="w-5 h-5 mr-3 text-accent" /> {listItem}
                                    </li>
                                  ))}
                                </ul>
                              )}
                           </div>
                        </div>
                     ))}
                  </div>
                </div>
                
              </div>
            </section>

            {/* SKY, LAND, SEA Section */}
            <section className="pb-32 bg-background relative">
              <div className="container px-8 md:px-4 mx-auto">
                <motion.h2 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8 }}
                  className="text-3xl md:text-4xl font-heading font-bold text-white text-center mb-16 uppercase max-w-xs mx-auto md:max-w-none"
                >
                  We excel in all domains
                </motion.h2>
                
                <motion.div 
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  variants={staggerContainer}
                  className="grid grid-cols-1 lg:grid-cols-3 gap-6 auto-rows-fr"
                >
                  {/* SKY Card */}
                  <motion.div 
                    variants={{
                      hidden: { opacity: 0, x: -30 },
                      visible: { opacity: 1, x: 0, transition: { duration: 1, ease: "easeOut" } }
                    }}
                    className="group relative rounded-2xl md:rounded-3xl overflow-hidden bg-card border border-white/5 hover:border-accent/30 transition-colors duration-500 h-[600px]"
                  >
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
                  <motion.div 
                    variants={{
                      hidden: { opacity: 0, y: 30 },
                      visible: { opacity: 1, y: 0, transition: { duration: 1, ease: "easeOut", delay: 0.2 } }
                    }} 
                    className="group relative rounded-2xl md:rounded-3xl overflow-hidden bg-card border border-white/5 hover:border-accent/30 transition-colors duration-500 h-[600px]"
                  >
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
                  <motion.div 
                    variants={{
                      hidden: { opacity: 0, x: 30 },
                      visible: { opacity: 1, x: 0, transition: { duration: 1, ease: "easeOut", delay: 0.4 } }
                    }}
                    className="group relative rounded-2xl md:rounded-3xl overflow-hidden bg-card border border-white/5 hover:border-accent/30 transition-colors duration-500 h-[600px]"
                  >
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
                     <p className="text-xs md:text-sm font-bold tracking-widest uppercase text-accent mb-4">World Class Experience</p>
                     <h2 className="text-3xl md:text-6xl font-heading font-black text-white mb-8 uppercase">
                        Industries Served
                     </h2>
                     <p className="text-xl text-gray-400 leading-relaxed mb-6">
                        Without a doubt, our combined expertise distinguishes Pinnacle from the competition. But it’s how we organize this world-class knowledge and bring it to market that truly separates us.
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
                          className="relative h-[300px] group overflow-hidden border border-white/5 rounded-2xl md:rounded-3xl"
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
                 className="max-w-4xl mx-auto relative z-10 px-8 md:px-0"
               >
                  <h2 className="text-4xl md:text-9xl font-heading font-black text-white mb-10 leading-[0.9]">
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
    </div>
  );
}
