"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Bed, Briefcase, Building2, Home, Landmark, MapPin } from "lucide-react";
import { newConstructionProjects, readyFlatProjects } from "@/data/properties";
import { matchesProjectLocation } from "@/lib/property-search";

const propertyCategories = [
  {
    title: "New Constructions",
    href: "/properties/new-constructions",
    description: "Upcoming modern flats and development projects with premium amenities.",
    image: "https://images.unsplash.com/photo-1628624747186-a941c476b7ef?auto=format&fit=crop&w=900&q=80",
    icon: Building2
  },
  {
    title: "Ready Flats",
    href: "/properties/ready-flats",
    description: "Completed, move-in-ready apartments curated for immediate ownership.",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80",
    icon: Home
  },
  {
    title: "Commercial Spaces (Upcoming)",
    href: "/properties/commercial-spaces",
    description: "Business-ready offices, retail spaces, and high-value commercial assets.",
    image: "",
    icon: Landmark
  }
];

const commercialSearchProperties = [
  {
    title: "Apex Innovation Hub",
    category: "Commercial Spaces (Upcoming)",
    location: "Savar, Dhaka",
    detail: "15 Offices",
    sqft: "12,000 SF",
  },
  {
    title: "The Glass Tower",
    category: "Commercial Spaces (Upcoming)",
    location: "Savar, Dhaka",
    detail: "40 Offices",
    sqft: "35,450 SF",
  },
  {
    title: "Creative Studio Spaces",
    category: "Commercial Spaces (Upcoming)",
    location: "Savar, Dhaka",
    detail: "8 Offices",
    sqft: "6,800 SF",
  },
  {
    title: "Corporate Headquarters",
    category: "Commercial Spaces (Upcoming)",
    location: "Savar, Dhaka",
    detail: "25 Offices",
    sqft: "22,100 SF",
  },
];

export default function PropertiesPage() {
  const searchParams = useSearchParams();
  const locationQuery = searchParams.get("location") ?? "";
  const hasSearch = Boolean(locationQuery.trim());
  const residentialResults = [...newConstructionProjects, ...readyFlatProjects]
    .filter((project) => matchesProjectLocation(project.location, locationQuery, project.title));
  const commercialResults = commercialSearchProperties
    .filter((project) => matchesProjectLocation(project.location, locationQuery, project.title));

  return (
    <main className="pt-[100px] pb-24 min-h-screen bg-slate-50 selection:bg-brand-green selection:text-white">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="text-xs font-bold tracking-widest text-slate-400 uppercase mb-4 flex items-center gap-2">
          <Link href="/" className="hover:text-brand-green transition-colors">HOME</Link>
          <span>&rsaquo;</span>
          <span className="text-brand-green text-opacity-80">PROPERTIES</span>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-slate-200 pb-8 mb-10">
          <div>
            <p className="text-brand-green text-[10px] font-bold tracking-widest uppercase mb-2">ZARIN PORTFOLIO</p>
            <h1 className="text-4xl md:text-6xl font-black text-brand-dark tracking-tight">All Properties</h1>
          </div>
          <p className="text-slate-500 font-medium max-w-md italic">
            Browse the full Zarin portfolio by category, from new developments to ready flats and commercial spaces.
          </p>
        </div>

        {hasSearch ? (
          <section className="mb-12">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
              <div>
                <p className="text-brand-green text-[10px] font-bold tracking-widest uppercase mb-2">SEARCH RESULTS</p>
                <h2 className="text-3xl md:text-4xl font-black text-brand-dark tracking-tight">Projects in {locationQuery}</h2>
              </div>
              <p className="text-sm font-bold text-slate-500">
                {[...residentialResults, ...commercialResults].length} matching projects
              </p>
            </div>
            {[...residentialResults, ...commercialResults].length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {residentialResults.map((project) => (
                  <Link key={`${project.categorySlug}-${project.slug}`} href={`/properties/${project.categorySlug}/${project.slug}`} className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all flex flex-col">
                    <div className="relative h-48 overflow-hidden">
                      <Image src={project.image} alt={project.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-700" />
                      <div className="absolute top-4 left-4 bg-brand-green text-white text-[10px] font-bold px-2.5 py-1.5 rounded uppercase tracking-widest shadow-md">
                        {project.tags[0]}
                      </div>
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <p className="text-[10px] font-bold text-brand-green uppercase tracking-widest mb-2">{project.category}</p>
                      <h3 className="text-xl font-black text-brand-dark mb-3 tracking-tight group-hover:text-brand-green transition-colors">{project.title}</h3>
                      <p className="text-sm font-semibold text-slate-500 mb-4 flex items-center gap-2"><MapPin className="w-4 h-4 text-brand-green" /> {project.location}</p>
                      <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-600">
                        <span className="flex items-center gap-1.5"><Bed className="w-4 h-4 text-brand-green" /> {project.beds} Bed</span>
                        <span>{project.sqft}</span>
                      </div>
                    </div>
                  </Link>
                ))}
                {commercialResults.map((project) => (
                  <div key={project.title} className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all flex flex-col">
                    <div className="relative h-48 overflow-hidden bg-gradient-to-br from-slate-50 via-white to-emerald-50 flex items-center justify-center">
                      <Landmark className="w-14 h-14 text-brand-green" />
                      <div className="absolute top-4 left-4 bg-emerald-500 text-white text-[10px] font-bold px-2.5 py-1.5 rounded uppercase tracking-widest shadow-md">
                        Upcoming
                      </div>
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <p className="text-[10px] font-bold text-brand-green uppercase tracking-widest mb-2">{project.category}</p>
                      <h3 className="text-xl font-black text-brand-dark mb-3 tracking-tight">{project.title}</h3>
                      <p className="text-sm font-semibold text-slate-500 mb-4 flex items-center gap-2"><MapPin className="w-4 h-4 text-brand-green" /> {project.location}</p>
                      <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-600">
                        <span className="flex items-center gap-1.5"><Briefcase className="w-4 h-4 text-brand-green" /> {project.detail}</span>
                        <span>{project.sqft}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="bg-white border border-slate-100 rounded-2xl p-8 text-center">
                <p className="text-sm font-bold text-slate-500">No matching properties found for this search.</p>
              </div>
            )}
          </section>
        ) : null}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {propertyCategories.map((category) => {
            const Icon = category.icon;

            return (
              <Link key={category.href} href={category.href} className="group bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all flex flex-col">
                <div className="relative h-64 overflow-hidden">
                  {category.image ? (
                    <Image src={category.image} alt={category.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-700" />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-emerald-50 flex items-center justify-center">
                      <Icon className="w-16 h-16 text-brand-green" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"></div>
                  <div className="absolute bottom-5 left-5 w-12 h-12 rounded-xl bg-brand-green text-white flex items-center justify-center shadow-xl">
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h2 className="text-2xl font-black text-brand-dark mb-3 tracking-tight group-hover:text-brand-green transition-colors">{category.title}</h2>
                  <p className="text-slate-500 font-medium text-sm leading-relaxed mb-6 flex-1">{category.description}</p>
                  <span className="text-brand-green font-bold text-xs uppercase tracking-widest flex items-center gap-2">
                    View Listings <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}
