'use client'

import Image from "next/image";
import Link from "next/link";
import HeroImageSequence from "@/components/HeroImageSequence";
import { newConstructionProjects, readyFlatProjects } from "@/data/properties";
import { type FormEvent, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { submitLead } from "@/lib/lead-client";
import { 
  Bed, 
  Bath, 
  Maximize,
  Building,
  MapPin, 
  Phone, 
  Search, 
  ChevronDown, 
  Star,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Quote,
  Calendar
} from "lucide-react";

export default function Home() {
  const router = useRouter();
  const [searchType, setSearchType] = useState<'buy' | 'rent'>('buy');
  const [locationQuery, setLocationQuery] = useState('');
  const [propertyType, setPropertyType] = useState<string>('');
  const [isPropertyTypeOpen, setIsPropertyTypeOpen] = useState(false);
  const [homeLeadForm, setHomeLeadForm] = useState({ name: '', phone: '', message: '' });
  const [homeLeadErrors, setHomeLeadErrors] = useState<Record<string, string>>({});
  const [homeLeadStatus, setHomeLeadStatus] = useState('');
  const [homeLeadError, setHomeLeadError] = useState('');
  const [isHomeLeadSubmitting, setIsHomeLeadSubmitting] = useState(false);
  const [currentReview, setCurrentReview] = useState(0);
  const reviews = [
    {
      name: "Nusrat Jahan",
      date: "October 2023",
      text: "Absolutely stunning property. The views are even better than the photos. The kitchen is fully equipped and the indoor pool is a dream. Highly recommend for a luxury getaway.",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80",
      rating: 5
    },
    {
      name: "Mahmudul Hasan",
      date: "September 2023",
      text: "A true architectural masterpiece. Every detail has been carefully considered. The location is incredibly private yet convenient to everything in Bel Air. We will definitely return.",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=80",
      rating: 5
    },
    {
      name: "Farhana Rahman",
      date: "January 2024",
      text: "Finding our dream home felt effortless. Zarin's team goes beyond the extra mile. Their attention to client needs is unparalleled in the industry.",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80",
      rating: 5
    }
  ];

  const nextReview = () => setCurrentReview((prev) => (prev + 1) % reviews.length);
  const prevReview = () => setCurrentReview((prev) => (prev - 1 + reviews.length) % reviews.length);

  const handleSearch = () => {
    const routes: Record<string, string> = {
      upcoming: "/properties/new-constructions",
      "ready-flats": "/properties/ready-flats",
      "commercial-space": "/properties/commercial-spaces"
    };
    const params = new URLSearchParams();
    params.set("intent", searchType);
    if (propertyType === "upcoming") {
      params.set("status", "upcoming");
    }
    if (locationQuery.trim()) {
      params.set("location", locationQuery.trim());
    }

    const route = routes[propertyType] ?? "/properties";
    const queryString = params.toString();
    router.push(queryString ? `${route}?${queryString}` : route);
  };

  const updateHomeLeadField = (field: keyof typeof homeLeadForm, value: string) => {
    setHomeLeadForm((current) => ({ ...current, [field]: value }));
    setHomeLeadErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
    setHomeLeadError('');
    setHomeLeadStatus('');
  };

  const handleHomeLeadSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isHomeLeadSubmitting) return;

    setIsHomeLeadSubmitting(true);
    setHomeLeadErrors({});
    setHomeLeadError('');
    setHomeLeadStatus('');

    try {
      await submitLead({
        formType: 'homepage_lead',
        name: homeLeadForm.name,
        phone: homeLeadForm.phone,
        message: homeLeadForm.message,
        fields: {
          section: 'homepage_get_in_touch',
        },
      });
      setHomeLeadForm({ name: '', phone: '', message: '' });
      router.push('/thank-you');
    } catch (error) {
      const nextErrors = (error as Error & { fieldErrors?: Record<string, string> }).fieldErrors;
      setHomeLeadErrors(nextErrors ?? {});
      setHomeLeadError(error instanceof Error ? error.message : 'Unable to submit the form. Please try again.');
    } finally {
      setIsHomeLeadSubmitting(false);
    }
  };

  // Auto-advance reviews
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % reviews.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [reviews.length]);

  return (
    <div className="home-premium-type flex flex-col min-h-screen selection:bg-brand-green selection:text-white">
      {/* Mobile Header Spacer */}
      <div className="h-[70px] md:hidden bg-white"></div>

      {/* Hero Section */}
      <section className="relative z-20 w-full aspect-video md:aspect-auto md:min-h-[100dvh] flex flex-col justify-end pb-0 md:pb-24 bg-slate-900 border-b border-transparent overflow-hidden md:overflow-visible">
        {/* Transparent blend mask - Light grey gradient on desktop */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-400/30 via-slate-300/10 to-slate-400/40 z-10 hidden md:block"></div>
        <HeroImageSequence 
          totalFrames={328} 
          fps={30} 
          fallbackImage="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=80" 
        />
        
        <div className="relative z-20 w-full max-w-7xl mx-auto px-4 text-center mt-4 md:mt-8 hidden md:block">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 3 }}
            className="flex flex-col items-center"
          >

            
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-center mt-2 mb-0 w-full sm:w-auto">
              <Link href="/contact?formType=book_now&subject=Book%20a%20Tour" className="bg-gradient-to-r from-brand-green to-emerald-500 hover:from-emerald-500 hover:to-brand-green text-white px-12 py-4 rounded-xl font-bold transition-all shadow-lg shadow-brand-green/30 hover:shadow-brand-green/50 w-full sm:w-[240px] text-center flex items-center justify-center gap-2.5 text-[15px]">
                <Calendar className="w-5 h-5" />
                Book a Tour
              </Link>
              <Link href="/properties" className="bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white hover:text-brand-dark text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg w-full sm:w-[180px] text-center flex items-center justify-center gap-2 group text-[15px]">
                Explore <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>

          {/* Search Box - More Transparent */}
          <motion.div 
             initial={{ opacity: 0, y: 30 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ duration: 1.2, delay: 3.5 }}
             className="mt-4 md:mt-6 bg-white/5 backdrop-blur-md p-2.5 rounded-2xl max-w-3xl mx-auto flex flex-col md:flex-row gap-2 shadow-[0_8px_30px_rgb(0,0,0,0.12)] border border-white/10"
          >
            <div className="flex bg-white/10 rounded-xl p-1 backdrop-blur-md">
              <button 
                onClick={() => setSearchType('buy')}
                className={`px-6 py-2.5 rounded-lg font-semibold text-sm transition-all duration-300 ${searchType === 'buy' ? 'bg-gradient-to-r from-brand-green to-emerald-500 text-white shadow-md' : 'text-white hover:bg-white/20'}`}
              >
                Buy
              </button>
              <button 
                onClick={() => setSearchType('rent')}
                className={`px-6 py-2.5 rounded-lg font-semibold text-sm transition-all duration-300 ${searchType === 'rent' ? 'bg-gradient-to-r from-brand-green to-emerald-500 text-white shadow-md' : 'text-white hover:bg-white/20'}`}
              >
                Rent
              </button>
            </div>
            
            <div className="flex-1 flex bg-white/5 hover:bg-white/10 rounded-xl overflow-hidden items-center group focus-within:ring-2 focus-within:ring-brand-green transition-all duration-300 backdrop-blur-sm border border-white/5">
              <MapPin className="ml-4 w-5 h-5 text-white/80 group-focus-within:text-white transition-colors" />
              <input 
                type="text" 
                placeholder="Location" 
                value={locationQuery}
                onChange={(event) => setLocationQuery(event.target.value)}
                className="w-full px-3 py-3.5 outline-none text-white font-semibold text-sm bg-transparent placeholder:text-white"
                style={{ color: '#ffffff' }}
              />
            </div>
            
            <div 
              className="flex-1 flex bg-white/5 hover:bg-white/10 rounded-xl overflow-visible relative z-50 group focus-within:ring-2 focus-within:ring-brand-green transition-all duration-300 backdrop-blur-sm border border-white/5 cursor-pointer"
              onClick={() => setIsPropertyTypeOpen(!isPropertyTypeOpen)}
            >
              <Building className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/80 group-focus-within:text-white transition-colors pointer-events-none" />
              <div className="w-full pl-12 pr-10 py-3.5 outline-none text-white font-semibold flex items-center justify-between text-sm h-full">
                <span className={propertyType ? "text-white" : "text-white/70"}>
                  {propertyType === "upcoming" ? "Upcoming" : propertyType === "ready-flats" ? "Ready Flats" : propertyType === "commercial-space" ? "Commercial Space (Upcoming)" : "Property Type"}
                </span>
                <ChevronDown className={`w-4 h-4 text-white/80 transition-transform ${isPropertyTypeOpen ? 'rotate-180' : ''}`} />
              </div>
              
              <AnimatePresence>
                {isPropertyTypeOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 mt-2 w-full bg-white rounded-xl shadow-2xl border border-slate-100 overflow-hidden z-[80] flex flex-col pointer-events-auto"
                  >
                    <button
                      onClick={(e) => { e.stopPropagation(); setPropertyType(""); setIsPropertyTypeOpen(false); }}
                      className="text-left px-4 py-3 text-sm font-semibold text-slate-500 hover:bg-slate-50 transition-colors w-full border-b border-slate-50"
                    >
                      Clear Selection
                    </button>
                    {[
                      { label: 'Upcoming', value: 'upcoming' },
                      { label: 'Ready Flats', value: 'ready-flats' },
                      { label: 'Commercial Space (Upcoming)', value: 'commercial-space' },
                    ].map((type) => (
                      <button
                        key={type.value}
                        onClick={(e) => {
                          e.stopPropagation();
                          setPropertyType(type.value);
                          setIsPropertyTypeOpen(false);
                        }}
                        className="text-left px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors w-full border-b border-slate-50 last:border-0"
                      >
                        {type.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={handleSearch}
              aria-label="Search properties"
              className="bg-gradient-to-r from-brand-green to-emerald-500 hover:from-brand-green-dark hover:to-emerald-600 text-white px-8 py-3.5 rounded-xl flex items-center justify-center transition-all shadow-lg shadow-brand-green/20 hover:shadow-brand-green/40"
            >
              <Search className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Mobile-Only Search Box Section */}
      <section className="md:hidden bg-white pt-4 pb-8 px-4 relative z-20">

        <div className="bg-white p-2.5 rounded-2xl w-full flex flex-col gap-2 shadow-[0_8px_30px_rgba(0,0,0,0.06)] border border-slate-100">
          <div className="flex bg-slate-50 rounded-xl p-1">
            <button 
              onClick={() => setSearchType('buy')}
              className={`flex-1 py-2.5 rounded-lg font-semibold text-sm transition-all duration-300 ${searchType === 'buy' ? 'bg-gradient-to-r from-brand-green to-emerald-500 text-white shadow-md' : 'text-slate-500 hover:bg-slate-200/50'}`}
            >
              Buy
            </button>
            <button 
              onClick={() => setSearchType('rent')}
              className={`flex-1 py-2.5 rounded-lg font-semibold text-sm transition-all duration-300 ${searchType === 'rent' ? 'bg-gradient-to-r from-brand-green to-emerald-500 text-white shadow-md' : 'text-slate-500 hover:bg-slate-200/50'}`}
            >
              Rent
            </button>
          </div>
          
          <div className="flex bg-slate-50 hover:bg-slate-100/80 rounded-xl overflow-hidden items-center group focus-within:ring-2 focus-within:ring-brand-green transition-all duration-300 border border-slate-100/50">
            <MapPin className="ml-4 w-5 h-5 text-slate-400 group-focus-within:text-brand-green transition-colors" />
            <input 
              type="text" 
              placeholder="Location" 
              value={locationQuery}
              onChange={(event) => setLocationQuery(event.target.value)}
              className="w-full px-3 py-3.5 outline-none text-slate-700 font-semibold text-sm bg-transparent placeholder:text-slate-400"
            />
          </div>
          
          <div 
            className={`flex bg-slate-50 hover:bg-slate-100/80 rounded-xl overflow-visible relative z-30 group focus-within:ring-2 focus-within:ring-brand-green transition-all duration-300 border border-slate-100/50 cursor-pointer ${isPropertyTypeOpen ? 'mb-[210px]' : 'mb-0'}`}
            onClick={() => setIsPropertyTypeOpen(!isPropertyTypeOpen)}
          >
            <Building className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-brand-green transition-colors pointer-events-none" />
            <div className="w-full pl-12 pr-10 py-3.5 outline-none font-semibold flex items-center justify-between text-sm h-full">
              <span className={propertyType ? "text-slate-700" : "text-slate-400"}>
                {propertyType === "upcoming" ? "Upcoming" : propertyType === "ready-flats" ? "Ready Flats" : propertyType === "commercial-space" ? "Commercial Space (Upcoming)" : "Property Type"}
              </span>
              <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${isPropertyTypeOpen ? 'rotate-180' : ''}`} />
            </div>
            
            <AnimatePresence>
              {isPropertyTypeOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full left-0 mt-2 w-full bg-white rounded-xl shadow-2xl border border-slate-100 overflow-hidden z-[80] flex flex-col pointer-events-auto"
                >
                  <button
                    onClick={(e) => { e.stopPropagation(); setPropertyType(""); setIsPropertyTypeOpen(false); }}
                    className="text-left px-4 py-3 text-sm font-semibold text-slate-400 hover:bg-slate-50 transition-colors w-full border-b border-slate-50"
                  >
                    Clear Selection
                  </button>
                  {[
                    { label: 'Upcoming', value: 'upcoming' },
                    { label: 'Ready Flats', value: 'ready-flats' },
                    { label: 'Commercial Space (Upcoming)', value: 'commercial-space' },
                  ].map((type) => (
                    <button
                      key={type.value}
                      onClick={(e) => {
                        e.stopPropagation();
                        setPropertyType(type.value);
                        setIsPropertyTypeOpen(false);
                      }}
                      className="text-left px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors w-full border-b border-slate-50 last:border-0"
                    >
                      {type.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={handleSearch}
            className="bg-gradient-to-r from-brand-green to-emerald-500 hover:from-brand-green-dark hover:to-emerald-600 text-white px-8 py-3.5 rounded-xl flex items-center justify-center transition-all shadow-lg shadow-brand-green/20"
          >
            <Search className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* New Construction Section - Decreased padding */}
      <section className="py-8 md:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-8 md:mb-12">
            <div className="text-center md:text-left mb-4 md:mb-0">
              <p className="text-brand-green font-bold text-sm tracking-widest uppercase mb-2 bg-clip-text text-transparent bg-gradient-to-r from-brand-green to-emerald-500">
                OUR UPCOMING MODERN FLATS
              </p>
              <h2 className="text-3xl md:text-5xl font-extrabold text-brand-dark tracking-tight">New Construction</h2>
            </div>
            <Link href="/properties/new-constructions" className="hidden md:inline-flex px-6 py-2.5 text-brand-green border-2 border-brand-green/20 hover:border-brand-green hover:bg-brand-green hover:text-white rounded-lg font-bold transition-all text-sm whitespace-nowrap shadow-sm">
              View All Properties
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {newConstructionProjects.map((project, index) => (
              <PropertyCard
                key={project.slug}
                image={project.image}
                href={`/properties/${project.categorySlug}/${project.slug}`}
                badge={project.tags[0]}
                secondaryBadge={project.tags[1] ?? ''}
                location={project.location}
                title={project.title}
                beds={project.beds}
                baths={project.baths}
                sqft={project.sqft}
                delay={index * 0.1}
              />
            ))}
          </div>
          
          {/* Mobile Bottom Button */}
          <div className="mt-8 md:hidden flex justify-center">
             <Link href="/properties/new-constructions" className="w-full text-center px-6 py-3.5 text-brand-green border-2 border-brand-green/20 hover:border-brand-green hover:bg-brand-green hover:text-white rounded-lg font-bold transition-all text-sm shadow-sm">
              View All Properties
            </Link>
          </div>
        </div>
      </section>

      {/* Ready Flats Section */}
      <section className="py-8 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-8 md:mb-12">
            <div className="text-center md:text-left mb-4 md:mb-0">
              <p className="text-brand-green font-bold text-sm tracking-widest uppercase mb-2 bg-clip-text text-transparent bg-gradient-to-r from-brand-green to-emerald-500">
                HANDPICKED SELECTIONS
              </p>
              <h2 className="text-3xl md:text-5xl font-extrabold text-brand-dark tracking-tight">Ready Flats</h2>
            </div>
            <Link href="/properties/ready-flats" className="hidden md:inline-flex px-6 py-2.5 text-brand-green border-2 border-brand-green/20 hover:border-brand-green hover:bg-brand-green hover:text-white rounded-lg font-bold transition-all text-sm whitespace-nowrap shadow-sm">
              Explore More
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {readyFlatProjects.slice(0, 3).map((project, index) => (
              <PropertyCard
                key={project.slug}
                image={project.image}
                href={`/properties/${project.categorySlug}/${project.slug}`}
                badge={project.tags[0]}
                secondaryBadge={project.tags[1] ?? ''}
                location={project.location}
                title={project.title}
                beds={project.beds}
                baths={project.baths}
                sqft={project.sqft}
                delay={index * 0.1}
              />
            ))}
          </div>
          
           {/* Mobile Bottom Button */}
          <div className="mt-8 md:hidden flex justify-center">
             <Link href="/properties/ready-flats" className="w-full text-center px-6 py-3.5 text-brand-green border-2 border-brand-green/20 hover:border-brand-green hover:bg-brand-green hover:text-white rounded-lg font-bold transition-all text-sm shadow-sm">
              Explore More
            </Link>
          </div>
        </div>
      </section>

      {/* Commercial Space Section */}
      <section className="py-8 md:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end mb-8 md:mb-12">
            <div className="text-center md:text-left mb-4 md:mb-0">
              <p className="text-brand-green font-bold text-sm tracking-widest uppercase mb-2 bg-clip-text text-transparent bg-gradient-to-r from-brand-green to-emerald-500">
                PREMIUM BUSINESS LOCATIONS
              </p>
              <h2 className="text-3xl md:text-5xl font-extrabold text-brand-dark tracking-tight">Commercial Space <span className="text-brand-green">(Upcoming)</span></h2>
            </div>
            <span className="hidden md:inline-flex px-6 py-2.5 text-brand-green border-2 border-brand-green/20 rounded-lg font-bold text-sm whitespace-nowrap shadow-sm cursor-default select-none opacity-80">
              View All Commercial Spaces
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <PropertyCard 
              image=""
              badge="Featured"
              location="Savar, Dhaka"
              title="Downtown Corporate Hub"
              beds={0} baths={4} sqft={8500}
              hideImage
              nonClickable
            />
            <PropertyCard 
              image=""
              badge="Upcoming"
              location="Savar, Dhaka"
              title="Tech District Office"
              beds={0} baths={6} sqft={12000}
              delay={0.1}
              hideImage
              nonClickable
            />
            <PropertyCard 
              image=""
              badge="Premium"
              location="Savar, Dhaka"
              title="Creative Studio Space"
              beds={0} baths={2} sqft={4500}
              delay={0.2}
              hideImage
              nonClickable
            />
          </div>
          
           {/* Mobile Bottom Button */}
          <div className="mt-8 md:hidden flex justify-center">
             <span className="w-full text-center px-6 py-3.5 text-brand-green border-2 border-brand-green/20 rounded-lg font-bold text-sm shadow-sm cursor-default select-none opacity-80">
              View All Commercial Spaces
            </span>
          </div>
        </div>
      </section>

      {/* Why Choose Us & Get in Touch */}
      <section className="py-10 md:py-20 bg-white relative overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-[4px] bg-gradient-to-b from-brand-green to-emerald-400 hidden lg:block opacity-30"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left Content */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-center lg:items-start"
            >
              <p className="text-brand-green font-bold text-sm tracking-widest uppercase mb-4 bg-clip-text text-transparent bg-gradient-to-r from-brand-green to-emerald-500 text-center lg:text-left">WHY CHOOSE US</p>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-brand-dark leading-[1.2] mb-6 tracking-tight text-center lg:text-left">
                <span className="block md:inline">Number #1 Real </span>
                <span className="block md:inline">Estate Developer </span>
                <span className="block md:inline">In Savar City</span>
              </h2>
              <p className="text-slate-500 mb-12 leading-relaxed max-w-lg text-sm md:text-base text-center lg:text-left mx-auto lg:mx-0">
                We transcend traditional real estate brokerage. As architectural curators, we match discerning clients with spaces that define their lifestyle and legacy. Our team is dedicated to excellence and architectural integrity.
              </p>
              
              <div className="grid grid-cols-2 gap-10 justify-items-center lg:justify-items-start">
                <div>
                  <h3 className="text-4xl lg:text-5xl font-black text-brand-dark mb-2">100+</h3>
                  <p className="text-xs font-bold text-brand-green tracking-widest uppercase">EXPERT AGENTS</p>
                </div>
                <div>
                  <h3 className="text-4xl lg:text-5xl font-black text-brand-dark mb-2">15+</h3>
                  <p className="text-xs font-bold text-brand-green tracking-widest uppercase">LOCATIONS</p>
                </div>
                <div>
                  <h3 className="text-4xl lg:text-5xl font-black text-brand-dark mb-2">500+</h3>
                  <p className="text-xs font-bold text-brand-green tracking-widest uppercase">PROPERTIES SOLD</p>
                </div>
                <div>
                  <h3 className="text-4xl lg:text-5xl font-black text-brand-dark mb-2">24/7</h3>
                  <p className="text-xs font-bold text-brand-green tracking-widest uppercase">CONCIERGE</p>
                </div>
              </div>
            </motion.div>

             {/* Right Contact Form */}
            <motion.div 
               initial={{ opacity: 0, x: 30 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ duration: 0.6, delay: 0.2 }}
               whileHover={{ y: -5, scale: 1.01 }}
               className="bg-gradient-to-br from-[#092306] via-[#0b2b08] to-[#0d3309] rounded-3xl p-8 md:p-12 shadow-[0_20px_50px_rgba(9,35,6,0.3)] hover:shadow-[0_30px_60px_rgba(16,185,129,0.2)] border border-[#164a10] relative group transition-all duration-500 overflow-hidden"
            >
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 pointer-events-none mix-blend-overlay"></div>
              {/* Decorative elements */}
              <div className="absolute -top-10 -right-10 w-48 h-48 bg-brand-green/30 blur-[60px] rounded-full group-hover:bg-brand-green/50 transition-colors duration-700 pointer-events-none animate-pulse"></div>
              <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-emerald-500/20 blur-[60px] rounded-full group-hover:bg-emerald-500/40 transition-colors duration-700 pointer-events-none animate-pulse delay-1000"></div>
              
              <h3 className="text-3xl font-extrabold text-white relative z-10 mb-8 tracking-tight" style={{ color: '#ffffff' }}>Get in Touch</h3>
              <form className="space-y-6 relative z-10" onSubmit={handleHomeLeadSubmit} noValidate>
                <div>
                  <label className="text-xs font-semibold text-brand-green/80 mb-2 block uppercase tracking-wider">Full Name</label>
                  <input type="text" value={homeLeadForm.name} onChange={(event) => updateHomeLeadField('name', event.target.value)} placeholder="Write your full name" className={`w-full bg-[#051403]/60 border group-hover:border-white/10 rounded-xl px-5 py-4 text-slate-100 text-sm placeholder:text-slate-500 focus:ring-2 focus:ring-brand-green focus:border-transparent outline-none transition-all shadow-inner focus:bg-[#051403]/80 ${homeLeadErrors.name ? 'border-rose-400/60' : 'border-white/5'}`} aria-invalid={homeLeadErrors.name ? 'true' : 'false'} />
                  {homeLeadErrors.name ? <p className="mt-2 text-xs font-semibold text-rose-300">{homeLeadErrors.name}</p> : null}
                </div>
                <div>
                  <label className="text-xs font-semibold text-brand-green/80 mb-2 block uppercase tracking-wider">Phone Number</label>
                  <input type="tel" value={homeLeadForm.phone} onChange={(event) => updateHomeLeadField('phone', event.target.value)} placeholder="Write your phone number" className={`w-full bg-[#051403]/60 border group-hover:border-white/10 rounded-xl px-5 py-4 text-slate-100 text-sm placeholder:text-slate-500 focus:ring-2 focus:ring-brand-green focus:border-transparent outline-none transition-all shadow-inner focus:bg-[#051403]/80 ${homeLeadErrors.phone ? 'border-rose-400/60' : 'border-white/5'}`} aria-invalid={homeLeadErrors.phone ? 'true' : 'false'} />
                  {homeLeadErrors.phone ? <p className="mt-2 text-xs font-semibold text-rose-300">{homeLeadErrors.phone}</p> : null}
                </div>
                <div>
                  <label className="text-xs font-semibold text-brand-green/80 mb-2 block uppercase tracking-wider">Your Message</label>
                  <textarea value={homeLeadForm.message} onChange={(event) => updateHomeLeadField('message', event.target.value)} placeholder="Tell us about your enquiry" rows={4} className="w-full bg-[#051403]/60 border border-white/5 group-hover:border-white/10 rounded-xl px-5 py-4 text-slate-100 text-sm placeholder:text-slate-500 focus:ring-2 focus:ring-brand-green focus:border-transparent outline-none resize-none transition-all shadow-inner focus:bg-[#051403]/80"></textarea>
                </div>
                <button type="submit" disabled={isHomeLeadSubmitting} className="w-full bg-gradient-to-r from-brand-green to-emerald-500 hover:from-emerald-500 hover:to-brand-green disabled:opacity-70 disabled:cursor-not-allowed active:scale-[0.98] text-white font-bold py-4 rounded-xl transition-all mt-4 text-sm shadow-[0_10px_20px_rgba(16,185,129,0.3)] hover:shadow-[0_15px_30px_rgba(16,185,129,0.5)] flex items-center justify-center gap-2 group/btn">
                  {isHomeLeadSubmitting ? 'Sending...' : 'Send Message'}
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
                {homeLeadStatus ? <p className="text-sm font-semibold text-brand-green">{homeLeadStatus}</p> : null}
                {homeLeadError ? <p className="text-sm font-semibold text-rose-300">{homeLeadError}</p> : null}
              </form>
            </motion.div>
            
          </div>
        </div>
      </section>

      {/* Call to Actions */}
      <section className="pt-10 md:pt-20 pb-20 relative bg-slate-50 border-t border-slate-200/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-20">
          
          {/* CTA Box 1 */}
          <motion.div 
             initial={{ opacity: 0, scale: 0.95 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 0.5 }}
             className="bg-white rounded-3xl p-8 lg:p-12 shadow-2xl flex flex-col md:flex-row items-center justify-between border border-slate-100"
          >
            <div className="mb-8 md:mb-0 max-w-xl text-center md:text-left">
              <h2 className="text-3xl lg:text-4xl font-extrabold text-brand-dark mb-4 tracking-tight">Market Your Property<br />With Zarin</h2>
              <p className="text-slate-500 text-sm md:text-base font-medium">Join the most prestigious network in Savar City.</p>
            </div>
            <Link href="/add-listing" className="bg-[#57bc16] hover:bg-[#489c13] text-white px-10 py-4 rounded-xl font-bold transition-all whitespace-nowrap shadow-xl active:scale-95 inline-block">
              Add Listing
            </Link>
          </motion.div>
        </div>

        {/* CTA Box 2 */}
        <motion.div 
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.5 }}
           className="bg-white py-16 lg:py-20 border-t border-b border-slate-200 w-full"
        >
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row divide-y md:divide-y-0 md:divide-x divide-slate-100">
            <div className="md:w-3/5 pb-10 md:pb-0 md:pr-14 md:pl-4 lg:pl-6 text-center md:text-left md:flex md:items-center">
              <h2 className="max-w-[620px] mx-auto md:mx-0 text-2xl sm:text-3xl lg:text-[42px] font-extrabold text-brand-dark tracking-tight">
                For More Information and{" "}
                <br className="md:hidden" />
                Property Queries,{" "}
                <br className="hidden md:block" />
                <span className="inline-block bg-gradient-to-r from-[#8ccf45] via-[#43c960] to-[#0fa36b] bg-clip-text text-transparent">
                  Talk to Us
                </span>{" "}
                <br />
                Anytime, Anywhere.
              </h2>
            </div>
            <div className="md:w-2/5 pt-10 md:pt-0 md:pl-14 flex flex-col items-center justify-center text-center">
              <motion.div 
                 animate={{ y: [0, -15, 0] }}
                 transition={{ repeat: Infinity, duration: 1.2, ease: "easeInOut" }}
                 className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mb-6 shadow-inner border border-green-100"
              >
                <Phone className="w-7 h-7 text-brand-green" />
              </motion.div>
              <p className="text-xs font-bold text-slate-400 tracking-widest uppercase mb-3">CALL FOR HELP NOW!</p>
              <a href="tel:01978815850" className="mb-8 block text-3xl lg:text-5xl font-black text-brand-dark tracking-tight hover:text-brand-green transition-colors">01978-815850</a>
              <Link href="/contact" className="inline-block bg-gradient-to-r from-brand-green to-emerald-500 hover:from-emerald-500 hover:to-brand-green text-white px-10 py-4 rounded-xl font-bold transition-all text-sm shadow-xl shadow-brand-green/30 active:scale-95">
                Contact Us
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Brands Bar */}
        <div className="max-w-5xl mx-auto px-4 mt-20 flex flex-wrap justify-center md:justify-between items-center gap-10 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
            <span className="font-extrabold text-2xl tracking-widest text-slate-400">BASTILLE</span>
            <span className="font-extrabold text-2xl tracking-widest text-slate-400">HOUSE</span>
            <span className="font-extrabold text-2xl tracking-widest text-slate-400 flex items-center gap-2"><Building className="w-6 h-6"/> Real Estate</span>
            <span className="font-extrabold text-2xl tracking-widest text-slate-400">ECOHOUSE</span>
            <span className="font-extrabold text-2xl tracking-widest text-slate-400">WOODHOUSE</span>
        </div>
      </section>

      {/* Guest Reviews with Slider */}
      <section id="reviews" className="py-10 md:py-20 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:justify-center items-start md:items-center gap-8 md:gap-14 mb-6 md:mb-10 border-b border-slate-100 pb-8">
            <div className="mb-6 md:mb-0 md:self-center">
              <h2 className="text-4xl md:text-5xl font-extrabold text-brand-dark mb-4 tracking-tight leading-none">Our Reviews</h2>
              <p className="text-slate-500 text-base font-medium">Read what previous guests have to say about their stay.</p>
            </div>
            <div className="text-left md:text-right md:self-center md:shrink-0">
              <h3 className="text-5xl md:text-6xl font-black text-brand-dark flex items-center gap-3 leading-none">
                 4.9 
                 <span className="flex gap-1 text-brand-green translate-y-1">
                   <Star className="w-6 h-6 md:w-8 md:h-8 fill-brand-green text-brand-green"/>
                   <Star className="w-6 h-6 md:w-8 md:h-8 fill-brand-green text-brand-green"/>
                   <Star className="w-6 h-6 md:w-8 md:h-8 fill-brand-green text-brand-green"/>
                   <Star className="w-6 h-6 md:w-8 md:h-8 fill-brand-green text-brand-green"/>
                   <Star className="w-6 h-6 md:w-8 md:h-8 fill-brand-green text-brand-green"/>
                 </span>
              </h3>
              <p className="text-xs font-bold text-slate-400 tracking-widest uppercase mt-3">OUT OF 5</p>
            </div>
          </div>

          {/* Slider Container */}
          <div className="relative w-full max-w-4xl mx-auto pt-0 pb-1 md:pt-2 md:pb-4">
            {/* Navigation Buttons */}
            <button 
               onClick={prevReview} 
               className="absolute left-[-20px] md:left-[-60px] top-1/2 -translate-y-1/2 w-12 h-12 bg-white shadow-xl rounded-full flex items-center justify-center text-slate-600 hover:text-brand-green hover:scale-110 transition-all z-10 border border-slate-100"
               aria-label="Previous Review"
            >
               <ChevronLeft className="w-6 h-6" />
            </button>
            <button 
               onClick={nextReview} 
               className="absolute right-[-20px] md:right-[-60px] top-1/2 -translate-y-1/2 w-12 h-12 bg-white shadow-xl rounded-full flex items-center justify-center text-slate-600 hover:text-brand-green hover:scale-110 transition-all z-10 border border-slate-100"
               aria-label="Next Review"
            >
               <ChevronRight className="w-6 h-6" />
            </button>

            {/* Slider Content */}
            <div className="overflow-hidden px-2 pb-0">
               <AnimatePresence mode="wait">
                 <motion.div
                   key={currentReview}
                   initial={{ opacity: 0, x: 50 }}
                   animate={{ opacity: 1, x: 0 }}
                   exit={{ opacity: 0, x: -50 }}
                   transition={{ duration: 0.4 }}
                   className="bg-white px-6 py-5 md:px-10 md:py-8 rounded-3xl border border-slate-100 shadow-2xl relative"
                 >
                   <Quote className="absolute top-10 right-10 w-16 h-16 text-brand-green/10" />
                   <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8">
                     <div className="flex items-center gap-5">
                       <Image src={reviews[currentReview].avatar} width={64} height={64} alt={reviews[currentReview].name} className="rounded-full object-cover w-16 h-16 shadow-md border-2 border-white"/>
                       <div>
                         <h4 className="font-extrabold text-xl text-brand-dark mb-1">{reviews[currentReview].name}</h4>
                         <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">{reviews[currentReview].date}</p>
                       </div>
                     </div>
                     <div className="flex gap-1 mt-4 md:mt-0">
                       {[...Array(reviews[currentReview].rating)].map((_, i) => <Star key={i} className="w-5 h-5 fill-brand-green text-brand-green drop-shadow-sm"/>)}
                     </div>
                   </div>
                   <p className="text-slate-600 italic text-lg md:text-xl leading-relaxed font-medium">
                     &quot;{reviews[currentReview].text}&quot;
                   </p>
                 </motion.div>
               </AnimatePresence>
            </div>
            
            {/* Dots */}
            <div className="flex justify-center gap-3 mt-4 md:mt-6">
               {reviews.map((_, idx) => (
                 <button 
                   key={idx} 
                   onClick={() => setCurrentReview(idx)}
                   className={`w-3 h-3 rounded-full transition-all ${idx === currentReview ? 'bg-brand-green w-8' : 'bg-slate-300 hover:bg-slate-400'}`} 
                   aria-label={`Go to slide ${idx + 1}`}
                 />
               ))}
            </div>
          </div>

          <div className="text-center mt-6 md:mt-10">
            <Link href="/#reviews" className="inline-block font-bold text-brand-green hover:text-brand-green-dark border-b-2 border-transparent hover:border-brand-green-dark pb-1 transition-all">
              View All 42 Reviews
            </Link>
          </div>
        </div>
      </section>

      {/* Latest From Our Blog - reduced padding */}
      <section className="py-8 md:py-16 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <h2 className="text-3xl md:text-5xl font-extrabold text-brand-dark tracking-tight">Latest From Our Blog</h2>
            <Link href="/blog" className="text-brand-green font-bold hover:underline text-sm flex items-center gap-1.5 uppercase tracking-wider">
              View All Posts <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <BlogCard 
              image="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=600&q=80"
              category="BUYING TIPS"
              date="JAN 15, 2026"
              title="How to Buy Your First Flat in Dhaka: Complete 2026 Guide"
              desc="Buying your first flat in Dhaka can feel overwhelming. Here's everything you need to know about navigating the market..."
              delay={0}
            />
            <BlogCard 
              image="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=600&q=80"
              category="NEW CONSTRUCTION"
              date="JAN 10, 2026"
              title="Top 5 Upcoming Residential Projects in Bashundhara City"
              desc="Bashundhara Residential Area is becoming one of the most sought-after locations in Dhaka due to its modern infrastructure..."
              delay={0.1}
            />
            <BlogCard 
              image="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=600&q=80"
              category="LEGAL & FINANCE"
              date="JAN 5, 2026"
              title="Understanding Property Registration Costs in Bangladesh"
              desc="Before buying property in Bangladesh, it's crucial to understand all the associated registration fees to ensure a smooth transition..."
              delay={0.2}
            />
          </div>
        </div>
      </section>
    </div>
  );
}

// Subcomponents

function PropertyCard({ 
  image, href = "/properties/details", badge, secondaryBadge = "Available", title, location, beds, baths, sqft, hideStats = false, hideImage = false, nonClickable = false, delay = 0 
}: { 
  image: string, href?: string, badge: string, secondaryBadge?: string, title: string, location: string, beds?: string | number, baths?: string | number, sqft?: string | number, hideStats?: boolean, hideImage?: boolean, nonClickable?: boolean, delay?: number
}) {
  const card = (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ y: nonClickable ? 0 : -8 }}
      className={`bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100 group flex flex-col h-full ${nonClickable ? "cursor-default" : "cursor-pointer"}`}
    >
      {!hideImage ? (
        <div className="relative h-52 overflow-hidden">
          <Image 
            src={image} 
            alt={title} 
            fill 
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
          />
          <PropertyCardBadges badge={badge} secondaryBadge={secondaryBadge} location={location} />
        </div>
      ) : (
        <div className="relative h-40 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-emerald-50 border-b border-slate-100">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 rounded-2xl bg-brand-green/10 text-brand-green flex items-center justify-center">
              <Building className="w-8 h-8" />
            </div>
          </div>
          <PropertyCardBadges badge={badge} secondaryBadge={secondaryBadge} location={location} />
        </div>
      )}
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-xl font-extrabold text-brand-dark mb-5 group-hover:text-brand-green transition-colors">{title}</h3>
        
        <div className="mt-auto pt-4 border-t border-slate-100">
          {!hideStats && (
            <div className="flex items-center justify-between text-slate-600 text-sm">
              <div className="flex items-center gap-1.5">
                <Bed className="w-4 h-4 text-brand-green" /> <span className="font-semibold">{beds} Bed</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Bath className="w-4 h-4 text-brand-green" /> <span className="font-semibold">{baths} Bath</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Maximize className="w-4 h-4 text-brand-green" /> <span className="font-semibold">{sqft}</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );

  if (nonClickable) {
    return <div className="block h-full">{card}</div>;
  }

  return (
    <Link href={href} className="block h-full">
      {card}
    </Link>
  );
}

function PropertyCardBadges({ badge, secondaryBadge, location }: { badge: string; secondaryBadge?: string; location: string }) {
  return (
    <>
      <div className="absolute top-4 left-4 flex flex-col gap-2">
        <div className="flex gap-2">
          <span className={`${getTagColorClass(badge)} text-white text-[10px] font-bold px-2.5 py-1.5 rounded-md uppercase tracking-widest shadow-md`}>
            {badge}
          </span>
          {secondaryBadge ? (
            <span className={`${getTagColorClass(secondaryBadge)} text-white text-[10px] font-bold px-2.5 py-1.5 rounded-md uppercase tracking-widest shadow-md inline-block w-max backdrop-blur-sm`}>
              {secondaryBadge}
            </span>
          ) : null}
        </div>
      </div>
      <div className="absolute bottom-4 left-4 z-10 w-full pr-8">
        <span className="bg-white backdrop-blur-sm text-black text-[10px] font-bold px-3 py-2 rounded-md shadow-md flex items-center gap-1.5 w-max">
          <MapPin className="w-3.5 h-3.5 text-black" /> {location}
        </span>
      </div>
    </>
  );
}

function getTagColorClass(tag: string) {
  if (tag === "Sold") return "bg-rose-500";
  if (tag === "Ready to Buy") return "bg-teal-800";
  if (tag === "Upcoming") return "bg-emerald-500";
  return "bg-emerald-500";
}


function BlogCard({ 
  image, category, date, title, desc, delay = 0
}: { 
  image: string, category: string, date: string, title: string, desc: string, delay?: number 
}) {
  return (
    <Link href="/blog" className="block h-full">
    <motion.div 
       initial={{ opacity: 0, y: 30 }}
       whileInView={{ opacity: 1, y: 0 }}
       viewport={{ once: true }}
       transition={{ duration: 0.5, delay }}
       whileHover={{ y: -8 }}
       className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-100 group cursor-pointer flex flex-col h-full"
    >
      <div className="relative h-48 overflow-hidden">
        <Image 
          src={image} 
          alt={title} 
          fill 
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out" 
        />
      </div>
      <div className="p-6 flex-1 flex flex-col">
        <div className="flex items-center gap-3 text-xs font-bold tracking-widest uppercase mb-4">
           <span className="text-brand-green">{category}</span>
           <span className="text-slate-300">&bull;</span>
           <span className="text-slate-400">{date}</span>
        </div>
        <h3 className="text-xl font-extrabold text-brand-dark mb-3 line-clamp-2 group-hover:text-brand-green transition-colors leading-tight">{title}</h3>
        <p className="text-slate-500 text-sm mb-6 flex-1 line-clamp-3 font-medium">{desc}</p>
        <div className="mt-auto pt-4 border-t border-slate-50">
          <span className="text-brand-dark font-bold text-sm flex items-center gap-2 group-hover:text-brand-green transition-colors uppercase tracking-wider">
            Read More <ArrowRight className="w-4 h-4" />
          </span>
        </div>
      </div>
    </motion.div>
    </Link>
  );
}
