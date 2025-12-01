import { Navbar, Footer } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

import shipImage from "@assets/generated_images/cargo_ship_at_sea.png";
import truckImage from "@assets/generated_images/autonomous_truck_on_highway.png";
import planeImage from "@assets/generated_images/air_cargo_plane_in_flight.png";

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
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground font-sans selection:bg-accent selection:text-white overflow-x-hidden">
      <Navbar />
      
      <main className="flex-grow pt-0 px-0 pb-10">
        {/* Services Sticky Section - Replaced with user provided HTML/CSS structure converted to Tailwind */}
        <section className="bg-[#163442] text-white py-24 px-6 md:px-[8%]">
          <div className="flex flex-col md:flex-row gap-12 items-start">
            
            {/* Left Column */}
            <div className="w-full md:w-[40%] shrink-0">
              <div className="sticky top-[15vh] rounded-[24px] overflow-hidden">
                <img 
                  src={mexicoTruckImage} 
                  alt="Cross-border logistics truck" 
                  className="w-full h-auto block" 
                />
              </div>
            </div>

            {/* Right Column */}
            <div className="flex-1 w-full">
              <div className="mb-12">
                <p className="tracking-[0.12em] uppercase text-[0.85rem] text-[#33a3d8] mb-4 leading-relaxed font-bold">
                  TRANSPORTATION &amp; WAREHOUSING<br/>
                  COMPLEX PROJECTS TO MEXICO<br/>
                  SEAMLESS LOGISTICS BETWEEN CANADA &amp; MEXICO 🇨🇦🇲🇽
                </p>
                <h2 className="text-[2.1rem] md:text-[2.8rem] leading-[1.1] mb-6 font-heading font-black">
                  You need it done, we've done it.<br/>
                  <span className="text-[#a8b3c0]">From Obstacles to Outcomes.</span>
                </h2>
                <p className="max-w-[36rem] mb-8 text-lg md:text-xl leading-relaxed text-gray-200">
                  We specialize in efficient cross-border transportation solutions tailored to your business needs.
                  Whether it's full truckload, LTL, or specialized freight, our team ensures smooth delivery,
                  reliable timelines, and hassle-free customs handling.
                </p>
                <Link href="/contact" className="inline-block px-8 py-4 rounded-full bg-white text-[#163442] font-bold hover:bg-gray-100 transition-colors">
                  Get a Quote
                </Link>
              </div>

              {/* Service Blocks */}
              <div className="py-14 border-t border-white/10">
                <h3 className="text-2xl font-bold mb-3 text-white">Containers</h3>
                <p className="max-w-[32rem] text-gray-300 leading-relaxed text-lg mb-4">
                  Need a Container in Canada? We've got you covered! Whether you're looking to rent or buy containers,
                  we offer high-quality containers tailored to your needs, perfect for storage, shipping, or custom projects.
                </p>
                <ul className="pl-5 list-disc space-y-2 text-gray-300 text-lg marker:text-[#33a3d8]">
                  <li>Fast delivery</li>
                  <li>Competitive pricing</li>
                  <li>Reliable service guaranteed</li>
                </ul>
              </div>

              <div className="py-14 border-t border-white/10">
                <h3 className="text-2xl font-bold mb-3 text-white">Project Cargo</h3>
                <p className="max-w-[32rem] text-gray-300 leading-relaxed text-lg">
                  Every client has unique needs; we customize our services to meet your specific logistics requirements.
                  Specialized transport for oversized, heavy-lift, or complex shipments—planned with precision and
                  delivered with confidence across global routes.
                </p>
              </div>

              <div className="py-14 border-t border-white/10">
                <h3 className="text-2xl font-bold mb-3 text-white">General Cargo</h3>
                <p className="max-w-[32rem] text-gray-300 leading-relaxed text-lg">
                  We handle your general cargo with efficiency and care. Whether it’s packaged goods, machinery, or
                  consumer products. Our streamlined processes ensure timely delivery and secure handling across global routes.
                </p>
              </div>

              <div className="py-14 border-t border-white/10">
                <h3 className="text-2xl font-bold mb-3 text-white">Transportation &amp; Warehousing</h3>
                <p className="max-w-[32rem] text-gray-300 leading-relaxed text-lg">
                  We leverage a robust network of partners worldwide to facilitate smooth and cost-effective transportation
                  and warehousing solutions. Integrated solutions for secure storage and efficient cargo movement—delivering
                  speed, reliability, and global reach from dock to destination.
                </p>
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
