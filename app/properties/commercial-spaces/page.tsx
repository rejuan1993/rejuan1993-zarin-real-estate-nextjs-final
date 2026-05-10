'use client';

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Search, MapPin, Heart, ArrowRight, ArrowLeft, Briefcase, Building2 } from "lucide-react";
import { matchesProjectLocation } from "@/lib/property-search";

// Using similar generic properties but we could imagine them being different
const properties = [
  {
    id: 1,
    title: "Apex Innovation Hub",
    location: "Savar, Dhaka",
    beds: 0, // Using beds icon space for offices
    offices: 15,
    sqft: "12,000 SF",
    badge: "AVAILABLE",
    badgeColor: "bg-brand-green"
  },
  {
    id: 2,
    title: "The Glass Tower",
    location: "Savar, Dhaka",
    offices: 40,
    sqft: "35,450 SF",
    badge: "PREMIUM",
    badgeColor: "bg-[#275c40]"
  },
  {
    id: 3,
    title: "Creative Studio Spaces",
    location: "Savar, Dhaka",
    offices: 8,
    sqft: "6,800 SF",
    badge: "AVAILABLE",
    badgeColor: "bg-brand-green"
  },
  {
    id: 4,
    title: "Corporate Headquarters",
    location: "Savar, Dhaka",
    offices: 25,
    sqft: "22,100 SF",
    badge: "CLASS A",
    badgeColor: "bg-[#275c40]"
  }
];

export default function CommercialSpaces() {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filters, setFilters] = useState({
    location: '',
    minSqft: '',
    maxSqft: '',
    amenities: [] as string[]
  });

  const [displayProperties, setDisplayProperties] = useState(properties);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const location = params.get('location') ?? '';

    if (!location) return;

    setFilters((prev) => ({ ...prev, location }));
    setDisplayProperties(
      properties.filter((prop) => matchesProjectLocation(prop.location, location, prop.title))
    );
  }, []);

  const toggleAmenity = (amenity: string) => {
    setFilters(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity) 
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }));
  };

  const handleUpdateResults = () => {
    const filtered = properties.filter(prop => {
      const matchesLocation = matchesProjectLocation(prop.location, filters.location, prop.title);
      const propSqft = parseInt(prop.sqft.replace(/[^0-9]/g, ''));
      const matchesMinSqft = !filters.minSqft || propSqft >= parseInt(filters.minSqft);
      const matchesMaxSqft = !filters.maxSqft || propSqft <= parseInt(filters.maxSqft);
      return matchesLocation && matchesMinSqft && matchesMaxSqft;
    });
    setDisplayProperties(filtered);
    setIsFilterOpen(false);
  };

  return (
    <div className="pt-[80px] lg:pt-[100px] pb-24 min-h-screen bg-slate-50 selection:bg-brand-green selection:text-white flex flex-col items-center">
      
      {/* Header */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 mb-6 lg:mb-10">
        <div className="text-[10px] font-bold tracking-widest text-slate-400 uppercase mb-4 flex items-center gap-2">
           <Link href="/" className="hover:text-brand-green transition-colors">HOME</Link>
           <span>›</span>
           <span className="text-brand-green text-opacity-80">COMMERCIAL SPACES</span>
        </div>
        <p className="text-brand-green text-[10px] font-bold tracking-widest uppercase mb-2">BUSINESS ESTATES CURATED</p>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-slate-200 pb-8">
           <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-brand-dark tracking-tight">Commercial Spaces <span className="text-brand-green">(Upcoming)</span></h1>
           <p className="text-slate-500 font-medium max-w-sm italic text-sm sm:text-base">Discover premium commercial properties designed to elevate your business presence and operational efficiency.</p>
        </div>
      </div>

      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-8 items-start">
        
        {/* Mobile Filter Toggle */}
        <button 
          onClick={() => setIsFilterOpen(!isFilterOpen)}
          className="lg:hidden w-full bg-white border border-slate-200 p-4 rounded-xl flex items-center justify-between shadow-sm"
        >
          <span className="font-extrabold text-brand-dark flex items-center gap-2">
            <span className="w-1.5 h-6 bg-brand-green rounded-full block"></span> Filter Search
          </span>
          <ChevronDownIcon className={`w-5 h-5 text-slate-400 transition-transform ${isFilterOpen ? 'rotate-180' : ''}`} />
        </button>

        {/* Sidebar Filters */}
        <aside className={`${isFilterOpen ? 'flex' : 'hidden'} lg:flex flex-col w-full lg:w-72 bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex-shrink-0 lg:sticky lg:top-[100px] z-20`}>
           <h3 className="hidden lg:flex font-extrabold text-brand-dark text-lg mb-6 items-center gap-2">
             <span className="w-1.5 h-6 bg-brand-green rounded-full block"></span> Filter Search
           </h3>
           
           <div className="mb-6">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 block">LOCATION</label>
              <div className="relative">
                 <input 
                  type="text" 
                  placeholder="City or District" 
                  value={filters.location}
                  onChange={(e) => setFilters({...filters, location: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green/50 placeholder:text-slate-400" 
                />
                 <Search className="w-4 h-4 text-slate-400 absolute right-4 top-1/2 -translate-y-1/2" />
              </div>
           </div>

           <div className="mb-6">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 block">SQFT RANGE</label>
              <div className="flex gap-3">
                 <input 
                  type="text" 
                  placeholder="Min" 
                  value={filters.minSqft}
                  onChange={(e) => setFilters({...filters, minSqft: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green/50 placeholder:text-slate-400 text-center" 
                />
                 <input 
                  type="text" 
                  placeholder="Max" 
                  value={filters.maxSqft}
                  onChange={(e) => setFilters({...filters, maxSqft: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green/50 placeholder:text-slate-400 text-center" 
                />
              </div>
           </div>

           <div className="mb-8">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 block">AMENITIES</label>
              <div className="space-y-3">
                 {['Conference Rooms', 'Fiber Optic Internet', 'LEED Certified'].map((amenity) => (
                   <label key={amenity} className="flex items-center gap-3 cursor-pointer group">
                     <div 
                      onClick={() => toggleAmenity(amenity)}
                      className={`w-5 h-5 rounded border transition-all flex items-center justify-center ${filters.amenities.includes(amenity) ? 'bg-brand-green border-brand-green shadow-sm' : 'border-slate-200 group-hover:border-brand-green'}`}
                     >
                       {filters.amenities.includes(amenity) && (
                         <svg width="12" height="9" viewBox="0 0 12 9" fill="none" xmlns="http://www.w3.org/2000/svg">
                           <path d="M10.6666 1.5L4.24992 7.91667L1.33325 5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                         </svg>
                       )}
                     </div>
                     <span className={`text-sm font-medium transition-colors ${filters.amenities.includes(amenity) ? 'text-brand-dark' : 'text-slate-600 group-hover:text-brand-dark'}`}>
                       {amenity}
                     </span>
                   </label>
                 ))}
              </div>
           </div>

           <button onClick={(e) => { e.preventDefault(); handleUpdateResults(); }} className="w-full bg-[#57bc16] hover:bg-[#489c13] text-white py-3.5 rounded-xl font-bold transition-all shadow-lg active:scale-95 text-sm uppercase tracking-wider">
             Update Results
           </button>
        </aside>

        {/* Main Content */}
        <div className="flex-1 flex flex-col w-full max-w-full overflow-hidden">
           
           <div className="flex justify-between items-center mb-6 px-1">
              <p className="text-sm font-medium text-slate-500">
                <span className="font-bold text-brand-green">{displayProperties.length}</span> commercial properties
              </p>
              <button className="text-[10px] font-bold text-slate-500 hover:text-brand-dark transition-colors uppercase tracking-widest flex items-center gap-1.5">
                 SORT BY RELEVANCE <ChevronDownIcon className="w-3 h-3" />
              </button>
           </div>

           <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-12">
              {displayProperties.map((prop, idx) => (
                <PropertyDisplayCard key={idx} {...prop} />
              ))}
           </div>
           {displayProperties.length === 0 ? (
             <div className="bg-white border border-slate-100 rounded-2xl p-8 text-center mb-12">
               <p className="text-sm font-bold text-slate-500">No matching commercial spaces found.</p>
             </div>
           ) : null}

           {/* Promotional Banners */}
           <div className="flex flex-col lg:flex-row gap-6 mb-12">
              {/* Concierge Small Banner */}
              <div className="bg-[#486311] rounded-2xl p-8 text-white w-full lg:w-1/3 flex flex-col shadow-lg relative overflow-hidden">
                 <div className="absolute -right-10 -bottom-10 opacity-10">
                    <svg width="150" height="150" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="m12 16 4-4-4-4"></path><path d="M8 12h8"></path></svg>
                 </div>
                 <span className="text-[10px] font-bold tracking-widest uppercase mb-4 text-green-200">CORPORATE ADVISORY</span>
                 <h3 className="text-2xl font-extrabold tracking-tight mb-3">Strategic Leasing</h3>
                 <p className="text-sm text-green-100 font-medium mb-8 leading-relaxed">Partner with our commercial experts to optimize your real estate portfolio.</p>
                 <Link href="/contact" className="mt-auto bg-white text-[#486311] hover:bg-green-50 px-5 py-3 rounded-xl font-bold text-xs uppercase tracking-widest flex items-center justify-between w-max gap-4 transition-all shadow-md active:scale-95">
                    CONTACT ADVISOR <ArrowRight className="w-4 h-4" />
                 </Link>
              </div>

              {/* Large Featured Banner */}
              <div className="bg-[#0f172a] rounded-2xl flex flex-col md:flex-row overflow-hidden w-full lg:w-2/3 shadow-xl hover:shadow-2xl transition-shadow group">
                 <div className="w-full md:w-1/2 relative min-h-[250px] bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-950">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-20 h-20 rounded-3xl bg-white/10 border border-white/10 text-[#bdfa4b] flex items-center justify-center">
                        <Building2 className="w-10 h-10" />
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#0f172a] via-[#0f172a]/40 to-transparent"></div>
                    <div className="absolute bottom-6 left-6 z-10">
                       <span className="bg-[#57bc16] text-white text-[10px] font-bold px-2 py-1 rounded shadow-sm uppercase tracking-widest mb-2 inline-block">TECH CAMPUS</span>
                       <h3 className="text-white text-3xl font-black tracking-tight drop-shadow-md">The Innovation<br/>Hub</h3>
                    </div>
                 </div>
                 <div className="w-full md:w-1/2 p-8 flex flex-col justify-center border-l-0 md:border-l border-slate-800">
                    <span className="text-[10px] font-bold tracking-widest uppercase mb-4 text-slate-500">FEATURED LISTING</span>
                    <p className="text-slate-300 italic font-medium leading-relaxed mb-8 border-l-2 border-brand-green pl-4">
                      &quot;A state-of-the-art corporate facility featuring sustainable design, open collaboration zones, and advanced tech infrastructure.&quot;
                    </p>
              <div className="grid grid-cols-1 gap-4 mb-8">
                 <div>
                   <span className="text-[10px] font-bold tracking-widest uppercase text-slate-500 block mb-1">LOCATION</span>
                   <span className="text-xl font-black text-brand-green">Savar, Dhaka</span>
                 </div>
                 <div>
                   <span className="text-[10px] font-bold tracking-widest uppercase text-slate-500 block mb-1">YEAR BUILT</span>
                   <span className="text-xl font-black text-white">2023</span>
                 </div>
              </div>
                    <Link href="/contact?formType=request_details&property=The%20Innovation%20Hub&subject=Request%20Details" className="bg-[#57bc16] hover:bg-[#489c13] inline-block text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg active:scale-95 text-xs uppercase tracking-widest text-center">
                       Request Details
                    </Link>
                 </div>
              </div>
           </div>

           {/* Pagination */}
           <div className="flex justify-center items-center gap-2 mt-4">
              <button disabled className="w-10 h-10 rounded-lg border border-slate-200 flex items-center justify-center text-slate-400 hover:text-brand-dark hover:border-slate-300 hover:bg-slate-50 transition-all font-medium disabled:opacity-50"><ArrowLeft className="w-4 h-4" /></button>
              <button className="w-10 h-10 rounded-lg bg-[#57bc16] text-white font-bold shadow-md shadow-brand-green/20">1</button>
              <Link href="/properties/commercial-spaces?page=2" className="w-10 h-10 rounded-lg font-bold text-slate-500 hover:text-brand-dark hover:bg-slate-100 transition-all cursor-pointer flex items-center justify-center">2</Link>
              <Link href="/properties/commercial-spaces?page=3" className="w-10 h-10 rounded-lg font-bold text-slate-500 hover:text-brand-dark hover:bg-slate-100 transition-all cursor-pointer flex items-center justify-center">3</Link>
              <Link href="/properties/commercial-spaces?page=2" className="w-10 h-10 rounded-lg border border-slate-200 flex items-center justify-center text-slate-400 hover:text-brand-dark hover:border-slate-300 hover:bg-slate-50 transition-all font-medium cursor-pointer"><ArrowRight className="w-4 h-4" /></Link>
           </div>
        </div>
      </div>
    </div>
  );
}

function PropertyDisplayCard({ id, title, location, offices, sqft, badge, badgeColor }: any) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-white rounded-2xl border border-slate-100 overflow-hidden group hover:shadow-xl transition-all duration-300 flex flex-col h-full relative z-0"
    >
      <div className="relative h-44 w-full overflow-hidden bg-gradient-to-br from-slate-50 via-white to-emerald-50 border-b border-slate-100">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 rounded-2xl bg-brand-green/10 text-brand-green flex items-center justify-center">
            <Building2 className="w-8 h-8" />
          </div>
        </div>
        <div className="absolute top-4 w-full px-4 flex justify-between items-start pointer-events-none">
           <div className="flex flex-col gap-2">
             <span className={`${badgeColor} text-white text-[10px] font-bold px-2.5 py-1.5 rounded uppercase tracking-widest shadow-md inline-block w-max backdrop-blur-sm bg-opacity-90`}>
               {badge}
             </span>
             <span className="bg-emerald-500 text-white text-[10px] font-bold px-2.5 py-1.5 rounded uppercase tracking-widest shadow-md inline-block w-max backdrop-blur-sm">
               Upcoming
             </span>
           </div>
           <div 
             onClick={(e) => { e.stopPropagation(); /* Handle save */ }}
             className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30 hover:bg-white hover:text-rose-500 transition-all drop-shadow-md pointer-events-auto"
           >
             <Heart className="w-4 h-4" />
           </div>
        </div>
        <div className="absolute bottom-4 left-4">
           <span className="bg-white backdrop-blur-md text-black text-[10px] font-bold px-2.5 py-1.5 rounded uppercase tracking-widest shadow-md flex items-center gap-1">
             <MapPin className="w-3 h-3" /> {location}
           </span>
        </div>
      </div>
      <div className="p-5 flex-1 flex flex-col">
         <div className="flex justify-between items-start mb-4 gap-4">
            <div>
               <h3 className="text-xl font-extrabold text-brand-dark leading-tight group-hover:text-brand-green transition-colors">{title}</h3>
            </div>
         </div>
         <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-4 text-xs font-semibold text-slate-600">
               <span className="flex items-center gap-1.5"><Briefcase className="w-4 h-4 text-brand-green" /> {offices} Offices</span>
               <span className="text-slate-300">|</span>
               <span className="flex items-center gap-1.5 text-brand-green"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m14 18 4-4-4-4"/><path d="M18 14H6"/><path d="m10 6-4 4 4 4"/><path d="M6 10h12"/></svg> {sqft}</span>
            </div>
            <span className="text-[10px] font-bold tracking-widest uppercase text-brand-green group-hover:text-emerald-600 transition-colors pr-1">
               Upcoming
            </span>
         </div>
      </div>
    </motion.div>
  )
}

function ChevronDownIcon(props: any) {
  return (
    <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m6 9 6 6 6-6"/>
    </svg>
  )
}
