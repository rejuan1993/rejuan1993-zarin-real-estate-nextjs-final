'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  Download, 
  Copyright, 
  Award, 
  ArrowRight 
} from 'lucide-react';

export default function TermsOfUsePage() {
  const contents = [
    { id: 'introduction', label: 'Introduction' },
    { id: 'conduct', label: 'User Conduct' },
    { id: 'intellectual-property', label: 'Intellectual Property' },
    { id: 'liability', label: 'Liability' },
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] pt-32 pb-24">
      {/* Header Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4 block">LEGAL FRAMEWORK</span>
          <h1 className="text-6xl md:text-7xl font-black text-slate-900 mb-8 tracking-tight">
            Terms of Use
          </h1>
          <p className="text-slate-500 font-medium text-xl max-w-3xl leading-relaxed">
            Welcome to Zarin Architectural Real Estate. These terms govern your use of our platform 
            and services. By accessing our site, you agree to these legal conditions.
          </p>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-16">
        {/* Sidebar Navigation */}
        <aside className="w-full lg:w-64 shrink-0">
          <div className="sticky top-32">
            <nav className="space-y-6">
              {contents.map((item) => (
                <Link 
                  key={item.id}
                  href={`#${item.id}`}
                  className="group flex items-center gap-4 text-sm font-bold text-slate-500 hover:text-brand-dark transition-all"
                >
                  <div className="w-1.5 h-1.5 bg-transparent group-hover:bg-[#57bc16] rounded-full transition-all"></div>
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main Content Sections */}
        <div className="flex-1 space-y-32">
          
          {/* Section 01: Introduction */}
          <section id="introduction" className="scroll-mt-32">
            <div className="flex justify-between items-center mb-10 pb-4 border-b border-slate-200">
               <h2 className="text-3xl font-black text-slate-900 tracking-tight">Introduction</h2>
               <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">SECTION 01</span>
            </div>
            
            <div className="space-y-6 text-slate-500 font-medium leading-relaxed mb-12">
               <p>
                 These Terms of Use (&quot;Terms&quot;) represent a legally binding agreement between you and Zarin Architectural Real Estate. 
                 By accessing or using our website, you acknowledge that you have read, understood, and agree to be bound by these Terms and our Privacy Policy.
               </p>
               <p>
                 Our platform is designed to provide architectural insights and luxury real estate listings. We reserve the right to modify these terms at any time. 
                 Your continued use of the platform following the posting of changes constitutes your acceptance of such changes.
               </p>
            </div>

            {/* Effective Date Box */}
            <div className="relative bg-[#bdfa4b] rounded-[32px] p-10 md:p-12 overflow-hidden border border-[#a8e63a]/50">
               <div className="absolute -top-10 -right-10 w-40 h-40 opacity-10 pointer-events-none">
                  <div className="w-full h-full transform rotate-45 flex flex-col gap-2">
                     <div className="h-4 bg-slate-900 w-full rounded-full"></div>
                     <div className="h-4 bg-slate-900 w-full rounded-full"></div>
                     <div className="h-4 bg-slate-900 w-full rounded-full"></div>
                     <div className="h-4 bg-slate-900 w-full rounded-full"></div>
                  </div>
               </div>
               <h3 className="text-2xl font-black text-[#1a2e05] mb-4">Effective Date</h3>
               <p className="text-[#2b4c08] font-semibold leading-relaxed max-w-xl">
                 These terms were last updated on <span className="text-[#1a2e05] underline decoration-[#1a2e05]/30 underline-offset-4">June 15th, 2024</span>. 
                 Please check back regularly for updates to our operational framework.
               </p>
            </div>
          </section>

          {/* Section 02: User Conduct */}
          <section id="conduct" className="scroll-mt-32">
            <div className="flex justify-between items-center mb-10 pb-4 border-b border-slate-200">
               <h2 className="text-3xl font-black text-slate-900 tracking-tight">User Conduct</h2>
               <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">SECTION 02</span>
            </div>

            <p className="text-slate-500 font-medium leading-relaxed mb-10">
              Users are expected to interact with our platform with professional integrity. By using Zarin, you agree not to:
            </p>

            <div className="space-y-8">
               {[
                 { id: '01', title: 'Misrepresentation', detail: 'Upload or transmit content that is misleading, fraudulent, or impersonates any person or architectural entity.' },
                 { id: '02', title: 'Data Mining', detail: 'Use automated systems or software to extract data from our platform for commercial use without prior written consent.' },
                 { id: '03', title: 'System Interference', detail: 'Engage in activities that disrupt or negatively impact the performance of our servers and digital architecture.' },
               ].map((item) => (
                 <div key={item.id} className="flex gap-6 items-start group">
                    <div className="w-10 h-10 rounded-full border-2 border-slate-200 group-hover:border-[#57bc16] flex items-center justify-center shrink-0 transition-colors">
                       <span className="text-xs font-black text-slate-400 group-hover:text-slate-900 transition-colors">{item.id}</span>
                    </div>
                    <div>
                       <h4 className="font-bold text-slate-900 mb-1">{item.title}</h4>
                       <p className="text-[13px] text-slate-400 font-medium leading-relaxed">{item.detail}</p>
                    </div>
                 </div>
               ))}
            </div>
          </section>

          {/* Section 03: Intellectual Property */}
          <section id="intellectual-property" className="scroll-mt-32">
            <div className="flex justify-between items-center mb-10 pb-4 border-b border-slate-200">
               <h2 className="text-3xl font-black text-slate-900 tracking-tight">Intellectual Property</h2>
               <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">SECTION 03</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white rounded-[32px] p-10 border border-slate-100 shadow-sm">
                <div className="w-12 h-12 bg-[#57bc16]/10 rounded-xl flex items-center justify-center text-[#57bc16] mb-8">
                  <Copyright className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-4">Ownership</h3>
                <p className="text-sm text-slate-400 font-medium leading-relaxed">
                  All content on this site, including photography, architectural renders, text, graphics, and logos, is the property of Zarin or its content suppliers and protected by international copyright laws.
                </p>
              </div>
              <div className="bg-white rounded-[32px] p-10 border border-slate-100 shadow-sm">
                <div className="w-12 h-12 bg-[#57bc16]/10 rounded-xl flex items-center justify-center text-[#57bc16] mb-8">
                  <Award className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-4">Limited License</h3>
                <p className="text-sm text-slate-400 font-medium leading-relaxed">
                  You are granted a limited, non-exclusive license to access and use the platform for personal, non-commercial purposes. 
                  Any redistribution or commercial extraction is strictly prohibited.
                </p>
              </div>
            </div>
          </section>

          {/* Section 04: Liability & Indemnification */}
          <section id="liability" className="scroll-mt-32 pb-16">
            <div className="flex flex-col gap-2 mb-10 border-l-[3px] border-slate-200 pl-10">
               <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">SECTION 04</span>
               <h2 className="text-4xl font-black text-brand-dark tracking-tight">Liability & Indemnification</h2>
            </div>

            <div className="space-y-10 text-slate-500 font-medium leading-relaxed mb-16">
               <p>
                 Zarin Architectural Real Estate provides this platform on an &quot;as-is&quot; and &quot;as-available&quot; basis. 
                 We make no representations or warranties of any kind, express or implied, regarding the accuracy of property listings or architectural details.
               </p>
               <p>
                 In no event shall Zarin, its directors, or affiliates be liable for any indirect, incidental, or consequential damages arising out of your use of our services. 
                 You agree to indemnify and hold harmless Zarin from any claims resulting from your breach of these terms.
               </p>
            </div>

            <button type="button" onClick={() => window.print()} className="bg-[#365314] hover:bg-black text-white px-10 py-5 rounded-2xl font-black text-xs uppercase tracking-widest transition-all shadow-xl hover:shadow-2xl active:scale-95 flex items-center gap-4">
               DOWNLOAD FULL PDF <Download className="w-4 h-4" />
            </button>
          </section>

        </div>
      </div>
    </div>
  );
}
