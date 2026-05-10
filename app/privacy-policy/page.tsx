'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { 
  Database, 
  MessageSquare, 
  Share2, 
  ShieldCheck, 
  CheckCircle2, 
  Lock, 
  ArrowUpRight 
} from 'lucide-react';

export default function PrivacyPolicyPage() {
  const lastUpdated = "June 14, 2024";
  const version = "2.1.0";

  const contents = [
    { id: 'data-collection', label: 'Data Collection' },
    { id: 'usage-information', label: 'How We Use Information' },
    { id: 'third-party', label: 'Third-Party Sharing' },
    { id: 'your-rights', label: 'Your Rights' },
    { id: 'support', label: 'Support & Inquiries' },
  ];

  return (
    <div className="min-h-screen bg-[#fcfdfa] pt-32 pb-24">
      {/* Header Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block bg-[#e0eefc] text-[#4285f4] text-[10px] font-bold px-3 py-1.5 rounded uppercase tracking-widest mb-6">
            TRANSPARENCY FIRST
          </span>
          <h1 className="text-6xl md:text-7xl font-black text-slate-900 mb-8 tracking-tight leading-[1.1]">
            Privacy <span className="text-[#57bc16]">Policy.</span>
          </h1>
          <p className="text-slate-500 font-medium text-xl max-w-3xl leading-relaxed mb-10">
            Your trust is our most valuable asset. This policy outlines how Zarin Architectural 
            Real Estate handles your data with the precision and care of a master architect.
          </p>
          <div className="text-slate-400 text-xs font-bold uppercase tracking-widest flex items-center gap-4">
            <span>Last Updated: {lastUpdated}</span>
            <span className="w-1.5 h-1.5 bg-slate-200 rounded-full"></span>
            <span>Version {version}</span>
          </div>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-16">
        {/* Sidebar Navigation */}
        <aside className="w-full lg:w-64 shrink-0">
          <div className="sticky top-32">
            <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-10">CONTENTS</h3>
            <nav className="space-y-8">
              {contents.map((item) => (
                <Link 
                  key={item.id}
                  href={`#${item.id}`}
                  className="group flex items-center gap-4 text-sm font-bold text-slate-500 hover:text-[#57bc16] transition-all"
                >
                  <div className="w-1 h-4 bg-transparent group-hover:bg-[#57bc16] transition-all rounded-full overflow-hidden"></div>
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-16 pt-8 border-t border-slate-100">
               <Link href="/contact" className="text-sm font-bold text-slate-400 hover:text-brand-dark transition-colors">
                 Support & Inquiries
               </Link>
            </div>
          </div>
        </aside>

        {/* Main Content Sections */}
        <div className="flex-1 space-y-32">
          
          {/* Data Collection */}
          <section id="data-collection" className="scroll-mt-32">
            <div className="flex items-center gap-4 mb-10">
              <div className="w-10 h-10 bg-[#57bc16]/10 rounded-lg flex items-center justify-center text-[#57bc16]">
                <Database className="w-5 h-5" />
              </div>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">Data Collection</h2>
            </div>
            
            <div className="bg-white rounded-[40px] p-8 md:p-14 shadow-[0_20px_60px_rgba(0,0,0,0.03)] border border-slate-100">
              <p className="text-slate-600 font-medium leading-relaxed mb-12 text-lg max-w-2xl">
                We collect information to provide a more curated and seamless experience during your architectural and real estate journey.
              </p>
              
              <div className="space-y-10">
                <div className="flex gap-6">
                  <div className="shrink-0 mt-1">
                    <div className="w-6 h-6 bg-[#57bc16] rounded-full flex items-center justify-center">
                      <CheckCircle2 className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-black text-slate-900 mb-2">Identity & Contact Information</h4>
                    <p className="text-sm text-slate-500 leading-relaxed font-medium max-w-xl">
                      Full name, verified email addresses, residential address, and professional title used for contract generation and communication.
                    </p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="shrink-0 mt-1">
                    <div className="w-6 h-6 bg-[#57bc16] rounded-full flex items-center justify-center">
                      <CheckCircle2 className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-black text-slate-900 mb-2">Architectural Preferences</h4>
                    <p className="text-sm text-slate-500 leading-relaxed font-medium max-w-xl">
                      Data regarding your aesthetic preferences, saved architectural styles, and budget parameters to personalize recommendations.
                    </p>
                  </div>
                </div>

                <div className="flex gap-6">
                  <div className="shrink-0 mt-1">
                    <div className="w-6 h-6 bg-[#57bc16] rounded-full flex items-center justify-center">
                      <CheckCircle2 className="w-4 h-4 text-white" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-black text-slate-900 mb-2">Technical Interaction Data</h4>
                    <p className="text-sm text-slate-500 leading-relaxed font-medium max-w-xl">
                      IP address, browser type, and interaction metrics used solely for optimizing the performance of our digital curation tools.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* How We Use Information */}
          <section id="usage-information" className="scroll-mt-32">
            <div className="flex items-center gap-4 mb-10">
              <div className="w-10 h-10 bg-[#57bc16]/10 rounded-lg flex items-center justify-center text-[#57bc16]">
                <MessageSquare className="w-5 h-5" />
              </div>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">How We Use Information</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[#bdfa4b] rounded-[40px] p-12 border border-[#a8e63a]/50">
                <h3 className="text-2xl font-black text-[#1a2e05] mb-4 tracking-tight leading-tight">Precision Personalization</h3>
                <p className="text-[#2b4c08] font-medium leading-relaxed">
                  We use your preference data to curate architectural listings that match your unique profile, ensuring every property shown meets your standard of excellence.
                </p>
              </div>
              <div className="bg-[#f1f5f9] rounded-[40px] p-12 border border-slate-100 flex flex-col justify-center">
                <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight leading-tight">Secure Transactions</h3>
                <p className="text-slate-500 font-medium leading-relaxed">
                  Your contact and identity data are utilized to facilitate secure legal documents and escrow processes within the Zarin ecosystem.
                </p>
              </div>
            </div>
          </section>

          {/* Third-Party Sharing */}
          <section id="third-party" className="scroll-mt-32">
            <div className="flex items-center gap-4 mb-10">
              <div className="w-10 h-10 bg-[#57bc16]/10 rounded-lg flex items-center justify-center text-[#57bc16]">
                <Share2 className="w-5 h-5" />
              </div>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">Third-Party Sharing</h2>
            </div>

            <div className="bg-white rounded-[40px] p-10 md:p-14 shadow-[0_20px_60px_rgba(0,0,0,0.03)] border border-slate-100 flex flex-col lg:flex-row gap-16">
               <div className="lg:w-1/3 border-l-4 border-[#57bc16] pl-10">
                  <p className="text-slate-600 font-medium leading-relaxed text-lg">
                    Zarin does <strong className="text-slate-900">not sell</strong> your personal information to data brokers or advertisers. Sharing only occurs with the following essential partners:
                  </p>
               </div>
               <div className="lg:flex-1 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
                  {[
                    { id: '01', title: 'Legal authorities when required for regulatory compliance in real estate transactions.', info: '' },
                    { id: '02', title: 'Verified architectural firms and developers specifically requested by you for consultations.', info: '' },
                    { id: '03', title: 'Cloud infrastructure providers who host our secure, encrypted database environments.', info: '' },
                    { id: '04', title: 'Financial institutions handling secure payment processing for membership or service fees.', info: '' },
                  ].map((item) => (
                    <div key={item.id} className="flex gap-4">
                      <span className="text-3xl font-black text-[#57bc16] opacity-30 leading-none shrink-0">{item.id}</span>
                      <div>
                        <p className="text-sm text-slate-500 font-bold leading-relaxed">{item.title}</p>
                      </div>
                    </div>
                  ))}
               </div>
            </div>
          </section>

          {/* Your Rights */}
          <section id="your-rights" className="scroll-mt-32 pb-16">
            <div className="flex items-center gap-4 mb-10">
              <div className="w-10 h-10 bg-[#57bc16]/10 rounded-lg flex items-center justify-center text-[#57bc16]">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">Your Rights</h2>
            </div>

            <div className="bg-[#f1f5f9] rounded-[40px] overflow-hidden border border-slate-100">
              <div className="p-12 md:p-16">
                <p className="text-slate-500 font-medium leading-relaxed max-w-2xl mb-16 text-lg">
                  We believe in total data sovereignty. As a Zarin client, you have complete control over your digital footprint within our platform.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
                  <div>
                    <h4 className="font-black text-slate-900 mb-4 text-base">Access & Export</h4>
                    <p className="text-xs text-slate-400 font-medium leading-relaxed uppercase tracking-widest mb-2">Requirement</p>
                    <p className="text-sm text-slate-500 font-medium leading-relaxed">
                      Request a full copy of every piece of data we hold about your architectural profile.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-black text-slate-900 mb-4 text-base">The Right to Erase</h4>
                    <p className="text-xs text-slate-400 font-medium leading-relaxed uppercase tracking-widest mb-2">Requirement</p>
                    <p className="text-sm text-slate-500 font-medium leading-relaxed">
                      Request the permanent deletion of your account and all associated personal data.
                    </p>
                  </div>
                  <div>
                    <h4 className="font-black text-slate-900 mb-4 text-base">Correction</h4>
                    <p className="text-xs text-slate-400 font-medium leading-relaxed uppercase tracking-widest mb-2">Requirement</p>
                    <p className="text-sm text-slate-500 font-medium leading-relaxed">
                      Instantly update or correct any inaccuracies in your personal or preference data.
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-8 border-t border-slate-200/50 flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-[#57bc16]/10 rounded-xl flex items-center justify-center text-[#57bc16]">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-bold text-slate-600">Exercise your data rights via our Privacy Portal</span>
                </div>
                <Link href="/contact" className="bg-white border border-slate-100 shadow-sm px-8 py-3 rounded-xl text-brand-dark text-[11px] font-black uppercase tracking-widest hover:bg-slate-50 transition-all flex items-center gap-3">
                  LAUNCH PORTAL
                </Link>
              </div>
            </div>
          </section>

          {/* Bottom Security Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
             <div className="lg:col-span-3 relative h-80 rounded-[40px] overflow-hidden group">
                <Image 
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80" 
                  alt="Secure architecture" 
                  fill 
                  sizes="(max-width: 768px) 100vw, 60vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-1000"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-12 flex flex-col justify-end">
                   <h3 className="text-2xl font-black text-white mb-2">Secure by Design</h3>
                   <p className="text-slate-300 text-sm font-medium">Our infrastructure is built with military-grade encryption.</p>
                </div>
             </div>
             <div className="lg:col-span-2 bg-[#365314] rounded-[40px] p-12 flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-[#bdfa4b] mb-6 backdrop-blur-md border border-white/10">
                   <Lock className="w-8 h-8" />
                </div>
                <h3 className="text-3xl font-black text-white mb-2 leading-tight">256-bit AES</h3>
                <p className="text-[#bdfa4b] text-[10px] font-bold uppercase tracking-[0.2em]">Data Protection Standard</p>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
}
