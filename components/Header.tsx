'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, Home, BriefcaseBusiness, Phone, Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import { usePathname } from 'next/navigation';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPropertiesOpen, setIsPropertiesOpen] = useState(false);
  const pathname = usePathname();
  const propertiesRef = useRef<HTMLDivElement | null>(null);
  const propertyLinks = [
    {
      href: '/properties/new-constructions',
      label: 'New Constructions',
      description: 'Fresh developments and upcoming modern flats.',
      icon: Building2,
    },
    {
      href: '/properties/ready-flats',
      label: 'Ready Flats',
      description: 'Move-in ready homes curated for everyday comfort.',
      icon: Home,
    },
    {
      href: '/properties/commercial-spaces',
      label: 'Commercial Spaces (Upcoming)',
      description: 'Office, retail, and business-ready opportunities.',
      icon: BriefcaseBusiness,
    },
  ];

  const isActive = (path: string) => pathname === path;
  const isPropertiesActive = pathname.startsWith('/properties');

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (!propertiesRef.current?.contains(event.target as Node)) {
        setIsPropertiesOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsPropertiesOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <nav className={`site-header fixed top-0 w-full z-50 bg-white/85 backdrop-blur-xl border-b border-white/20 shadow-[0_4px_30px_rgba(0,0,0,0.03)] transition-all duration-300 ${isActive('/') ? 'home-nav-premium-type' : ''}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-[70px]">
          {/* Logo */}
          <Link href="/" className="no-global-link-motion flex-shrink-0 flex items-center gap-2">
            <div className="relative h-10 w-10 overflow-hidden rounded-lg shadow-lg shadow-brand-green/20 ring-1 ring-brand-green/15">
              <Image
                src="/zarin-logo.png"
                alt="Zarin logo"
                fill
                sizes="40px"
                className="object-cover"
                priority
              />
            </div>
            <span className="font-extrabold text-xl text-brand-dark tracking-tight">
              Zarin
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            <Link href="/" className={`${isActive('/') ? 'text-brand-green font-semibold' : 'text-slate-600 hover:text-brand-green font-medium'} transition-colors`}>Home</Link>
            <Link href="/about" className={`${isActive('/about') ? 'text-brand-green font-semibold' : 'text-slate-600 hover:text-brand-green font-medium'} transition-colors`}>About</Link>
            
            {/* Properties Dropdown */}
            <div 
              ref={propertiesRef}
              className="relative"
              onMouseEnter={() => setIsPropertiesOpen(true)}
              onMouseLeave={() => setIsPropertiesOpen(false)}
            >
              <button
                type="button"
                aria-haspopup="menu"
                aria-expanded={isPropertiesOpen}
                aria-controls="desktop-properties-menu"
                onClick={() => setIsPropertiesOpen((value) => !value)}
                className={`${isPropertiesActive ? 'text-brand-green font-semibold' : 'text-slate-600 hover:text-brand-green font-medium'} outline-none flex cursor-pointer items-center gap-1 transition-colors py-2`}
              >
                Properties
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isPropertiesOpen ? 'rotate-180' : ''}`} />
              </button>
              
              <AnimatePresence>
                {isPropertiesOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                    id="desktop-properties-menu"
                    role="menu"
                    className="absolute left-1/2 top-full z-[70] mt-4 flex w-[740px] -translate-x-1/2 gap-3 rounded-[28px] border border-slate-100 bg-white/96 p-3 shadow-[0_24px_70px_rgba(15,23,42,0.16)] backdrop-blur-xl"
                  >
                    {propertyLinks.map((item) => {
                      const Icon = item.icon;
                      const active = pathname === item.href;

                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          role="menuitem"
                          onClick={() => setIsPropertiesOpen(false)}
                          className={`group flex min-h-[168px] flex-1 flex-col rounded-[24px] border p-5 text-left transition-all ${
                            active
                              ? 'border-brand-green/30 bg-brand-green/5 shadow-[0_14px_34px_rgba(140,198,63,0.16)]'
                              : 'border-slate-100 bg-white hover:-translate-y-0.5 hover:border-brand-green/20 hover:bg-slate-50/80 hover:shadow-[0_18px_40px_rgba(15,23,42,0.10)]'
                          }`}
                        >
                          <div className="mb-5 flex items-center justify-between">
                            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-green/15 to-emerald-500/10 text-brand-green">
                              <Icon className="h-5 w-5" />
                            </div>
                            <ArrowRight className="h-4 w-4 text-slate-300 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-brand-green" />
                          </div>
                          <p className="text-base font-semibold text-brand-dark">{item.label}</p>
                          <p className="mt-2 text-sm leading-6 text-slate-500">{item.description}</p>
                        </Link>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link href="/services" className={`${isActive('/services') ? 'text-brand-green font-semibold' : 'text-slate-600 hover:text-brand-green font-medium'} transition-colors`}>Services</Link>
            <Link href="/contact" className={`${isActive('/contact') ? 'text-brand-green font-semibold' : 'text-slate-600 hover:text-brand-green font-medium'} transition-colors`}>Contact</Link>
            <Link href="/login" className={`${isActive('/login') ? 'text-brand-green font-semibold' : 'text-slate-600 hover:text-brand-green font-medium'} transition-colors`}>Sign In</Link>
          </div>

          {/* Right side Actions */}
          <div className="hidden md:flex items-center space-x-6">
            <a href="tel:01978815850" className="text-emerald-500 font-normal hover:text-brand-green transition-colors text-lg flex items-center gap-1.5"><Phone className="w-5 h-5" /> 01978-815850</a>
            <Link href="/add-listing" className="text-white bg-gradient-to-r from-brand-green to-emerald-500 hover:from-emerald-500 hover:to-brand-green px-6 py-2.5 rounded-lg font-bold transition-all shadow-lg shadow-brand-green/30 active:scale-95">Add Listing</Link>
          </div>

          {/* Mobile Menu Button & Phone */}
          <div className="md:hidden flex items-center gap-3 sm:gap-4">
            <a href="tel:01978815850" className="text-emerald-500 font-normal text-sm sm:text-lg whitespace-nowrap hover:text-brand-green transition-colors flex items-center gap-1.5">
              <Phone className="w-5 h-5" /> 01978-815850
            </a>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)} 
              className="text-slate-600 hover:text-brand-green focus:outline-none"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="md:hidden bg-white/95 backdrop-blur-xl border-t border-slate-100 overflow-hidden absolute top-[70px] left-0 w-full shadow-2xl"
          >
            <div className="flex flex-col space-y-4 p-6">
              <Link href="/" onClick={() => setIsMenuOpen(false)} className={`${isActive('/') ? 'text-brand-green font-semibold' : 'text-slate-600 hover:text-brand-green font-medium'} transition-colors`}>Home</Link>
              <Link href="/about" onClick={() => setIsMenuOpen(false)} className={`${isActive('/about') ? 'text-brand-green font-semibold' : 'text-slate-600 hover:text-brand-green font-medium'} transition-colors`}>About</Link>
              <div className="flex flex-col space-y-2 border-l-2 border-brand-green/20 pl-4 py-1">
                <span className="text-slate-400 text-sm font-semibold uppercase tracking-wider">Properties</span>
                <Link href="/properties" onClick={() => setIsMenuOpen(false)} className="text-slate-600 hover:text-brand-green font-medium transition-colors">All Properties</Link>
                <Link href="/properties/new-constructions" onClick={() => setIsMenuOpen(false)} className="text-slate-600 hover:text-brand-green font-medium transition-colors">New Constructions</Link>
                <Link href="/properties/ready-flats" onClick={() => setIsMenuOpen(false)} className="text-slate-600 hover:text-brand-green font-medium transition-colors">Ready Flats</Link>
                <Link href="/properties/commercial-spaces" onClick={() => setIsMenuOpen(false)} className="text-slate-600 hover:text-brand-green font-medium transition-colors">Commercial Spaces (Upcoming)</Link>
              </div>
              <Link href="/services" onClick={() => setIsMenuOpen(false)} className={`${isActive('/services') ? 'text-brand-green font-semibold' : 'text-slate-600 hover:text-brand-green font-medium'} transition-colors`}>Services</Link>
              <Link href="/contact" onClick={() => setIsMenuOpen(false)} className={`${isActive('/contact') ? 'text-brand-green font-semibold' : 'text-slate-600 hover:text-brand-green font-medium'} transition-colors`}>Contact</Link>
              <Link href="/login" onClick={() => setIsMenuOpen(false)} className={`${isActive('/login') ? 'text-brand-green font-semibold' : 'text-slate-600 hover:text-brand-green font-medium'} transition-colors`}>Sign In</Link>
              <div className="pt-4 border-t border-slate-100 flex flex-col space-y-4">
                <Link href="/add-listing" onClick={() => setIsMenuOpen(false)} className="text-white bg-gradient-to-r from-brand-green to-emerald-500 hover:from-emerald-500 hover:to-brand-green px-6 py-3 rounded-xl font-bold transition-all text-center shadow-lg shadow-brand-green/30">Add Listing</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
