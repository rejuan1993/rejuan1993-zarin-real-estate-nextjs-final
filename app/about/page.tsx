'use client';

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <div className="pt-[70px] bg-slate-50 min-h-screen selection:bg-brand-green selection:text-white">
      
      {/* Hero Banner */}
      <section className="relative h-[60vh] min-h-[500px] flex items-center justify-center">
        <Image 
          src="/admin-contact.jpg" 
          alt="Bangladeshi real estate professional portrait" 
          fill 
          sizes="100vw"
          className="object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-50 to-transparent"></div>
        <div className="absolute inset-0 bg-black/20"></div>

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <p className="text-white text-xs font-bold tracking-[0.2em] uppercase mb-4 drop-shadow-md">ZARIN REAL ESTATE DEVELOPERS</p>
            <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter drop-shadow-lg mb-6">
              <span className="bg-[#57bc16] px-4 -ml-4 leading-[1.1] inline-block">All About Us</span>
            </h1>
            <p className="text-white font-medium max-w-md text-lg leading-relaxed drop-shadow-md">
              Where architectural mastery meets the science of human emotion. We don&apos;t just sell real estate; we curate legacies.
            </p>
          </motion.div>
        </div>
        
        <div className="absolute bottom-10 right-10 text-xs font-bold tracking-widest uppercase flex items-center gap-2 text-slate-800">
           SCROLL TO EXPLORE <span className="text-brand-green">↓</span>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-24 relative bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="flex flex-col md:flex-row gap-16 items-center">
              <div className="md:w-1/2 relative">
                 <h2 className="text-4xl md:text-6xl font-black text-brand-dark leading-[1.1] tracking-tight mb-8">
                    Curating spaces<br/>that transcend<br/>utility.
                 </h2>
                 <p className="text-slate-500 font-medium mb-12 leading-relaxed">
                   Zarin was founded on the belief that real estate is not a transaction of square footage, but a curation of human experience. We approach every development with the precision of an architect and the soul of a storyteller.
                 </p>
                 <div className="bg-white border-l-4 border-brand-green p-8 shadow-xl shadow-slate-200/50 rounded-r-xl">
                   <p className="text-slate-700 font-medium italic text-lg leading-relaxed">
                     &quot;Luxury is not about excess; it is about the intentionality of space, the quality of light, and the silence of exceptional design.&quot;
                   </p>
                 </div>
                 
                 {/* Decorative background text */}
                 <div className="absolute -top-10 -left-10 text-[180px] font-black text-slate-50 uppercase tracking-tighter opacity-70 -z-10 select-none">
                    STORY
                 </div>
              </div>
              <div className="md:w-1/2">
                 <div className="relative aspect-[3/4] w-full max-w-md mx-auto rounded-3xl overflow-hidden shadow-2xl">
                    <Image 
                      src="/admin-contact.jpg" 
                      alt="Bangladeshi real estate professional portrait" 
                      fill 
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                    />
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-slate-100 text-center">
              <div>
                 <p className="text-5xl md:text-6xl font-black text-[#57bc16] mb-4">$12.4B</p>
                 <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400">ASSETS MANAGED</p>
              </div>
              <div>
                 <p className="text-5xl md:text-6xl font-black text-[#57bc16] mb-4">98%</p>
                 <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400">RETENTION RATE</p>
              </div>
              <div>
                 <p className="text-5xl md:text-6xl font-black text-[#57bc16] mb-4">14</p>
                 <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400">GLOBAL HUBS</p>
              </div>
              <div>
                 <p className="text-5xl md:text-6xl font-black text-[#57bc16] mb-4">250+</p>
                 <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400">DESIGN LAURELS</p>
              </div>
           </div>
        </div>
      </section>

      {/* Ethics Section */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
           <div className="mb-16">
              <h2 className="text-4xl md:text-6xl font-black text-brand-dark tracking-tight mb-4">Our Core <span className="text-[#57bc16] italic font-normal">Ethics</span></h2>
              <p className="text-slate-500 font-medium">Fundamental pillars that define every blueprint we sign.</p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-0 bg-white shadow-xl shadow-slate-200/50 rounded-2xl overflow-hidden border border-slate-100">
              <div className="p-12 border-b md:border-b-0 md:border-r border-slate-100 hover:bg-slate-50 transition-colors">
                 <div className="w-10 h-10 mb-8 text-[#57bc16]">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
                 </div>
                 <h3 className="text-lg font-black text-brand-dark tracking-widest uppercase mb-4">STRUCTURAL INTEGRITY</h3>
                 <p className="text-slate-500 text-sm font-medium leading-relaxed">We build for generations, prioritizing materials and methods that withstand the test of time and climate change.</p>
              </div>
              <div className="p-12 border-b md:border-b-0 md:border-r border-slate-100 hover:bg-slate-50 transition-colors">
                 <div className="w-10 h-10 mb-8 text-[#57bc16]">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"></path><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
                 </div>
                 <h3 className="text-lg font-black text-brand-dark tracking-widest uppercase mb-4">ECOLOGICAL HARMONY</h3>
                 <p className="text-slate-500 text-sm font-medium leading-relaxed">Sustainable integration is not a luxury feature; it is our foundation. Every project aims for absolute carbon neutrality.</p>
              </div>
              <div className="p-12 hover:bg-slate-50 transition-colors">
                 <div className="w-10 h-10 mb-8 text-[#57bc16]">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
                 </div>
                 <h3 className="text-lg font-black text-brand-dark tracking-widest uppercase mb-4">LUMINOUS DESIGN</h3>
                 <p className="text-slate-500 text-sm font-medium leading-relaxed">The manipulation of natural light is our signature, creating interiors that breathe and evolve throughout the day.</p>
              </div>
           </div>
        </div>
      </section>

      {/* The Collective Section */}
      <section className="py-24 bg-white border-t border-slate-100 border-b">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-16">
               <h2 className="text-4xl md:text-5xl font-black text-brand-dark tracking-tight uppercase">THE COLLECTIVE</h2>
               <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400 hidden md:block">LEADERSHIP & VISION</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
               <div className="group cursor-pointer">
                  <div className="relative aspect-[3/4] mb-6 overflow-hidden rounded-2xl bg-slate-100">
                     <Image src="/admin-contact.jpg" alt="Bangladeshi real estate professional portrait" fill sizes="(max-width: 768px) 100vw, 25vw" className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105" />
                  </div>
                  <h4 className="text-lg font-black text-brand-dark tracking-tight">JULIAN ZARIN</h4>
                  <p className="text-[10px] font-bold tracking-widest uppercase text-brand-green mt-1">CHIEF VISIONARY</p>
               </div>
               <div className="group cursor-pointer lg:mt-8">
                  <div className="relative aspect-[3/4] mb-6 overflow-hidden rounded-2xl bg-slate-100">
                     <Image src="/admin-contact.jpg" alt="Bangladeshi real estate professional portrait" fill sizes="(max-width: 768px) 100vw, 25vw" className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105" />
                  </div>
                  <h4 className="text-lg font-black text-brand-dark tracking-tight">ELENA MORETTI</h4>
                  <p className="text-[10px] font-bold tracking-widest uppercase text-brand-green mt-1">DESIGN PRINCIPAL</p>
               </div>
               <div className="group cursor-pointer">
                  <div className="relative aspect-[3/4] mb-6 overflow-hidden rounded-2xl bg-slate-100">
                     <Image src="/admin-contact.jpg" alt="Bangladeshi real estate professional portrait" fill sizes="(max-width: 768px) 100vw, 25vw" className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105" />
                  </div>
                  <h4 className="text-lg font-black text-brand-dark tracking-tight">MARCUS THORNE</h4>
                  <p className="text-[10px] font-bold tracking-widest uppercase text-brand-green mt-1">GLOBAL OPS</p>
               </div>
               <div className="group cursor-pointer lg:mt-8">
                  <div className="relative aspect-[3/4] mb-6 overflow-hidden rounded-2xl bg-slate-100">
                     <Image src="/admin-contact.jpg" alt="Bangladeshi real estate professional portrait" fill sizes="(max-width: 768px) 100vw, 25vw" className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105" />
                  </div>
                  <h4 className="text-lg font-black text-brand-dark tracking-tight">SANA AL-FAYED</h4>
                  <p className="text-[10px] font-bold tracking-widest uppercase text-brand-green mt-1">STRATEGY LEAD</p>
               </div>
            </div>
         </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 flex items-center justify-center">
         <Image 
          src="/admin-contact.jpg" 
          alt="Bangladeshi real estate professional portrait" 
          fill 
          sizes="100vw"
          className="object-cover opacity-50 contrast-125"
        />
        <div className="absolute inset-0 bg-white/70 backdrop-blur-sm"></div>
        
        <div className="relative z-10 text-center max-w-3xl mx-auto px-4">
           <h2 className="text-6xl md:text-8xl font-black text-brand-dark tracking-tighter mb-10">
              Acquire a legacy.
           </h2>
           <Link href="/contact">
             <button className="bg-[#57bc16] hover:bg-[#489c13] text-white px-10 py-5 rounded-xl font-bold transition-all shadow-xl active:scale-95 text-sm uppercase tracking-widest">
               INITIATE INQUIRY
             </button>
           </Link>
        </div>
      </section>

    </div>
  );
}
