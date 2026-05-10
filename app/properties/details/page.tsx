'use client';

import React, { Suspense, useId, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { submitLead } from '@/lib/lead-client';
import { 
  MapPin, Bed, Bath, Maximize, Heart, Share2, 
  Calendar, CheckCircle2, Phone, Mail, ArrowLeft,
  ChevronRight, Printer, Check, Info, Home as HomeIcon,
  Car, Square, Layout, Map as MapIcon, ChevronDown,
  ArrowUpRight, Clock, User, Globe
} from 'lucide-react';

function buildAvailableDates() {
  const formatter = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    weekday: 'short',
  });
  const dates: Array<{ label: string; value: string }> = [];
  const cursor = new Date();
  cursor.setHours(0, 0, 0, 0);

  while (dates.length < 10) {
    cursor.setDate(cursor.getDate() + 1);
    const day = cursor.getDay();

    if (day === 0) continue;

    const value = cursor.toISOString().slice(0, 10);
    const label = formatter.format(cursor);
    dates.push({ label, value });
  }

  return dates;
}

const availableAppointmentDates = buildAvailableDates();
const availableAppointmentTimes = [
  '09:00 AM',
  '10:30 AM',
  '12:00 PM',
  '02:00 PM',
  '03:30 PM',
  '05:00 PM',
];

function DetailsContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get('id') || '1';
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [activeFloorPlan, setActiveFloorPlan] = useState('MAIN LEVEL');
  const [isSaved, setIsSaved] = useState(false);
  const [appointmentDate, setAppointmentDate] = useState('');
  const [appointmentTime, setAppointmentTime] = useState('');
  const [appointmentName, setAppointmentName] = useState('');
  const [appointmentPhone, setAppointmentPhone] = useState('');
  const [appointmentErrors, setAppointmentErrors] = useState<{
    date?: string;
    time?: string;
    name?: string;
    phone?: string;
  }>({});
  const [appointmentSuccessMessage, setAppointmentSuccessMessage] = useState('');
  const [appointmentSubmitError, setAppointmentSubmitError] = useState('');
  const [isAppointmentSubmitting, setIsAppointmentSubmitting] = useState(false);
  const appointmentStatusId = useId();

  // Property details based on the image
  const property = {
    title: 'The Glass Pavilion',
    address: 'Zarin Dream Garden, A-72/8, Jaleshwar, Savar, Dhaka',
    location: 'Jaleshwar, Savar, Dhaka',
    status: 'FOR SALE',
    type: 'HOUSE',
    listedTime: 'Listed 2 days ago',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=400&q=80',
      'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=400&q=80',
    ],
    agent: {
      name: 'Alexander Sterling',
      title: 'Senior Partner, Luxury Division',
      rating: 5.0,
      reviews: 142,
      phone: '(310) 555-0198',
      email: 'alexander@zarin.com',
      avatar: '/admin-contact.jpg'
    },
    overview: [
      { icon: Info, label: 'ID', value: '2297' },
      { icon: HomeIcon, label: 'TYPE', value: 'House' },
      { icon: Bed, label: 'BEDROOMS', value: '6' },
      { icon: Bath, label: 'BATHROOMS', value: '9' },
      { icon: Car, label: 'GARAGES', value: '8' },
      { icon: Square, label: 'SIZE', value: '12,000 SqFt' },
      { icon: Layout, label: 'LAND SIZE', value: '1.2 Acres' },
      { icon: Clock, label: 'YEAR BUILT', value: '2020' },
    ],
    addressDetails: {
      address: 'Zarin Dream Garden, A-72/8, Jaleshwar, Savar, Dhaka',
      province: 'Dhaka',
      city: 'Savar',
      neighborhood: 'Jaleshwar',
      country: 'Bangladesh',
      zip: '1340'
    },
    amenities: [
      'Infinity Pool', 'Smart Home Tech', 'Wine Cellar',
      'Home Gym', 'Home Theater', 'Fire Pit Lounge',
      'EV Charging', 'Gated Security', 'Rooftop Terrace'
    ],
    description: `Set upon a rare 1.2-acre promontory in upper Bel Air, "The Glass Pavilion" represents the pinnacle of modern architectural achievement. Designed by renowned architect Wallace E. Cunningham, this masterwork of steel, glass, and concrete offers sweeping 270-degree views from Downtown Los Angeles to the Pacific Ocean.

The residence spans over 12,000 square feet of meticulously curated living space, seamlessly blurring the lines between indoor and outdoor environments. The main level features a massive open-concept great room with 14-foot ceilings, anchored by a monolithic dual-sided fireplace clad in imported Italian travertine.

A true entertainer's dream, the property includes a commercial-grade show kitchen, a 1,000-bottle temperature-controlled wine cellar, a state-of-the-art Dolby Atmos screening room, and a wellness center complete with a sauna, steam room, and indoor lap pool.`,
    floorPlanStats: {
      floorArea: '5,420 SqFt',
      ceilingHeight: '14\' Clear',
      ensuiteRooms: '3 Bedrooms',
      specialFeatures: 'Atrium Entry'
    }
  };
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(property.address)}`;
  const handleShare = async () => {
    const shareData = {
      title: property.title,
      text: property.address,
      url: window.location.href
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        return;
      }

      await navigator.clipboard?.writeText(window.location.href);
    } catch {
      await navigator.clipboard?.writeText(window.location.href);
    }
  };

  const handleAppointmentSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isAppointmentSubmitting) return;

    const nextErrors: {
      date?: string;
      time?: string;
      name?: string;
      phone?: string;
    } = {};

    if (!appointmentDate) {
      nextErrors.date = 'Please choose an appointment date.';
    }

    if (!appointmentTime) {
      nextErrors.time = 'Please choose an appointment time.';
    }

    if (!appointmentName.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }

    if (!appointmentPhone.trim()) {
      nextErrors.phone = 'Please enter your phone number.';
    }

    setAppointmentErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setAppointmentSuccessMessage('');
      setAppointmentSubmitError('');
      return;
    }

    const selectedDateLabel =
      availableAppointmentDates.find((item) => item.value === appointmentDate)?.label ?? appointmentDate;

    setIsAppointmentSubmitting(true);
    setAppointmentSubmitError('');

    try {
      await submitLead({
        formType: 'request_appointment',
        name: appointmentName,
        phone: appointmentPhone,
        propertyTitle: property.title,
        propertyId: property.overview[0]?.value,
        selectedDate: appointmentDate,
        selectedTime: appointmentTime,
        message: `Appointment requested for ${selectedDateLabel} at ${appointmentTime}.`,
        fields: {
          propertyAddress: property.address,
          propertyLocation: property.location,
          listingPageId: id,
          selectedDateLabel,
          agentName: property.agent.name,
        },
      });
      setAppointmentSuccessMessage(
        `Appointment requested for ${selectedDateLabel} at ${appointmentTime}. Our team will contact you shortly.`
      );
      setAppointmentErrors({});
      setAppointmentDate('');
      setAppointmentTime('');
      setAppointmentName('');
      setAppointmentPhone('');
      router.push('/thank-you');
    } catch (error) {
      const fieldErrors = (error as Error & { fieldErrors?: Record<string, string> }).fieldErrors;
      setAppointmentErrors({
        date: fieldErrors?.selectedDate,
        time: fieldErrors?.selectedTime,
        name: fieldErrors?.name,
        phone: fieldErrors?.phone,
      });
      setAppointmentSuccessMessage('');
      setAppointmentSubmitError(error instanceof Error ? error.message : 'Unable to request the appointment. Please try again.');
    } finally {
      setIsAppointmentSubmitting(false);
    }
  };

  const similarHomes = [
    {
      title: 'Explore Old Kingston',
      location: '94 N Front St, Kingston',
      beds: 3, baths: 2, sqft: 900,
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80',
      badge: 'FOR RENT'
    },
    {
      title: 'Garden Gingerbread Bar',
      location: '8 N Front St, Kingston',
      beds: 3, baths: 2, sqft: 900,
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=600&q=80',
      badge: 'FEATURED',
      badge2: 'FOR RENT'
    }
  ];

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 pb-24 selection:bg-[#bdfa4b]">
      {/* Top Breadcrumbs & Actions */}
      <div className="bg-white border-b border-slate-100 sticky top-0 z-[100] min-h-[64px] py-2 flex items-center">
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
           <nav className="flex items-center gap-2 text-[10px] sm:text-[11px] font-bold tracking-tight text-slate-400 uppercase overflow-x-auto whitespace-nowrap pb-1 sm:pb-0 w-full sm:w-auto no-scrollbar">
             <Link href="/" className="hover:text-slate-900 transition-colors">Home</Link>
             <ChevronRight className="w-3 h-3 shrink-0" />
             <Link href="/properties" className="hover:text-slate-900 transition-colors shrink-0">Properties</Link>
             <ChevronRight className="w-3 h-3 shrink-0" />
             <span className="hover:text-slate-900 transition-colors shrink-0">Dhaka</span>
             <ChevronRight className="w-3 h-3 shrink-0" />
             <span className="text-slate-900 truncate">{property.title}</span>
           </nav>
           <div className="flex items-center gap-4 sm:gap-6 self-end sm:self-center">
             <button type="button" onClick={handleShare} className="flex items-center gap-2 text-[9px] sm:text-[10px] font-bold text-slate-500 hover:text-slate-900 uppercase tracking-widest transition-colors">
               <Share2 className="w-4 h-4" /> <span className="hidden xs:inline">Share</span>
             </button>
             <button type="button" onClick={() => setIsSaved((current) => !current)} aria-pressed={isSaved} className="flex items-center gap-2 text-[9px] sm:text-[10px] font-bold text-slate-500 hover:text-slate-900 uppercase tracking-widest transition-colors">
               <Heart className={`w-4 h-4 ${isSaved ? 'fill-rose-500 text-rose-500' : ''}`} /> <span className="hidden xs:inline">{isSaved ? 'Saved' : 'Save'}</span>
             </button>
             <button type="button" onClick={() => window.print()} className="flex items-center gap-2 text-[9px] sm:text-[10px] font-bold text-slate-500 hover:text-slate-900 uppercase tracking-widest transition-colors">
               <Printer className="w-4 h-4" /> <span className="hidden xs:inline">Print</span>
             </button>
           </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 md:pt-12">
        {/* Title Block */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 md:gap-8 mb-8 md:mb-12">
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-3 mb-4 md:mb-6">
              <span className="bg-[#bdfa4b] text-[#3f6212] text-[9px] sm:text-[10px] font-black px-2.5 py-1.5 rounded uppercase tracking-[0.12em] shadow-sm">
                {property.status}
              </span>
              <span className="bg-slate-100 text-slate-500 text-[9px] sm:text-[10px] font-bold px-2.5 py-1.5 rounded uppercase tracking-[0.12em]">
                {property.type}
              </span>
              <span className="text-slate-400 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.12em] flex items-center gap-1.5 sm:ml-2">
                <Clock className="w-3.5 h-3.5" /> {property.listedTime}
              </span>
            </div>
            <div className="flex items-start sm:items-center gap-4 mb-4">
               <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tighter leading-[1.1]">{property.title}</h1>
               <div className="w-8 h-8 sm:w-10 sm:h-10 bg-[#57bc16] rounded-full flex items-center justify-center text-white shrink-0 mt-1 sm:mt-2">
                  <Check className="w-5 h-5 sm:w-6 sm:h-6 stroke-[3]" />
               </div>
            </div>
            <p className="flex items-start sm:items-center gap-2.5 text-slate-500 font-medium text-base sm:text-lg">
              <MapPin className="w-5 h-5 text-[#57bc16] shrink-0 mt-1 sm:mt-0" /> {property.address}
            </p>
          </div>
          
          {/* Location Block */}
          <div className="text-left lg:text-right shrink-0 bg-white/50 lg:bg-transparent p-4 lg:p-0 rounded-2xl border border-slate-100 lg:border-0 shadow-sm lg:shadow-none">
             <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.15em] sm:tracking-[0.2em] uppercase text-slate-400 block mb-1 sm:mb-2">PROPERTY LOCATION</span>
             <div className="flex flex-col items-start lg:items-end">
               <span className="font-black text-slate-900 text-2xl sm:text-3xl md:text-4xl tracking-tighter mb-1">{property.location}</span>
               <span className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-widest">Premium Sector / Coastal Zone</span>
             </div>
          </div>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12 lg:gap-8">
          {/* Main Column */}
          <div className="lg:col-span-2 space-y-10 md:space-y-12">
            
            {/* Gallery */}
            <div className="space-y-4">
              <div className="aspect-[16/10] relative rounded-[24px] sm:rounded-[32px] md:rounded-[40px] overflow-hidden shadow-xl md:shadow-2xl">
                <Image src={property.images[0]} alt="Property Main" fill sizes="(max-width: 1024px) 100vw, 66vw" className="object-cover" priority />
                <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6">
                  <button className="bg-white/95 backdrop-blur-sm text-slate-900 text-[9px] sm:text-[10px] font-black px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg sm:rounded-xl shadow-xl flex items-center gap-2 hover:bg-white transition-all uppercase tracking-widest">
                    <Maximize className="w-4 h-4" /> <span className="hidden xs:inline">View</span> All 42 Photos
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                {property.images.slice(1, 5).map((img, i) => (
                  <div key={i} className="aspect-square relative rounded-[16px] sm:rounded-[20px] md:rounded-[24px] overflow-hidden shadow-md sm:shadow-lg group cursor-pointer">
                    <Image src={img} alt={`Gallery ${i}`} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw" className="object-cover group-hover:scale-110 transition-transform duration-700" />
                    {i === 3 && (
                      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center">
                        <span className="text-white font-black text-base sm:text-lg md:text-xl">+38</span>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* About This Property */}
            <div className="bg-white rounded-[24px] sm:rounded-[32px] md:rounded-[40px] p-6 sm:p-8 md:p-12 border border-slate-100 shadow-sm">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-6 sm:mb-8 tracking-tight">About This Property</h2>
              <div className={`text-slate-500 font-medium leading-[1.7] sm:leading-[1.8] text-base sm:text-lg space-y-4 sm:space-y-6 ${!showFullDescription ? 'line-clamp-6' : ''}`}>
                {property.description.split('\n\n').map((p, i) => <p key={i}>{p}</p>)}
              </div>
              <button 
                onClick={() => setShowFullDescription(!showFullDescription)}
                className="mt-6 sm:mt-8 text-[10px] sm:text-[11px] font-black text-[#57bc16] uppercase tracking-[0.15em] sm:tracking-[0.2em] flex items-center gap-2 hover:gap-3 transition-all"
              >
                {showFullDescription ? 'Show Less' : 'Full Description'} <ChevronDown className={`w-4 h-4 transition-transform ${showFullDescription ? 'rotate-180' : ''}`} />
              </button>
            </div>

            {/* Overview */}
            <div className="bg-[#f1f5f9] rounded-[24px] sm:rounded-[32px] md:rounded-[40px] p-6 sm:p-8 md:p-12 border border-slate-100">
               <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-8 sm:mb-10 tracking-tight">Overview</h2>
               <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8 sm:gap-y-10 gap-x-6 sm:gap-x-8">
                 {property.overview.map((item, i) => (
                   <div key={i} className="flex items-start gap-3 sm:gap-4">
                     <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-lg sm:rounded-xl flex items-center justify-center text-brand-green shadow-sm shrink-0">
                       <item.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                     </div>
                     <div>
                       <span className="text-[9px] sm:text-[10px] font-black text-slate-400 block uppercase tracking-widest mb-0.5 sm:mb-1">{item.label}</span>
                       <span className="text-sm sm:text-base font-black text-slate-900 leading-tight">{item.value}</span>
                     </div>
                   </div>
                 ))}
               </div>
            </div>

            {/* Address */}
            <div className="bg-white rounded-[24px] sm:rounded-[32px] md:rounded-[40px] p-6 sm:p-8 md:p-12 border border-slate-100 shadow-sm">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 sm:mb-10 gap-6">
                 <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Address</h2>
                 <Link href={googleMapsUrl} target="_blank" rel="noreferrer" className="w-full md:w-auto bg-[#608c02] text-white px-6 py-3 rounded-lg font-black text-[10px] sm:text-[11px] uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-black transition-all">
                    <MapIcon className="w-4 h-4" /> <span className="whitespace-nowrap">Open on Google Maps</span>
                 </Link>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 sm:gap-y-6 gap-x-12">
                 {[
                   { label: 'Address', value: property.addressDetails.address },
                   { label: 'Province/State', value: property.addressDetails.province },
                   { label: 'City/Town', value: property.addressDetails.city },
                   { label: 'Neighborhood', value: property.addressDetails.neighborhood },
                   { label: 'Country', value: property.addressDetails.country },
                   { label: 'Zip Code', value: property.addressDetails.zip },
                 ].map((item, i) => (
                   <div key={i} className="flex justify-between items-center py-3 sm:py-4 border-b border-slate-50 last:border-0 md:[&:nth-child(5)]:border-0 md:[&:nth-child(6)]:border-0">
                      <span className="font-bold text-slate-900 text-xs sm:text-sm">{item.label}</span>
                      <span className="text-slate-500 font-medium text-xs sm:text-sm">{item.value}</span>
                   </div>
                 ))}
              </div>
            </div>

            {/* Amenities */}
            <div className="bg-white rounded-[24px] sm:rounded-[32px] md:rounded-[40px] p-6 sm:p-8 md:p-12 border border-slate-100 shadow-sm">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-8 sm:mb-10 tracking-tight">Amenities</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-4 sm:gap-y-6 gap-x-8">
                {property.amenities.map((amenity, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#57bc16] shrink-0" />
                    <span className="font-bold text-slate-700 text-sm">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Floor Plan */}
            <div className="bg-white rounded-[24px] sm:rounded-[32px] md:rounded-[40px] p-6 sm:p-8 md:p-12 border border-slate-100 shadow-sm">
               <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 sm:mb-10 gap-6">
                 <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Floor Plan</h2>
                 <div className="flex bg-slate-50 p-1 rounded-lg w-full md:w-auto overflow-x-auto no-scrollbar">
                   {['MAIN LEVEL', 'UPPER LEVEL', 'LOWER LEVEL'].map((lvl) => (
                     <button 
                       key={lvl}
                       onClick={() => setActiveFloorPlan(lvl)}
                       className={`px-4 py-2 rounded-md text-[9px] sm:text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap flex-1 md:flex-initial ${activeFloorPlan === lvl ? 'bg-white text-brand-green shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                     >
                       {lvl}
                     </button>
                   ))}
                 </div>
               </div>

               <div className="relative aspect-[16/8] sm:aspect-[16/6] md:aspect-[16/8] bg-slate-50 rounded-2xl md:rounded-3xl mb-8 sm:mb-12 flex items-center justify-center overflow-hidden">
                  <div className="flex flex-col items-center gap-3 sm:gap-4 text-slate-300">
                    <Layout className="w-12 sm:w-16 md:w-20 h-12 sm:h-16 md:h-20 opacity-20" />
                    <span className="text-[9px] sm:text-xs font-bold uppercase tracking-[0.15em] sm:tracking-[0.2em] opacity-40 text-center px-4">Architectural rendering available on request</span>
                  </div>
               </div>

               <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
                 {[
                   { label: 'FLOOR AREA', value: property.floorPlanStats.floorArea },
                   { label: 'CEILING HEIGHT', value: property.floorPlanStats.ceilingHeight },
                   { label: 'ENSUITE ROOMS', value: property.floorPlanStats.ensuiteRooms },
                   { label: 'SPECIAL FEATURES', value: property.floorPlanStats.specialFeatures },
                 ].map((stat, i) => (
                   <div key={i}>
                      <span className="text-[9px] sm:text-[10px] font-bold text-slate-400 block uppercase tracking-widest mb-0.5 sm:mb-1">{stat.label}</span>
                      <span className="text-base sm:text-lg font-black text-slate-900">{stat.value}</span>
                   </div>
                 ))}
               </div>
            </div>

            {/* Location Map */}
            <div className="bg-white rounded-[24px] sm:rounded-[32px] md:rounded-[40px] p-6 sm:p-8 md:p-12 border border-slate-100 shadow-sm overflow-hidden">
               <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-6 sm:mb-8 tracking-tight">Location</h2>
               <div className="aspect-[16/9] sm:aspect-[21/9] bg-[#e2e8f0] rounded-2xl sm:rounded-3xl relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="relative">
                       <MapIcon className="w-16 sm:w-24 h-16 sm:h-24 text-slate-400/30" />
                       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                          <div className="w-10 sm:w-12 h-10 sm:h-12 bg-[#bdfa4b] rounded-full border-4 border-white shadow-2xl flex items-center justify-center animate-bounce">
                             <HomeIcon className="w-4 h-4 sm:w-5 sm:h-5 text-[#3f6212]" />
                          </div>
                       </div>
                    </div>
                  </div>
                  <div className="absolute top-4 right-4 sm:top-6 sm:right-6 flex flex-col gap-2">
                     <button className="w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-lg shadow-xl flex items-center justify-center text-slate-400 hover:text-slate-900 transition-all">
                       <Maximize className="w-4 h-4 sm:w-5 sm:h-5" />
                     </button>
                    <div className="flex flex-col bg-white rounded-lg shadow-xl divide-y divide-slate-100">
                       <button className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center text-slate-400 hover:text-slate-900 transition-all font-black text-lg sm:text-xl">+</button>
                       <button className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center text-slate-400 hover:text-slate-900 transition-all font-black text-lg sm:text-xl">-</button>
                    </div>
                  </div>
                  <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6">
                    <Link href={googleMapsUrl} target="_blank" rel="noreferrer" className="bg-slate-900 text-white px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-lg sm:rounded-xl font-black text-[9px] sm:text-[11px] uppercase tracking-[0.15em] sm:tracking-[0.2em] flex items-center gap-2 hover:bg-black transition-all shadow-2xl">
                       <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> <span className="whitespace-nowrap">Directions</span>
                    </Link>
                  </div>
                  <div className="absolute bottom-2 right-4 sm:bottom-4 sm:right-6 text-[8px] sm:text-[9px] font-bold text-slate-400 uppercase tracking-widest hidden sm:block">
                    &copy; Mapbox &copy; OpenStreetMap
                  </div>
               </div>
            </div>

            {/* Similar Homes */}
            <div className="space-y-6 sm:space-y-8">
               <div className="flex items-center justify-between">
                  <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">You May Also Like</h2>
                  <div className="flex gap-2">
                    <button className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:border-slate-900 hover:text-slate-900 transition-all">
                      <ChevronRight className="w-5 h-5 rotate-180" />
                    </button>
                    <button className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center text-slate-400 hover:border-slate-900 hover:text-slate-900 transition-all">
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                 {similarHomes.map((home, i) => (
                   <Link key={i} href={`/properties/details?id=${i + 2}`} className="group block">
                     <div className="aspect-[4/3] relative rounded-[24px] sm:rounded-[32px] overflow-hidden mb-4 sm:mb-6 shadow-xl">
                        <Image src={home.image} alt={home.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-1000" />
                        <div className="absolute top-4 left-4 flex gap-2">
                           {home.badge === 'FEATURED' && <span className="bg-brand-green text-white text-[9px] font-black px-2.5 py-1.5 rounded uppercase tracking-widest shadow-md">FEATURED</span>}
                           <span className="bg-[#bdfa4b] text-[#3f6212] text-[9px] font-black px-2.5 py-1.5 rounded uppercase tracking-widest shadow-md">FOR RENT</span>
                        </div>
                     </div>
                     <h3 className="text-xl font-black text-slate-900 mb-2 leading-tight group-hover:text-brand-green transition-colors">{home.title}</h3>
                     <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">{home.location}</p>
                     <div className="flex items-center gap-4 sm:gap-6 pt-4 border-t border-slate-100">
                        <div className="flex items-center gap-2 text-slate-500">
                           <Bed className="w-4 h-4 text-brand-green" /> <span className="text-xs font-bold">{home.beds} Br</span>
                        </div>
                        <div className="flex items-center gap-2 text-slate-500">
                           <Bath className="w-4 h-4 text-brand-green" /> <span className="text-xs font-bold">{home.baths} Ba</span>
                        </div>
                        <div className="flex items-center gap-2 text-slate-500">
                           <Maximize className="w-4 h-4 text-brand-green" /> <span className="text-xs font-bold">{home.sqft} SqFt</span>
                        </div>
                     </div>
                   </Link>
                 ))}
               </div>
            </div>

          </div>

          {/* Sidebar */}
          <aside className="space-y-8">
            <div className="lg:sticky lg:top-24 space-y-8">
              
              {/* Agent Card */}
              <div className="bg-white rounded-[24px] sm:rounded-[32px] md:rounded-[40px] p-6 sm:p-8 border border-slate-100 shadow-2xl overflow-hidden relative group">
                 <div className="absolute -top-10 -right-10 w-40 h-40 bg-[#bdfa4b]/10 blur-[50px] rounded-full group-hover:bg-[#bdfa4b]/20 transition-all"></div>
                 <div className="relative flex items-center gap-4 sm:gap-6 mb-8 sm:mb-10">
                    <div className="relative w-16 sm:w-20 h-16 sm:h-20 rounded-[16px] sm:rounded-[24px] overflow-hidden border-2 border-[#bdfa4b] shadow-inner shrink-0">
                      <Image src={property.agent.avatar} alt={property.agent.name} fill sizes="80px" className="object-cover" />
                    </div>
                    <div>
                      <h4 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight leading-tight mb-1">{property.agent.name}</h4>
                      <p className="text-[9px] sm:text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">{property.agent.title}</p>
                      <div className="flex items-center gap-1">
                         <div className="flex gap-0.5 text-[#57bc16]">
                           {[...Array(5)].map((_, i) => <Check key={i} className="w-3 h-3 fill-current rotate-12" />)}
                         </div>
                         <span className="text-[8px] sm:text-[9px] font-black text-slate-500 uppercase tracking-widest ml-1">{property.agent.rating} ({property.agent.reviews})</span>
                      </div>
                    </div>
                 </div>

                 <div className="space-y-3 sm:space-y-4 mb-8 sm:mb-10">
                    <a href={`tel:${property.agent.phone.replace(/[^+\d]/g, '')}`} className="w-full bg-[#f8fafc] border border-slate-100 hover:border-[#bdfa4b] hover:bg-white p-3 sm:p-4 rounded-xl sm:rounded-2xl flex items-center gap-4 group/btn transition-all">
                       <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-lg sm:rounded-xl shadow-sm flex items-center justify-center text-[#57bc16] group-hover/btn:bg-[#bdfa4b] transition-all shrink-0">
                         <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                       </div>
                       <div className="text-left overflow-hidden">
                          <span className="text-[8px] sm:text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] block mb-0.5">PHONE NUMBER</span>
                          <span className="text-sm sm:text-base font-black text-slate-900 truncate block">{property.agent.phone}</span>
                       </div>
                    </a>
                    <a href={`mailto:${property.agent.email}`} className="w-full bg-[#f8fafc] border border-slate-100 hover:border-[#bdfa4b] hover:bg-white p-3 sm:p-4 rounded-xl sm:rounded-2xl flex items-center gap-4 group/btn transition-all">
                       <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-lg sm:rounded-xl shadow-sm flex items-center justify-center text-[#57bc16] group-hover/btn:bg-[#bdfa4b] transition-all shrink-0">
                         <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
                       </div>
                       <div className="text-left overflow-hidden">
                          <span className="text-[8px] sm:text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] block mb-0.5">EMAIL ADDRESS</span>
                          <span className="text-sm sm:text-base font-black text-slate-900 truncate block">{property.agent.email}</span>
                       </div>
                    </a>
                 </div>

                 {/* Tour Form */}
                 <div className="bg-[#f8fafc] rounded-2xl sm:rounded-3xl p-5 sm:p-6 border border-slate-100 relative z-20">
                    <h5 className="text-[10px] sm:text-[11px] font-black text-slate-900 uppercase tracking-[0.15em] sm:tracking-[0.2em] mb-6 flex items-center gap-2">
                       <Calendar className="w-4 h-4 text-[#57bc16]" /> Schedule Private Tour
                    </h5>
                    <form onSubmit={handleAppointmentSubmit} className="space-y-4" noValidate>
                       <div className="grid grid-cols-2 gap-3 sm:gap-4">
                          <div className="space-y-1.5">
                             <label htmlFor="appointment-date" className="text-[8px] sm:text-[9px] font-black text-slate-400 uppercase tracking-widest pl-1">DATE</label>
                             <div className="relative">
                               <select
                                 id="appointment-date"
                                 value={appointmentDate}
                                 onChange={(event) => {
                                   setAppointmentDate(event.target.value);
                                   setAppointmentErrors((current) => ({ ...current, date: undefined }));
                                   setAppointmentSuccessMessage('');
                                   setAppointmentSubmitError('');
                                 }}
                                 className={`w-full appearance-none bg-white border p-2.5 pr-9 sm:p-3 sm:pr-10 rounded-lg sm:rounded-xl text-xs sm:text-sm font-bold text-slate-900 outline-none focus:ring-2 ring-[#bdfa4b] ${
                                   appointmentErrors.date ? 'border-rose-300' : 'border-slate-100'
                                 }`}
                                 aria-invalid={appointmentErrors.date ? 'true' : 'false'}
                                 aria-describedby={appointmentErrors.date ? `${appointmentStatusId}-date-error` : undefined}
                               >
                                 <option value="">Select a date</option>
                                 {availableAppointmentDates.map((date) => (
                                   <option key={date.value} value={date.value}>
                                     {date.label}
                                   </option>
                                 ))}
                               </select>
                               <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-300" />
                             </div>
                             {appointmentErrors.date ? (
                               <p id={`${appointmentStatusId}-date-error`} className="text-[10px] font-bold text-rose-500 pl-1">
                                 {appointmentErrors.date}
                               </p>
                             ) : null}
                          </div>
                          <div className="space-y-1.5">
                             <label htmlFor="appointment-time" className="text-[8px] sm:text-[9px] font-black text-slate-400 uppercase tracking-widest pl-1">TIME</label>
                             <div className="relative">
                               <select
                                 id="appointment-time"
                                 value={appointmentTime}
                                 onChange={(event) => {
                                   setAppointmentTime(event.target.value);
                                   setAppointmentErrors((current) => ({ ...current, time: undefined }));
                                   setAppointmentSuccessMessage('');
                                   setAppointmentSubmitError('');
                                 }}
                                 className={`w-full appearance-none bg-white border p-2.5 pr-9 sm:p-3 sm:pr-10 rounded-lg sm:rounded-xl text-xs sm:text-sm font-bold text-slate-900 outline-none focus:ring-2 ring-[#bdfa4b] ${
                                   appointmentErrors.time ? 'border-rose-300' : 'border-slate-100'
                                 }`}
                                 aria-invalid={appointmentErrors.time ? 'true' : 'false'}
                                 aria-describedby={appointmentErrors.time ? `${appointmentStatusId}-time-error` : undefined}
                               >
                                 <option value="">Select a time</option>
                                 {availableAppointmentTimes.map((time) => (
                                   <option key={time} value={time}>
                                     {time}
                                   </option>
                                 ))}
                               </select>
                               <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-300" />
                             </div>
                             {appointmentErrors.time ? (
                               <p id={`${appointmentStatusId}-time-error`} className="text-[10px] font-bold text-rose-500 pl-1">
                                 {appointmentErrors.time}
                               </p>
                             ) : null}
                          </div>
                       </div>
                       <div className="space-y-1.5">
                          <label htmlFor="appointment-name" className="text-[8px] sm:text-[9px] font-black text-slate-400 uppercase tracking-widest pl-1">NAME</label>
                          <input
                            id="appointment-name"
                            type="text"
                            value={appointmentName}
                            onChange={(event) => {
                              setAppointmentName(event.target.value);
                              setAppointmentErrors((current) => ({ ...current, name: undefined }));
                              setAppointmentSuccessMessage('');
                              setAppointmentSubmitError('');
                            }}
                            placeholder="Enter your full name"
                            className={`w-full bg-white border p-2.5 sm:p-3 rounded-lg sm:rounded-xl text-xs sm:text-sm font-bold text-slate-900 outline-none focus:ring-2 ring-[#bdfa4b] ${
                              appointmentErrors.name ? 'border-rose-300' : 'border-slate-100'
                            }`}
                            aria-invalid={appointmentErrors.name ? 'true' : 'false'}
                            aria-describedby={appointmentErrors.name ? `${appointmentStatusId}-name-error` : undefined}
                          />
                          {appointmentErrors.name ? (
                            <p id={`${appointmentStatusId}-name-error`} className="text-[10px] font-bold text-rose-500 pl-1">
                              {appointmentErrors.name}
                            </p>
                          ) : null}
                       </div>
                       <div className="space-y-1.5">
                          <label htmlFor="appointment-phone" className="text-[8px] sm:text-[9px] font-black text-slate-400 uppercase tracking-widest pl-1">PHONE</label>
                          <input
                            id="appointment-phone"
                            type="tel"
                            value={appointmentPhone}
                            onChange={(event) => {
                              setAppointmentPhone(event.target.value);
                              setAppointmentErrors((current) => ({ ...current, phone: undefined }));
                              setAppointmentSuccessMessage('');
                              setAppointmentSubmitError('');
                            }}
                            placeholder="Enter your phone number"
                            className={`w-full bg-white border p-2.5 sm:p-3 rounded-lg sm:rounded-xl text-xs sm:text-sm font-bold text-slate-900 outline-none focus:ring-2 ring-[#bdfa4b] ${
                              appointmentErrors.phone ? 'border-rose-300' : 'border-slate-100'
                            }`}
                            aria-invalid={appointmentErrors.phone ? 'true' : 'false'}
                            aria-describedby={appointmentErrors.phone ? `${appointmentStatusId}-phone-error` : undefined}
                          />
                          {appointmentErrors.phone ? (
                            <p id={`${appointmentStatusId}-phone-error`} className="text-[10px] font-bold text-rose-500 pl-1">
                              {appointmentErrors.phone}
                            </p>
                          ) : null}
                       </div>
                       {appointmentSuccessMessage ? (
                         <div
                           id={appointmentStatusId}
                           className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-[11px] font-bold text-emerald-700"
                         >
                           {appointmentSuccessMessage}
                         </div>
                       ) : null}
                       {appointmentSubmitError ? (
                         <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-[11px] font-bold text-rose-600">
                           {appointmentSubmitError}
                         </div>
                       ) : null}
                       <button type="submit" disabled={isAppointmentSubmitting} className="w-full bg-[#3f6212] hover:bg-black disabled:opacity-70 disabled:cursor-not-allowed text-[#bdfa4b] py-4 sm:py-5 rounded-xl sm:rounded-2xl font-black text-[11px] sm:text-[12px] uppercase tracking-[0.2em] sm:tracking-[0.25em] transition-all shadow-xl active:scale-95 mt-2 sm:mt-4">
                          {isAppointmentSubmitting ? 'Sending Request...' : 'Request Appointment'}
                       </button>
                    </form>
                 </div>
              </div>

               {/* External Link Card */}
               <div className="bg-slate-900 rounded-[24px] sm:rounded-[32px] md:rounded-[40px] p-8 sm:p-10 text-center relative overflow-hidden group">
                  <div className="absolute inset-0 bg-[#bdfa4b]/5 pointer-events-none group-hover:bg-[#bdfa4b]/10 transition-all"></div>
                  <Square className="w-16 h-16 text-[#bdfa4b] opacity-10 absolute -bottom-4 -right-4" />
                  <h4 className="text-white font-black text-lg sm:text-xl mb-4 relative z-10">Architectural Digest Feature</h4>
                  <p className="text-slate-400 text-xs sm:text-sm font-medium mb-6 sm:mb-8 relative z-10 px-4">Read the full spread on the engineering and design of the Glass Pavilion.</p>
                  <Link href="/blog" className="bg-white/10 hover:bg-white/20 text-[#bdfa4b] px-6 sm:px-8 py-3 rounded-lg sm:rounded-xl text-[9px] sm:text-[10px] font-black uppercase tracking-widest sm:tracking-[0.2em] flex items-center justify-center gap-3 mx-auto transition-all w-full sm:w-auto">
                     View Article <ArrowUpRight className="w-4 h-4" />
                  </Link>
               </div>

            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default function PropertyDetailsPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex flex-col items-center justify-center bg-white">
        <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden mb-4 relative">
           <div className="absolute inset-0 bg-[#bdfa4b] animate-[shimmer_2s_infinite]"></div>
        </div>
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Curating Excellence</p>
      </div>
    }>
      <DetailsContent />
    </Suspense>
  );
}
