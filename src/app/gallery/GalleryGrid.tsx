"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ZoomIn, X, Calendar, Award, ShieldCheck, Wrench } from "lucide-react";

interface GalleryItem {
  src: string;
  alt: string;
  category: "certificates" | "workshop";
  title: string;
  description: string;
}

export default function GalleryGrid() {
  const [activeFilter, setActiveFilter] = useState<"all" | "certificates" | "workshop">("all");
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const images: GalleryItem[] = [
    {
      src: "/images/honda-hness-cb350-engine-repair-service-pondicherry.jpg",
      alt: "Honda H'ness CB350 Engine Repair and Diagnostics - Shankar Service Centre",
      category: "workshop",
      title: "Honda H'ness CB350 Engine Overhaul",
      description: "Our certified technicians performing a complex engine rebuild and diagnostic service on a Honda H'ness CB350 at our Pondicherry workshop."
    },
    {
      src: "/images/honda-scooter-motorcycle-service-mechanic.jpg",
      alt: "Experienced Honda mechanic diagnosing and servicing two-wheeler in Pondicherry",
      category: "workshop",
      title: "Professional Honda Mechanic at Work",
      description: "Our skilled specialists performing detailed checks and maintenance to ensure dealer-level performance and riding safety."
    },
    {
      src: "/images/honda-cb350-engine-components-parts-restoration.jpg",
      alt: "Honda CB350 Engine Component Disassembly & Part Inspection",
      category: "workshop",
      title: "Engine Parts Organization & Knolling",
      description: "Pre-assembly inspection showing Honda CB350 engine components laid out meticulously to ensure maximum precision and clean restoration."
    },
    {
      src: "/images/honda-technician-skill-contest-certificates-shankar-pondicherry.jpg",
      alt: "Honda Technician Skill Contest Certificates Zonal and National Level - A. Shankar",
      category: "certificates",
      title: "Honda Technician Skill Contest Awards",
      description: "Certificates of Excellence awarded to A. Shankar for outstanding performance in National and Zonal Honda Technician Skill Contests (2004-2005)."
    },
    {
      src: "/images/honda-two-wheeler-repair-workshop-pondicherry.jpg",
      alt: "Inside Shankar Two Wheeler Service & Spare Centre workshop in Pondicherry",
      category: "workshop",
      title: "Advanced Two-Wheeler Service Bay",
      description: "A complete overview of our professional garage bay equipped with specialized tools, hydraulic lifts, and genuine Honda parts inventory."
    },
    {
      src: "/images/honda-cb350-motorcycle-engine-maintenance-workshop.jpg",
      alt: "Honda CB350 Cylinder Head Assembly & Maintenance",
      category: "workshop",
      title: "Cylinder Head Rebuild & Valve Adjustment",
      description: "Detailed shot of our technician assembling a Honda CB350 cylinder head, checking valve clearances and cam chain tension for optimal performance."
    },
    {
      src: "/images/Certified by Honda Motorcycle & Scooter India Ltd.jpg",
      alt: "Official Service Training Certification by HMSI",
      category: "certificates",
      title: "Official Honda HMSI Training Certificate",
      description: "Technical certification earned by our lead technician from Honda's official training program, ensuring dealer-level expertise."
    },
    {
      src: "/images/honda-motorcycle-maintenance-specialists.jpg",
      alt: "Certified technician working on a Honda motorcycle engine block at Shankar Service",
      category: "workshop",
      title: "Honda Motorcycle Diagnostics & Maintenance",
      description: "Applying professional tuning and diagnostic checks on a Honda engine to restore efficiency, responsiveness, and fuel economy."
    },
    {
      src: "/images/Certified by HMSI & Regional Centres, Bangalore.jpg",
      alt: "Honda Motorcycle Technical Training Certification",
      category: "certificates",
      title: "Regional Training Center Certificate",
      description: "Honda technical course training certification received at the Regional Training Centre in Bangalore, specializing in new model support."
    },
    {
      src: "/images/honda-hness-cb350-customer-motorcycle.jpg",
      alt: "Honda H'ness CB350 motorcycle parked outside Shankar Two Wheeler Service Centre",
      category: "workshop",
      title: "Honda H'ness CB350 Custom Care",
      description: "A proud customer's Honda H'ness CB350 after receiving complete periodic servicing, polishing, and test ride validation."
    },
    {
      src: "/images/honda-activa-e-electric-scooter-service-pondicherry.webp",
      alt: "Honda Activa e electric scooter service training and support at Shankar Service Centre",
      category: "workshop",
      title: "Honda Activa e EV Service – Coming Soon",
      description: "Gearing up for the future of green mobility. We are preparing specialized diagnostic tools, EV battery safety equipment, and technical training to service the upcoming Honda Activa e electric scooter in Pondicherry."
    },
    {
      src: "/images/honda-cbr-250r-first-gen-original-condition.jpeg",
      alt: "Honda CBR 250R first generation original condition before service",
      category: "workshop",
      title: "CBR 250R Restoration: Original State",
      description: "The initial assessment of a first-generation Honda CBR 250R. Brought to our workshop showing signs of heavy wear, aged panels, and requiring a complete mechanical rebuild."
    },
    {
      src: "/images/honda-cbr-250r-first-gen-before-restoration-1.jpeg",
      alt: "Honda CBR 250R first gen bike strip down inspection",
      category: "workshop",
      title: "CBR 250R: Inspection & Diagnostics",
      description: "Beginning the teardown phase. Every bolt, fairing clip, and cable routing is inspected to outline a complete checklist for the restoration process."
    },
    {
      src: "/images/honda-cbr-250r-first-gen-before-restoration-2.jpeg",
      alt: "Honda CBR 250R fairings removed during restoration",
      category: "workshop",
      title: "CBR 250R: Fairing & Panel Teardown",
      description: "Disassembling the outer body panels to reveal the chassis and cooling systems. Removing years of road grime to prepare for chassis restoration."
    },
    {
      src: "/images/honda-cbr-250r-frame-chassis-strip-down.jpeg",
      alt: "Honda CBR 250R stripped chassis and frame at workshop",
      category: "workshop",
      title: "CBR 250R: Chassis & Frame Strip Down",
      description: "Chassis restoration in progress. The frame is stripped of all components, cleaned, and checked for alignment and paint touch-ups to prevent rusting."
    },
    {
      src: "/images/honda-cbr-250r-engine-disassembly-restoration.jpeg",
      alt: "Honda CBR 250R engine block and throttle body disassembly",
      category: "workshop",
      title: "CBR 250R: Engine Overhaul & Servicing",
      description: "Diving deep into the DOHC 250cc engine. Complete cleaning of the throttle body, valve clearance adjustments, and replacing worn seals for peak compression."
    },
    {
      src: "/images/honda-cbr-250r-fully-restored-finished-product.webp",
      alt: "Honda CBR 250R first generation fully restored back to showroom condition",
      category: "workshop",
      title: "CBR 250R: Fully Restored Finished Product",
      description: "The final showcase! The first-generation Honda CBR 250R fully assembled with polished panels, restored engine performance, and a brand new look."
    }
  ];

  const filteredImages = activeFilter === "all"
    ? images
    : images.filter(img => img.category === activeFilter);

  return (
    <div className="max-w-6xl mx-auto">
      {/* Category Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        <button
          onClick={() => setActiveFilter("all")}
          className={`px-6 py-2.5 rounded-full font-medium text-sm transition-all duration-300 ${
            activeFilter === "all"
              ? "bg-primary text-white shadow-md shadow-primary/20 scale-105"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
          }`}
        >
          All Photos
        </button>
        <button
          onClick={() => setActiveFilter("certificates")}
          className={`px-6 py-2.5 rounded-full font-medium text-sm transition-all duration-300 flex items-center gap-2 ${
            activeFilter === "certificates"
              ? "bg-primary text-white shadow-md shadow-primary/20 scale-105"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
          }`}
        >
          <Award className="w-4 h-4" />
          Official Certificates
        </button>
        <button
          onClick={() => setActiveFilter("workshop")}
          className={`px-6 py-2.5 rounded-full font-medium text-sm transition-all duration-300 flex items-center gap-2 ${
            activeFilter === "workshop"
              ? "bg-primary text-white shadow-md shadow-primary/20 scale-105"
              : "bg-slate-100 text-slate-600 hover:bg-slate-200"
          }`}
        >
          <Wrench className="w-4 h-4" />
          Workshop & Services
        </button>
      </div>

      {/* Gallery Grid */}
      <motion.div 
        layout 
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredImages.map((img, idx) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              key={img.src}
              onClick={() => setSelectedImage(img)}
              className="group relative aspect-square rounded-2xl overflow-hidden bg-slate-100 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-2 rounded-full text-white transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                  <ZoomIn className="w-5 h-5" />
                </span>
                <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-1">
                  {img.category === "certificates" ? "Certification" : "Workshop Service"}
                </span>
                <h3 className="text-white font-bold text-lg leading-tight mb-1">{img.title}</h3>
                <p className="text-slate-200 text-xs line-clamp-2">{img.description}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Lightbox / Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/90 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
            onClick={() => setSelectedImage(null)}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 p-2.5 rounded-full transition-colors duration-200"
              aria-label="Close modal"
            >
              <X className="w-6 h-6" />
            </button>

            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-slate-900 border border-slate-800 rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl flex flex-col md:flex-row"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image side */}
              <div className="md:w-3/5 bg-black flex items-center justify-center relative aspect-[4/3] md:aspect-auto">
                <img
                  src={selectedImage.src}
                  alt={selectedImage.alt}
                  className="w-full h-full object-contain max-h-[70vh] md:max-h-[600px]"
                />
              </div>

              {/* Content side */}
              <div className="md:w-2/5 p-6 md:p-8 flex flex-col justify-between text-white">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    {selectedImage.category === "certificates" ? (
                      <span className="bg-amber-500/10 text-amber-400 border border-amber-500/20 px-3 py-1 rounded-full text-xs font-semibold tracking-wide flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5" />
                        Credentials
                      </span>
                    ) : (
                      <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-full text-xs font-semibold tracking-wide flex items-center gap-1.5">
                        <Wrench className="w-3.5 h-3.5" />
                        Workshop
                      </span>
                    )}
                    <span className="bg-slate-800 text-slate-300 px-3 py-1 rounded-full text-xs font-medium">
                      Honda Expertise
                    </span>
                  </div>

                  <h2 className="text-2xl font-bold mb-4 text-white leading-tight">
                    {selectedImage.title}
                  </h2>
                  <p className="text-slate-350 text-sm leading-relaxed mb-6">
                    {selectedImage.description}
                  </p>
                </div>

                <div className="border-t border-slate-800 pt-6 mt-6">
                  <div className="flex items-center gap-3 text-slate-400 text-xs">
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Verified Honda Service Standards in Pondicherry</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
