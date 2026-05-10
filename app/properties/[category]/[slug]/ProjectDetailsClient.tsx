"use client";

import React, { useId, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { submitLead } from "@/lib/lead-client";
import type { ProjectProperty } from "@/data/properties";
import {
  MapPin,
  Bed,
  Bath,
  Maximize,
  Heart,
  Share2,
  Calendar,
  CheckCircle2,
  Phone,
  Mail,
  ChevronRight,
  Printer,
  Check,
  Home as HomeIcon,
  Car,
  Square,
  Layout,
  Map as MapIcon,
  ChevronDown,
  Clock,
  Globe,
  X,
} from "lucide-react";

type ProjectDetailsClientProps = {
  project: ProjectProperty;
};

function buildAvailableDates() {
  const formatter = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    weekday: "short",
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
  "09:00 AM",
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "01:00 PM",
  "02:00 PM",
  "03:00 PM",
  "04:00 PM",
  "05:00 PM",
  "06:00 PM",
  "07:00 PM",
  "08:00 PM",
  "09:00 PM",
];

export default function ProjectDetailsClient({ project }: ProjectDetailsClientProps) {
  const router = useRouter();
  const brochure = project.brochure;
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [activeFloorPlan, setActiveFloorPlan] = useState(brochure?.floorPlans[0]?.title ?? "MAIN LEVEL");
  const [isSaved, setIsSaved] = useState(false);
  const [appointmentDate, setAppointmentDate] = useState("");
  const [appointmentTime, setAppointmentTime] = useState("");
  const [appointmentName, setAppointmentName] = useState("");
  const [appointmentPhone, setAppointmentPhone] = useState("");
  const [appointmentErrors, setAppointmentErrors] = useState<{
    date?: string;
    time?: string;
    name?: string;
    phone?: string;
  }>({});
  const [appointmentSuccessMessage, setAppointmentSuccessMessage] = useState("");
  const [appointmentSubmitError, setAppointmentSubmitError] = useState("");
  const [isAppointmentSubmitting, setIsAppointmentSubmitting] = useState(false);
  const appointmentStatusId = useId();

  const selectedFloorPlan =
    brochure?.floorPlans.find((plan) => plan.title === activeFloorPlan) ?? brochure?.floorPlans[0];
  const floorPlanTabs =
    brochure?.floorPlans.length ? brochure.floorPlans.map((plan) => plan.title) : ["MAIN LEVEL", "UPPER LEVEL", "LOWER LEVEL"];
  const allImages = brochure?.gallery?.length ? brochure.gallery : [project.image];
  const unitSize = brochure?.quickFacts.find((fact) => fact.label === "Unit Types")?.value ?? project.sqft;
  const totalUnits = brochure?.quickFacts.find((fact) => fact.label === "Total Units")?.value ?? "Project units";
  const structure = brochure?.quickFacts.find((fact) => fact.label === "Structure")?.value ?? project.category;
  const statusLabel = project.tags.includes("Sold") ? "SOLD" : project.tags[0]?.toUpperCase() ?? "AVAILABLE";
  const statusClass = project.tags.includes("Sold")
    ? "bg-rose-500 text-white"
    : "bg-[#bdfa4b] text-[#3f6212]";

  const property = {
    title: project.title,
    address: brochure?.address ?? project.location,
    location: project.location,
    status: statusLabel,
    type: project.category,
    listedTime: brochure ? "Brochure details added" : "Listed project",
    images: allImages,
    agent: {
      name: "Zahirul Islam Akkhar",
      title: "Managing Director",
      rating: 5.0,
      reviews: 42,
      phone: "01978-815850",
      email: "admin@zarinred.com",
      avatar: "/admin-contact.jpg",
    },
    overview: [
      { icon: HomeIcon, label: "TYPE", value: project.category },
      { icon: Bed, label: "BEDROOMS", value: `${project.beds} Bed` },
      { icon: Bath, label: "BATHROOMS", value: `${project.baths} Bath` },
      { icon: Car, label: "GARAGES", value: brochure ? "Available" : "Contact" },
      { icon: Square, label: "SIZE", value: unitSize },
      { icon: Layout, label: "UNITS", value: totalUnits },
      { icon: Clock, label: "STRUCTURE", value: structure },
    ],
    addressDetails: {
      address: brochure?.addressDetails?.address ?? brochure?.address ?? project.location,
      province: brochure?.addressDetails?.province ?? "Dhaka",
      city: brochure?.addressDetails?.city ?? "Savar",
      neighborhood: brochure?.addressDetails?.neighborhood ?? project.location,
      country: brochure?.addressDetails?.country ?? "Bangladesh",
      zip: brochure?.addressDetails?.zip ?? "1340",
    },
    amenities:
      brochure?.amenities ?? ["Premium Location", "Modern Layout", "Professional Consultation"],
    description:
      brochure?.description.join("\n\n") ??
      `${project.title} is a ${project.category.toLowerCase()} project in ${project.location}. It offers ${project.beds} bed, ${project.baths} bath configurations with ${project.sqft} spaces.`,
    floorPlanStats: {
      floorArea: unitSize,
      ceilingHeight: structure,
      ensuiteRooms: `${project.beds} Bedrooms`,
      specialFeatures: brochure ? "Garage Available" : project.tags.join(", "),
    },
  };

  const googleMapsUrl =
    brochure?.googleMapsUrl ?? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(property.address)}`;

  const similarHomes = useMemo(
    () =>
      [
        {
          title: "Zarin Dream Garden",
          location: "Jaleshwar",
          beds: "2-3",
          baths: "2-3",
          sqft: "976-1062",
          image:
            "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=600&q=80",
          badge: "SOLD",
          href: "/properties/ready-flats/zarin-dream-garden",
        },
        {
          title: "Zarin Green Palace",
          location: "Jaleshwar",
          beds: "3",
          baths: "3",
          sqft: "900-920",
          image:
            "https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?auto=format&fit=crop&w=600&q=80",
          badge: "SOLD",
          href: "/properties/ready-flats/zarin-green-palace",
        },
      ].filter((home) => !home.href.endsWith(project.slug)),
    [project.slug],
  );

  const handleShare = async () => {
    const shareData = {
      title: property.title,
      text: property.address,
      url: window.location.href,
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
      nextErrors.date = "Please choose an appointment date.";
    }

    if (!appointmentTime) {
      nextErrors.time = "Please choose an appointment time.";
    }

    if (!appointmentName.trim()) {
      nextErrors.name = "Please enter your full name.";
    }

    if (!appointmentPhone.trim()) {
      nextErrors.phone = "Please enter your phone number.";
    }

    setAppointmentErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setAppointmentSuccessMessage("");
      setAppointmentSubmitError("");
      return;
    }

    const selectedDateLabel =
      availableAppointmentDates.find((item) => item.value === appointmentDate)?.label ?? appointmentDate;

    setIsAppointmentSubmitting(true);
    setAppointmentSubmitError("");

    try {
      await submitLead({
        formType: "request_appointment",
        name: appointmentName,
        phone: appointmentPhone,
        propertyTitle: property.title,
        propertyId: project.slug,
        selectedDate: appointmentDate,
        selectedTime: appointmentTime,
        message: `Appointment requested for ${selectedDateLabel} at ${appointmentTime}.`,
        fields: {
          propertyAddress: property.address,
          propertyLocation: property.location,
          selectedDateLabel,
          agentName: property.agent.name,
        },
      });
      setAppointmentSuccessMessage(
        `Appointment requested for ${selectedDateLabel} at ${appointmentTime}. Our team will contact you shortly.`,
      );
      setAppointmentErrors({});
      setAppointmentDate("");
      setAppointmentTime("");
      setAppointmentName("");
      setAppointmentPhone("");
      router.push("/thank-you");
    } catch (error) {
      const fieldErrors = (error as Error & { fieldErrors?: Record<string, string> }).fieldErrors;
      setAppointmentErrors({
        date: fieldErrors?.selectedDate,
        time: fieldErrors?.selectedTime,
        name: fieldErrors?.name,
        phone: fieldErrors?.phone,
      });
      setAppointmentSuccessMessage("");
      setAppointmentSubmitError(
        error instanceof Error ? error.message : "Unable to request the appointment. Please try again.",
      );
    } finally {
      setIsAppointmentSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 pb-24 selection:bg-[#bdfa4b]">
      {/* Top Breadcrumbs & Actions */}
      <div className="bg-white border-b border-slate-100 sticky top-0 z-[100] min-h-[64px] py-2 flex items-center">
        <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <nav className="flex items-center gap-2 text-[10px] sm:text-[11px] font-bold tracking-tight text-slate-400 uppercase overflow-x-auto whitespace-nowrap pb-1 sm:pb-0 w-full sm:w-auto no-scrollbar">
            <Link href="/" className="hover:text-slate-900 transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3 h-3 shrink-0" />
            <Link href="/properties" className="hover:text-slate-900 transition-colors shrink-0">
              Properties
            </Link>
            <ChevronRight className="w-3 h-3 shrink-0" />
            <Link href={`/properties/${project.categorySlug}`} className="hover:text-slate-900 transition-colors shrink-0">
              {project.category}
            </Link>
            <ChevronRight className="w-3 h-3 shrink-0" />
            <span className="text-slate-900 truncate">{property.title}</span>
          </nav>
          <div className="flex items-center gap-4 sm:gap-6 self-end sm:self-center">
            <button
              type="button"
              onClick={handleShare}
              className="flex items-center gap-2 text-[9px] sm:text-[10px] font-bold text-slate-500 hover:text-slate-900 uppercase tracking-widest transition-colors"
            >
              <Share2 className="w-4 h-4" /> <span className="hidden xs:inline">Share</span>
            </button>
            <button
              type="button"
              onClick={() => setIsSaved((current) => !current)}
              aria-pressed={isSaved}
              className="flex items-center gap-2 text-[9px] sm:text-[10px] font-bold text-slate-500 hover:text-slate-900 uppercase tracking-widest transition-colors"
            >
              <Heart className={`w-4 h-4 ${isSaved ? "fill-rose-500 text-rose-500" : ""}`} />{" "}
              <span className="hidden xs:inline">{isSaved ? "Saved" : "Save"}</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="flex items-center gap-2 text-[9px] sm:text-[10px] font-bold text-slate-500 hover:text-slate-900 uppercase tracking-widest transition-colors"
            >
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
              <span
                className={`${statusClass} text-[9px] sm:text-[10px] font-black px-2.5 py-1.5 rounded uppercase tracking-[0.12em] shadow-sm`}
              >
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
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-slate-900 tracking-tighter leading-[1.1]">
                {property.title}
              </h1>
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
            <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.15em] sm:tracking-[0.2em] uppercase text-slate-400 block mb-1 sm:mb-2">
              PROPERTY LOCATION
            </span>
            <div className="flex flex-col items-start lg:items-end">
              <span className="font-black text-slate-900 text-2xl sm:text-3xl md:text-4xl tracking-tighter mb-1">
                {property.location}
              </span>
              <span className="text-[10px] sm:text-xs font-bold text-slate-400 uppercase tracking-widest">
                {project.category} / Zarin Project
              </span>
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
                <Image
                  src={property.images[0]}
                  alt={property.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  className="object-cover"
                  priority
                />
                <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6">
                  <button
                    type="button"
                    onClick={() => setShowAllPhotos(true)}
                    className="bg-white/95 backdrop-blur-sm text-slate-900 text-[9px] sm:text-[10px] font-black px-4 sm:px-6 py-2.5 sm:py-3 rounded-lg sm:rounded-xl shadow-xl flex items-center gap-2 hover:bg-white transition-all uppercase tracking-widest"
                  >
                    <Maximize className="w-4 h-4" /> <span className="hidden xs:inline">View</span> All{" "}
                    {property.images.length} Photos
                  </button>
                </div>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                {property.images.slice(2, 5).map((img, i) => (
                  <div
                    key={img}
                    onClick={() => setShowAllPhotos(true)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        setShowAllPhotos(true);
                      }
                    }}
                    className="aspect-square relative rounded-[16px] sm:rounded-[20px] md:rounded-[24px] overflow-hidden shadow-md sm:shadow-lg group cursor-pointer"
                  >
                    <Image
                      src={img}
                      alt={`${property.title} gallery ${i + 3}`}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw"
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    {i === 2 && property.images.length > 5 ? (
                      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] flex items-center justify-center">
                        <span className="text-white font-black text-base sm:text-lg md:text-xl">
                          +{Math.max(property.images.length - 4, 0)}
                        </span>
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>

            {/* About This Property */}
            <div className="bg-white rounded-[24px] sm:rounded-[32px] md:rounded-[40px] p-6 sm:p-8 md:p-12 border border-slate-100 shadow-sm">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-6 sm:mb-8 tracking-tight">
                About This Property
              </h2>
              <div
                className={`text-slate-500 font-medium leading-[1.7] sm:leading-[1.8] text-base sm:text-lg space-y-4 sm:space-y-6 transition-[max-height] duration-500 ease-out ${
                  !showFullDescription ? "max-h-44 overflow-hidden" : "max-h-[1200px]"
                }`}
              >
                {property.description.split("\n\n").map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setShowFullDescription((current) => !current)}
                className="mt-6 sm:mt-8 text-[10px] sm:text-[11px] font-black text-[#57bc16] uppercase tracking-[0.15em] sm:tracking-[0.2em] flex items-center gap-2 hover:gap-3 transition-all"
              >
                {showFullDescription ? "Show Less" : "Full Description"}{" "}
                <ChevronDown className={`w-4 h-4 transition-transform ${showFullDescription ? "rotate-180" : ""}`} />
              </button>
            </div>

            {/* Overview */}
            <div className="bg-[#f1f5f9] rounded-[24px] sm:rounded-[32px] md:rounded-[40px] p-6 sm:p-8 md:p-12 border border-slate-100">
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-8 sm:mb-10 tracking-tight">
                Overview
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-y-8 sm:gap-y-10 gap-x-6 sm:gap-x-8">
                {property.overview.map((item) => (
                  <div key={item.label} className="flex items-start gap-3 sm:gap-4">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-lg sm:rounded-xl flex items-center justify-center text-brand-green shadow-sm shrink-0">
                      <item.icon className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <div>
                      <span className="text-[9px] sm:text-[10px] font-black text-slate-400 block uppercase tracking-widest mb-0.5 sm:mb-1">
                        {item.label}
                      </span>
                      <span className="text-sm sm:text-base font-black text-slate-900 leading-tight">
                        {item.value}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Address */}
            <div className="bg-white rounded-[24px] sm:rounded-[32px] md:rounded-[40px] p-6 sm:p-8 md:p-12 border border-slate-100 shadow-sm">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 sm:mb-10 gap-6">
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Address</h2>
                <Link
                  href={googleMapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full md:w-auto bg-[#608c02] text-white px-6 py-3 rounded-lg font-black text-[10px] sm:text-[11px] uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-black transition-all"
                >
                  <MapIcon className="w-4 h-4" /> <span className="whitespace-nowrap">Open on Google Maps</span>
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-4 sm:gap-y-6 gap-x-12">
                {[
                  { label: "Address", value: property.addressDetails.address },
                  { label: "Province/State", value: property.addressDetails.province },
                  { label: "City/Town", value: property.addressDetails.city },
                  { label: "Neighborhood", value: property.addressDetails.neighborhood },
                  { label: "Country", value: property.addressDetails.country },
                  { label: "Zip Code", value: property.addressDetails.zip },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex justify-between items-center py-3 sm:py-4 border-b border-slate-50 last:border-0 md:[&:nth-child(5)]:border-0 md:[&:nth-child(6)]:border-0"
                  >
                    <span className="font-bold text-slate-900 text-xs sm:text-sm">{item.label}</span>
                    <span className="ml-auto block max-w-[68%] text-right text-slate-500 font-medium text-xs sm:text-sm">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Amenities */}
            <div className="bg-white rounded-[24px] sm:rounded-[32px] md:rounded-[40px] p-6 sm:p-8 md:p-12 border border-slate-100 shadow-sm">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-8 sm:mb-10 tracking-tight">
                Amenities
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-4 sm:gap-y-6 gap-x-8">
                {property.amenities.map((amenity) => (
                  <div key={amenity} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#57bc16] shrink-0" />
                    <span className="font-bold text-slate-700 text-sm">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Floor Plan */}
            <div id="floor-plan" className="bg-white rounded-[24px] sm:rounded-[32px] md:rounded-[40px] p-6 sm:p-8 md:p-12 border border-slate-100 shadow-sm">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 sm:mb-10 gap-6">
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">Floor Plan</h2>
                <div className="flex bg-slate-50 p-1 rounded-lg w-full md:w-auto overflow-x-auto no-scrollbar">
                  {floorPlanTabs.map(
                    (level) => (
                      <button
                        key={level}
                        onClick={() => setActiveFloorPlan(level)}
                        className={`px-4 py-2 rounded-md text-[9px] sm:text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap flex-1 md:flex-initial ${
                          activeFloorPlan === level
                            ? "bg-white text-brand-green shadow-sm"
                            : "text-slate-400 hover:text-slate-600"
                        }`}
                      >
                        {level}
                      </button>
                    ),
                  )}
                </div>
              </div>

              <div className="relative aspect-[16/10] sm:aspect-[16/8] md:aspect-[16/9] bg-slate-50 rounded-2xl md:rounded-3xl mb-8 sm:mb-12 flex items-center justify-center overflow-hidden">
                {selectedFloorPlan ? (
                  <Image
                    src={selectedFloorPlan.image}
                    alt={`${property.title} ${selectedFloorPlan.title}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className="object-contain p-1 sm:p-2"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-3 sm:gap-4 text-slate-300">
                    <Layout className="w-12 sm:w-16 md:w-20 h-12 sm:h-16 md:h-20 opacity-20" />
                    <span className="text-[9px] sm:text-xs font-bold uppercase tracking-[0.15em] sm:tracking-[0.2em] opacity-40 text-center px-4">
                      Architectural rendering available on request
                    </span>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
                {[
                  { label: "FLOOR AREA", value: selectedFloorPlan?.size ?? property.floorPlanStats.floorArea },
                  { label: "CEILING HEIGHT", value: property.floorPlanStats.ceilingHeight },
                  { label: "ENSUITE ROOMS", value: property.floorPlanStats.ensuiteRooms },
                  { label: "SPECIAL FEATURES", value: property.floorPlanStats.specialFeatures },
                ].map((stat) => (
                  <div key={stat.label}>
                    <span className="text-[9px] sm:text-[10px] font-bold text-slate-400 block uppercase tracking-widest mb-0.5 sm:mb-1">
                      {stat.label}
                    </span>
                    <span className="text-base sm:text-lg font-black text-slate-900">{stat.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {brochure && (brochure.constructionMaterials.length || brochure.interiorSpecifications.length) ? (
              <div className="bg-white rounded-[24px] sm:rounded-[32px] md:rounded-[40px] p-6 sm:p-8 md:p-12 border border-slate-100 shadow-sm">
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-8 sm:mb-10 tracking-tight">
                  Construction & Materials
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <SpecList title="Structure & Materials" items={brochure.constructionMaterials} />
                  <SpecList title="Interior Specifications" items={brochure.interiorSpecifications} />
                </div>
              </div>
            ) : null}

            {/* Location Map */}
            <div className="bg-white rounded-[24px] sm:rounded-[32px] md:rounded-[40px] p-6 sm:p-8 md:p-12 border border-slate-100 shadow-sm overflow-hidden">
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-6 sm:mb-8 tracking-tight">Location</h2>
              <div className="aspect-[16/9] sm:aspect-[21/9] bg-[#e2e8f0] rounded-2xl sm:rounded-3xl relative overflow-hidden">
                {brochure?.locationMap ? (
                  <Image
                    src={brochure.locationMap}
                    alt={`${property.title} location map`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 66vw"
                    className="object-contain p-4 bg-white"
                  />
                ) : (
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
                )}
                <div className="absolute top-4 right-4 sm:top-6 sm:right-6 flex flex-col gap-2">
                  <button className="w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-lg shadow-xl flex items-center justify-center text-slate-400 hover:text-slate-900 transition-all">
                    <Maximize className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                  <div className="flex flex-col bg-white rounded-lg shadow-xl divide-y divide-slate-100">
                    <button className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center text-slate-400 hover:text-slate-900 transition-all font-black text-lg sm:text-xl">
                      +
                    </button>
                    <button className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center text-slate-400 hover:text-slate-900 transition-all font-black text-lg sm:text-xl">
                      -
                    </button>
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6">
                  <Link
                    href={googleMapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="bg-slate-900 text-white px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-lg sm:rounded-xl font-black text-[9px] sm:text-[11px] uppercase tracking-[0.15em] sm:tracking-[0.2em] flex items-center gap-2 hover:bg-black transition-all shadow-2xl"
                  >
                    <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4" />{" "}
                    <span className="whitespace-nowrap">Directions</span>
                  </Link>
                </div>
                <div className="absolute bottom-2 right-4 sm:bottom-4 sm:right-6 text-[8px] sm:text-[9px] font-bold text-slate-400 uppercase tracking-widest hidden sm:block">
                  Zarin Project Location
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
                {similarHomes.map((home) => (
                  <Link key={home.href} href={home.href} className="group block">
                    <div className="aspect-[4/3] relative rounded-[24px] sm:rounded-[32px] overflow-hidden mb-4 sm:mb-6 shadow-xl">
                      <Image
                        src={home.image}
                        alt={home.title}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-1000"
                      />
                      <div className="absolute top-4 left-4 flex gap-2">
                        <span className="bg-rose-500 text-white text-[9px] font-black px-2.5 py-1.5 rounded uppercase tracking-widest shadow-md">
                          {home.badge}
                        </span>
                      </div>
                    </div>
                    <h3 className="text-xl font-black text-slate-900 mb-2 leading-tight group-hover:text-brand-green transition-colors">
                      {home.title}
                    </h3>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">{home.location}</p>
                    <div className="flex items-center gap-4 sm:gap-6 pt-4 border-t border-slate-100">
                      <div className="flex items-center gap-2 text-slate-500">
                        <Bed className="w-4 h-4 text-brand-green" />{" "}
                        <span className="text-xs font-bold">{home.beds} Br</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-500">
                        <Bath className="w-4 h-4 text-brand-green" />{" "}
                        <span className="text-xs font-bold">{home.baths} Ba</span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-500">
                        <Maximize className="w-4 h-4 text-brand-green" />{" "}
                        <span className="text-xs font-bold">{home.sqft} SqFt</span>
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
                    <h4 className="text-lg sm:text-xl font-black text-slate-900 tracking-tight leading-tight mb-1">
                      {property.agent.name}
                    </h4>
                    <p className="text-[9px] sm:text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                      {property.agent.title}
                    </p>
                  </div>
                </div>

                <div className="space-y-3 sm:space-y-4 mb-8 sm:mb-10">
                  <a
                    href={`tel:${property.agent.phone.replace(/[^+\d]/g, "")}`}
                    className="w-full bg-[#f8fafc] border border-slate-100 hover:border-[#bdfa4b] hover:bg-white p-3 sm:p-4 rounded-xl sm:rounded-2xl flex items-center gap-4 group/btn transition-all"
                  >
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-lg sm:rounded-xl shadow-sm flex items-center justify-center text-[#57bc16] group-hover/btn:bg-[#bdfa4b] transition-all shrink-0">
                      <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <div className="text-left overflow-hidden">
                      <span className="text-[8px] sm:text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] block mb-0.5">
                        PHONE NUMBER
                      </span>
                      <span className="text-sm sm:text-base font-black text-slate-900 truncate block">
                        {property.agent.phone}
                      </span>
                    </div>
                  </a>
                  <a
                    href={`mailto:${property.agent.email}`}
                    className="w-full bg-[#f8fafc] border border-slate-100 hover:border-[#bdfa4b] hover:bg-white p-3 sm:p-4 rounded-xl sm:rounded-2xl flex items-center gap-4 group/btn transition-all"
                  >
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white rounded-lg sm:rounded-xl shadow-sm flex items-center justify-center text-[#57bc16] group-hover/btn:bg-[#bdfa4b] transition-all shrink-0">
                      <Mail className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <div className="text-left overflow-hidden">
                      <span className="text-[8px] sm:text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] block mb-0.5">
                        EMAIL ADDRESS
                      </span>
                      <span className="text-sm sm:text-base font-black text-slate-900 truncate block">
                        {property.agent.email}
                      </span>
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
                        <label
                          htmlFor="appointment-date"
                          className="text-[8px] sm:text-[9px] font-black text-slate-400 uppercase tracking-widest pl-1"
                        >
                          DATE
                        </label>
                        <div className="relative">
                          <input
                            id="appointment-date"
                            type="date"
                            value={appointmentDate}
                            min={availableAppointmentDates[0]?.value}
                            onChange={(event) => {
                              setAppointmentDate(event.target.value);
                              setAppointmentErrors((current) => ({ ...current, date: undefined }));
                              setAppointmentSuccessMessage("");
                              setAppointmentSubmitError("");
                            }}
                            className={`w-full bg-white border p-2.5 sm:p-3 rounded-lg sm:rounded-xl text-xs sm:text-sm font-bold text-slate-900 outline-none focus:ring-2 ring-[#bdfa4b] ${
                              appointmentErrors.date ? "border-rose-300" : "border-slate-100"
                            }`}
                            aria-invalid={appointmentErrors.date ? "true" : "false"}
                            aria-describedby={appointmentErrors.date ? `${appointmentStatusId}-date-error` : undefined}
                          />
                        </div>
                        {appointmentErrors.date ? (
                          <p id={`${appointmentStatusId}-date-error`} className="text-[10px] font-bold text-rose-500 pl-1">
                            {appointmentErrors.date}
                          </p>
                        ) : null}
                      </div>
                      <div className="space-y-1.5">
                        <label
                          htmlFor="appointment-time"
                          className="text-[8px] sm:text-[9px] font-black text-slate-400 uppercase tracking-widest pl-1"
                        >
                          TIME
                        </label>
                        <div className="relative">
                          <select
                            id="appointment-time"
                            value={appointmentTime}
                            onChange={(event) => {
                              setAppointmentTime(event.target.value);
                              setAppointmentErrors((current) => ({ ...current, time: undefined }));
                              setAppointmentSuccessMessage("");
                              setAppointmentSubmitError("");
                            }}
                            className={`w-full appearance-none bg-white border p-2.5 pr-9 sm:p-3 sm:pr-10 rounded-lg sm:rounded-xl text-xs sm:text-sm font-bold text-slate-900 outline-none focus:ring-2 ring-[#bdfa4b] ${
                              appointmentErrors.time ? "border-rose-300" : "border-slate-100"
                            }`}
                            aria-invalid={appointmentErrors.time ? "true" : "false"}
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
                      <label
                        htmlFor="appointment-name"
                        className="text-[8px] sm:text-[9px] font-black text-slate-400 uppercase tracking-widest pl-1"
                      >
                        NAME
                      </label>
                      <input
                        id="appointment-name"
                        type="text"
                        value={appointmentName}
                        onChange={(event) => {
                          setAppointmentName(event.target.value);
                          setAppointmentErrors((current) => ({ ...current, name: undefined }));
                          setAppointmentSuccessMessage("");
                          setAppointmentSubmitError("");
                        }}
                        placeholder="Enter your full name"
                        className={`w-full bg-white border p-2.5 sm:p-3 rounded-lg sm:rounded-xl text-xs sm:text-sm font-bold text-slate-900 outline-none focus:ring-2 ring-[#bdfa4b] ${
                          appointmentErrors.name ? "border-rose-300" : "border-slate-100"
                        }`}
                        aria-invalid={appointmentErrors.name ? "true" : "false"}
                        aria-describedby={appointmentErrors.name ? `${appointmentStatusId}-name-error` : undefined}
                      />
                      {appointmentErrors.name ? (
                        <p id={`${appointmentStatusId}-name-error`} className="text-[10px] font-bold text-rose-500 pl-1">
                          {appointmentErrors.name}
                        </p>
                      ) : null}
                    </div>
                    <div className="space-y-1.5">
                      <label
                        htmlFor="appointment-phone"
                        className="text-[8px] sm:text-[9px] font-black text-slate-400 uppercase tracking-widest pl-1"
                      >
                        PHONE
                      </label>
                      <input
                        id="appointment-phone"
                        type="tel"
                        value={appointmentPhone}
                        onChange={(event) => {
                          setAppointmentPhone(event.target.value);
                          setAppointmentErrors((current) => ({ ...current, phone: undefined }));
                          setAppointmentSuccessMessage("");
                          setAppointmentSubmitError("");
                        }}
                        placeholder="Enter your WhatsApp number"
                        className={`w-full bg-white border p-2.5 sm:p-3 rounded-lg sm:rounded-xl text-xs sm:text-sm font-bold text-slate-900 outline-none focus:ring-2 ring-[#bdfa4b] ${
                          appointmentErrors.phone ? "border-rose-300" : "border-slate-100"
                        }`}
                        aria-invalid={appointmentErrors.phone ? "true" : "false"}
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
                    <button
                      type="submit"
                      disabled={isAppointmentSubmitting}
                      className="w-full bg-[#3f6212] hover:bg-black disabled:opacity-70 disabled:cursor-not-allowed text-[#bdfa4b] py-4 sm:py-5 rounded-xl sm:rounded-2xl font-black text-[11px] sm:text-[12px] uppercase tracking-[0.2em] sm:tracking-[0.25em] transition-all shadow-xl active:scale-95 mt-2 sm:mt-4"
                    >
                      {isAppointmentSubmitting ? "Sending Request..." : "Request Appointment"}
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {showAllPhotos ? (
        <div className="fixed inset-0 z-[300] bg-slate-950/95 text-white">
          <div className="sticky top-0 z-10 border-b border-white/10 bg-slate-950/90 backdrop-blur px-4 sm:px-6 py-4">
            <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
              <div>
                <h2 className="text-lg sm:text-2xl font-black tracking-tight">{property.title} Photos</h2>
                <p className="text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] text-white/50">
                  All {property.images.length} photos
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAllPhotos(false)}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all"
                aria-label="Close photo gallery"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
          <div className="h-[calc(100vh-73px)] overflow-y-auto px-4 sm:px-6 py-6 sm:py-8">
            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {property.images.map((image, index) => (
                <div
                  key={image}
                  className={`relative overflow-hidden rounded-2xl sm:rounded-3xl bg-white/5 ${
                    index === 0 ? "sm:col-span-2 lg:col-span-2 aspect-[16/10]" : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={image}
                    alt={`${property.title} photo ${index + 1}`}
                    fill
                    sizes={index === 0 ? "(max-width: 1024px) 100vw, 66vw" : "(max-width: 1024px) 50vw, 33vw"}
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function SpecList({ title, items }: { title: string; items: string[] }) {
  return (
    <div className="rounded-3xl bg-slate-50 border border-slate-100 p-5">
      <h3 className="text-lg font-black text-slate-900 mb-5 tracking-tight">{title}</h3>
      <div className="space-y-4">
        {items.map((item) => (
          <div key={item} className="flex items-start gap-3">
            <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0 mt-0.5" />
            <p className="text-sm font-semibold leading-relaxed text-slate-600">{item}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
