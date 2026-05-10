'use client';

import { Search, ChevronDown, ChevronUp } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    category: "Property Acquisition",
    questions: [
      { q: "What is the typical timeframe for closing on a luxury property?", a: "The timeframe can vary significantly based on the complexity of the transaction, financing, and inspections. On average, standard closings take 30 to 45 days from the accepted offer. All-cash transactions can sometimes close in as little as 10-14 days." },
      { q: "Do you offer virtual tours for international buyers?", a: "Absolutely. We offer secure, private, high-definition 3D virtual walkthroughs and live video tours guided by our senior agents for all of our premium listings to accommodate our global clientele." },
      { q: "How do you handle off-market listings?", a: "Off-market properties are handled with strict confidentiality. Interested buyers must sign an NDA and provide proof of funds before accessing these exclusive portfolios." }
    ]
  },
  {
    category: "Investment & Consulting",
    questions: [
      { q: "What is the minimum investment for your syndication projects?", a: "Our commercial real estate syndication opportunities typically require a minimum investment of $250,000 for accredited investors. We occasionally offer specialized entry-tier funds starting at $100,000." },
      { q: "How do you analyze market trends?", a: "Our proprietary forecasting model synthesizes demographic shifts, local zoning legislation, economic indicators, and qualitative urban development data to identify high-yield micro-markets before they peak." }
    ]
  }
];

export default function FAQPage() {
  const [openQ, setOpenQ] = useState<string | null>("What is the typical timeframe for closing on a luxury property?");

  return (
    <div className="pt-[100px] bg-slate-50 min-h-screen selection:bg-brand-green selection:text-white pb-32">
      
      {/* Header */}
      <div className="max-w-3xl w-full mx-auto px-4 sm:px-6 lg:px-8 mb-16 pt-10 text-center">
        <p className="text-brand-green text-xs font-bold tracking-[0.2em] uppercase mb-4">KNOWLEDGE BASE</p>
        <h1 className="text-4xl md:text-5xl font-black text-brand-dark tracking-tight mb-8">Frequently Asked Questions</h1>
        <div className="relative max-w-lg mx-auto shadow-xl shadow-slate-200/50 rounded-2xl overflow-hidden">
           <input type="text" placeholder="Search for answers..." className="w-full bg-white border-0 px-6 py-5 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green inset-0 placeholder:text-slate-300 font-medium font-sans" />
           <button className="absolute right-3 top-1/2 -translate-y-1/2 bg-brand-green text-white p-2.5 rounded-xl hover:bg-[#489c13] transition-colors"><Search className="w-4 h-4" /></button>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
         {faqs.map((section, idx) => (
           <div key={idx}>
              <h2 className="text-sm font-bold text-slate-400 tracking-widest uppercase mb-6 pl-4 border-l-2 border-brand-green">{section.category}</h2>
              <div className="space-y-4">
                 {section.questions.map((item, qIdx) => {
                    const isOpen = openQ === item.q;
                    return (
                      <div key={qIdx} className={`bg-white border ${isOpen ? 'border-brand-green/30 shadow-md' : 'border-slate-100 shadow-sm'} rounded-2xl overflow-hidden transition-all duration-300`}>
                         <button 
                           onClick={() => setOpenQ(isOpen ? null : item.q)}
                           className="w-full px-6 py-5 flex items-center justify-between font-bold text-brand-dark text-left gap-4"
                         >
                            <span className="text-base">{item.q}</span>
                            <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isOpen ? 'bg-brand-green text-white' : 'bg-slate-50 text-slate-400'}`}>
                               {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                            </div>
                         </button>
                         <AnimatePresence>
                           {isOpen && (
                             <motion.div
                               initial={{ height: 0, opacity: 0 }}
                               animate={{ height: "auto", opacity: 1 }}
                               exit={{ height: 0, opacity: 0 }}
                               transition={{ duration: 0.2 }}
                             >
                                <div className="px-6 pb-6 pt-2 text-slate-500 font-medium leading-relaxed text-sm">
                                   {item.a}
                                </div>
                             </motion.div>
                           )}
                         </AnimatePresence>
                      </div>
                    )
                 })}
              </div>
           </div>
         ))}
      </div>
    </div>
  );
}
