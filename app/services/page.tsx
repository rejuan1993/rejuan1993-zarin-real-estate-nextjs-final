'use client';

import Image from "next/image";
import Link from "next/link";
import { MoveRight, ShieldCheck, TrendingUp, Handshake, PenTool } from "lucide-react";

export default function ServicesPage() {
  return (
    <div className="pt-[100px] bg-slate-50 min-h-screen selection:bg-brand-green selection:text-white">
      
      {/* Header */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 mb-16 pt-10">
        <div className="text-xs font-bold tracking-widest text-slate-400 uppercase mb-4 flex items-center gap-2">
           <Link href="/" className="hover:text-brand-green transition-colors">HOME</Link>
           <span>›</span>
           <span className="text-brand-green text-opacity-80">OUR EXPERTISE</span>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-slate-200 pb-8">
           <h1 className="text-4xl md:text-6xl font-black text-brand-dark tracking-tight">Our Services</h1>
           <p className="text-slate-500 font-medium max-w-sm italic">Comprehensive real estate solutions designed for the most discerning clients and ambitious investors.</p>
        </div>
      </div>

      {/* Services List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32 space-y-12">
         
         <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-100 flex flex-col md:flex-row gap-12 items-center group">
            <div className="w-full md:w-1/2">
               <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-8 text-brand-green group-hover:bg-brand-green group-hover:text-white transition-all shadow-sm">
                  <ShieldCheck className="w-8 h-8" />
               </div>
               <h2 className="text-3xl font-black text-brand-dark mb-4 tracking-tight">Private Acquisitions</h2>
               <p className="text-slate-500 font-medium leading-relaxed mb-8">Access off-market properties and exclusive listings before they reach the public domain. Our network guarantees absolute discretion and priority access.</p>
               <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-3 text-sm font-medium text-slate-600"><span className="w-1.5 h-1.5 bg-brand-green rounded-full"></span> Off-market Opportunities</li>
                  <li className="flex items-center gap-3 text-sm font-medium text-slate-600"><span className="w-1.5 h-1.5 bg-brand-green rounded-full"></span> Confidential Bidding</li>
                  <li className="flex items-center gap-3 text-sm font-medium text-slate-600"><span className="w-1.5 h-1.5 bg-brand-green rounded-full"></span> Legal & Contract Advisory</li>
               </ul>
               <Link href="/contact?formType=general_inquiry&subject=Request%20Assistance" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-green hover:text-emerald-700 transition-colors">
                  Speak to an Advisor <MoveRight className="w-4 h-4" />
               </Link>
            </div>
            <div className="w-full md:w-1/2 relative h-[400px] rounded-2xl overflow-hidden shadow-lg">
               <Image src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80" alt="Private Acquisitions" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
         </div>

         <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-100 flex flex-col md:flex-row-reverse gap-12 items-center group">
            <div className="w-full md:w-1/2">
               <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-8 text-brand-green group-hover:bg-brand-green group-hover:text-white transition-all shadow-sm">
                  <TrendingUp className="w-8 h-8" />
               </div>
               <h2 className="text-3xl font-black text-brand-dark mb-4 tracking-tight">Investment Strategy</h2>
               <p className="text-slate-500 font-medium leading-relaxed mb-8">Maximize ROI with data-driven portfolio management. We analyze emerging markets, zoning shifts, and infrastructure developments to position your capital perfectly.</p>
               <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-3 text-sm font-medium text-slate-600"><span className="w-1.5 h-1.5 bg-brand-green rounded-full"></span> Market Trend Forecasting</li>
                  <li className="flex items-center gap-3 text-sm font-medium text-slate-600"><span className="w-1.5 h-1.5 bg-brand-green rounded-full"></span> Yield Optimization</li>
                  <li className="flex items-center gap-3 text-sm font-medium text-slate-600"><span className="w-1.5 h-1.5 bg-brand-green rounded-full"></span> Commercial Syndication</li>
               </ul>
               <Link href="/contact" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-green hover:text-emerald-700 transition-colors">
                  Analyze Portfolio <MoveRight className="w-4 h-4" />
               </Link>
            </div>
            <div className="w-full md:w-1/2 relative h-[400px] rounded-2xl overflow-hidden shadow-lg">
               <Image src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80" alt="Investment Strategy" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
         </div>

         <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-100 flex flex-col md:flex-row gap-12 items-center group">
            <div className="w-full md:w-1/2">
               <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-8 text-brand-green group-hover:bg-brand-green group-hover:text-white transition-all shadow-sm">
                  <Handshake className="w-8 h-8" />
               </div>
               <h2 className="text-3xl font-black text-brand-dark mb-4 tracking-tight">Raw Materials</h2>
               <p className="text-slate-500 font-medium leading-relaxed mb-8">We supply reliable construction raw materials, quality blocks, and essential building materials to support strong, durable, and cost-effective development projects across Bangladesh.</p>
               <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-3 text-sm font-medium text-slate-600"><span className="w-1.5 h-1.5 bg-brand-green rounded-full"></span> Construction Raw Materials</li>
                  <li className="flex items-center gap-3 text-sm font-medium text-slate-600"><span className="w-1.5 h-1.5 bg-brand-green rounded-full"></span> Quality Building Blocks</li>
                  <li className="flex items-center gap-3 text-sm font-medium text-slate-600"><span className="w-1.5 h-1.5 bg-brand-green rounded-full"></span> Project-Support Materials</li>
               </ul>
               <Link href="/contact" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-green hover:text-emerald-700 transition-colors">
                  Request Supply Support <MoveRight className="w-4 h-4" />
               </Link>
            </div>
            <div className="w-full md:w-1/2 relative h-[400px] rounded-2xl overflow-hidden shadow-lg">
               <Image src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=800&q=80" alt="Raw Materials" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
         </div>

         <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-100 flex flex-col md:flex-row-reverse gap-12 items-center group">
            <div className="w-full md:w-1/2">
               <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-8 text-brand-green group-hover:bg-brand-green group-hover:text-white transition-all shadow-sm">
                  <PenTool className="w-8 h-8" />
               </div>
               <h2 className="text-3xl font-black text-brand-dark mb-4 tracking-tight">Architecture Consulting</h2>
               <p className="text-slate-500 font-medium leading-relaxed mb-8">Collaborate with our award-winning design partners to conceptualize and execute your ultimate living space or commercial vision.</p>
               <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-3 text-sm font-medium text-slate-600"><span className="w-1.5 h-1.5 bg-brand-green rounded-full"></span> Master Planning</li>
                  <li className="flex items-center gap-3 text-sm font-medium text-slate-600"><span className="w-1.5 h-1.5 bg-brand-green rounded-full"></span> Design Conceptualization</li>
                  <li className="flex items-center gap-3 text-sm font-medium text-slate-600"><span className="w-1.5 h-1.5 bg-brand-green rounded-full"></span> Project Management</li>
               </ul>
               <Link href="/contact" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-green hover:text-emerald-700 transition-colors">
                  Consult Designers <MoveRight className="w-4 h-4" />
               </Link>
            </div>
            <div className="w-full md:w-1/2 relative h-[400px] rounded-2xl overflow-hidden shadow-lg">
               <Image src="https://images.unsplash.com/photo-1628624747186-a941c476b7ef?auto=format&fit=crop&w=800&q=80" alt="Architecture Consulting" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
         </div>

         <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-slate-100 flex flex-col md:flex-row gap-12 items-center group">
            <div className="w-full md:w-1/2">
               <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-8 text-brand-green group-hover:bg-brand-green group-hover:text-white transition-all shadow-sm">
                  <ShieldCheck className="w-8 h-8" />
               </div>
               <h2 className="text-3xl font-black text-brand-dark mb-4 tracking-tight">Property Management</h2>
               <p className="text-slate-500 font-medium leading-relaxed mb-8">Comprehensive end-to-end management for your real estate assets. We ensure your properties operate efficiently and profitably while preserving their value.</p>
               <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-3 text-sm font-medium text-slate-600"><span className="w-1.5 h-1.5 bg-brand-green rounded-full"></span> Tenant Placement</li>
                  <li className="flex items-center gap-3 text-sm font-medium text-slate-600"><span className="w-1.5 h-1.5 bg-brand-green rounded-full"></span> Financial Reporting</li>
                  <li className="flex items-center gap-3 text-sm font-medium text-slate-600"><span className="w-1.5 h-1.5 bg-brand-green rounded-full"></span> Maintenance & Care</li>
               </ul>
               <Link href="/contact" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-green hover:text-emerald-700 transition-colors">
                  Meet the Managers <MoveRight className="w-4 h-4" />
               </Link>
            </div>
            <div className="w-full md:w-1/2 relative h-[400px] rounded-2xl overflow-hidden shadow-lg">
               <Image src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80" alt="Property Management" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
         </div>

         {/* CTA Section */}
         <div className="w-full mx-auto pt-8">
            <div className="bg-[#bdfa4b] rounded-3xl p-12 md:p-16 text-center shadow-lg border border-[#a8e63a]/50">
               <h2 className="text-4xl md:text-5xl font-black text-[#1a2e05] mb-6 tracking-tight">Ready to Start Your<br className="hidden md:block"/> Journey?</h2>
               <p className="text-[#2b4c08] font-medium mb-10 max-w-2xl mx-auto text-lg">
                  Connect with our elite advisory team to discuss your architectural and real estate aspirations.
               </p>
               <Link href="/contact" className="inline-flex items-center justify-center bg-[#111f03] text-[#bdfa4b] px-10 py-5 rounded-full font-bold hover:bg-black transition-colors shadow-xl hover:shadow-2xl active:scale-95 text-base">
                  Contact Our Advisors
               </Link>
            </div>
         </div>

      </div>
    </div>
  );
}
