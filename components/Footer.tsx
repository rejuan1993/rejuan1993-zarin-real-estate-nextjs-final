import Image from 'next/image';
import Link from 'next/link';
import { Instagram, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#072e04] text-slate-300 py-12 md:py-20 relative overflow-hidden">
        {/* Subtle decorative glow */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-brand-green/5 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/5 blur-[150px] rounded-full pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
            
            {/* Brand Intro */}
            <div className="lg:col-span-4 flex flex-col items-center md:items-start text-center md:text-left">
              <Link href="/" className="flex items-center gap-2 mb-6 group">
                <div className="relative h-11 w-11 overflow-hidden rounded-xl shadow-lg shadow-brand-green/20 ring-1 ring-white/10 transition-transform group-hover:scale-105">
                  <Image
                    src="/zarin-logo.png"
                    alt="Zarin logo"
                    fill
                    sizes="44px"
                    className="object-cover"
                  />
                </div>
                <h4 className="font-black text-2xl !text-white tracking-tight">Zarin</h4>
              </Link>
              <p className="text-slate-400 mb-8 max-w-sm text-sm leading-relaxed">
                Elevating the standard of luxury real estate in Savar City. We don&apos;t just sell properties; we curate lifestyles.
              </p>
              <Link href="/contact?formType=schedule_viewing&subject=Schedule%20Viewing" className="text-brand-green font-bold text-sm tracking-wider uppercase hover:text-white transition-colors flex items-center gap-2 group">
                 Schedule a viewing <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
              </Link>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h4 className="font-black !text-white mb-6 uppercase tracking-widest text-xs">Portfolio</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li><Link href="/properties/new-constructions" className="text-slate-400 hover:text-brand-green transition-colors flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-slate-600"></span> New Developments</Link></li>
                <li><Link href="/properties/ready-flats" className="text-slate-400 hover:text-brand-green transition-colors flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-slate-600"></span> Ready Flats</Link></li>
                <li><Link href="/properties/commercial-spaces" className="text-slate-400 hover:text-brand-green transition-colors flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-slate-600"></span> Commercial Spaces (Upcoming)</Link></li>
                <li><Link href="/about" className="text-slate-400 hover:text-brand-green transition-colors flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-slate-600"></span> The Collective</Link></li>
              </ul>
            </div>

            {/* Services */}
            <div className="lg:col-span-3">
              <h4 className="font-black !text-white mb-6 uppercase tracking-widest text-xs">Exclusive</h4>
              <ul className="space-y-4 text-sm font-medium">
                <li><Link href="/services" className="text-slate-400 hover:text-brand-green transition-colors flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-slate-600"></span> Architecture Consulting</Link></li>
                <li><Link href="/services" className="text-slate-400 hover:text-brand-green transition-colors flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-slate-600"></span> Investment Strategy</Link></li>
                <li><Link href="/add-listing" className="text-slate-400 hover:text-brand-green transition-colors flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-slate-600"></span> Add Listing</Link></li>
                <li><Link href="/faq" className="text-slate-400 hover:text-brand-green transition-colors flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-slate-600"></span> Knowledge Base</Link></li>
              </ul>
            </div>

            {/* Contact */}
            <div className="lg:col-span-3">
              <h4 className="font-black !text-white mb-6 uppercase tracking-widest text-xs">Headquarters</h4>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                    <MapPin className="col-span-1 w-4 h-4 text-brand-green" />
                  </div>
                  <span className="text-slate-400 mt-2 font-medium">Zarin Dream Garden, A-72/8,<br/>Jaleshwar, Savar, Dhaka</span>
                </li>
                <li className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                    <Phone className="col-span-1 w-4 h-4 text-brand-green" />
                  </div>
                  <a href="tel:01978815850" className="text-slate-400 hover:text-white transition-colors font-medium">01978-815850</a>
                </li>
                <li className="flex items-center gap-4">
                   <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center shrink-0 border border-white/10">
                    <Mail className="col-span-1 w-4 h-4 text-brand-green" />
                  </div>
                  <a href="mailto:admin@zarin.com" className="text-slate-400 hover:text-white transition-colors font-medium">admin@zarin.com</a>
                </li>
              </ul>
              <div className="mt-8 flex gap-3">
                <Link href="https://www.facebook.com/ZarinRealEstateDevelopers" target="_blank" rel="noreferrer" aria-label="Facebook" className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center hover:bg-brand-green hover:border-brand-green hover:shadow-lg hover:scale-105 transition-all text-white">
                   <svg aria-hidden="true" viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                    <path d="M14 8.5V6.75c0-.5.39-.75.86-.75H17V2.5h-2.86C11.32 2.5 10 4.1 10 6.45V8.5H7v3.75h3V22h4v-9.75h2.75l.5-3.75H14Z" />
                   </svg>
                </Link>
                <Link href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram" className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center hover:bg-brand-green hover:border-brand-green hover:shadow-lg hover:scale-105 transition-all text-white">
                   <Instagram className="w-5 h-5" />
                </Link>
                <Link href="https://wa.me/8801978815850" target="_blank" rel="noreferrer" aria-label="WhatsApp" className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center hover:bg-brand-green hover:border-brand-green hover:shadow-lg hover:scale-105 transition-all text-white">
                   <svg aria-hidden="true" viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                    <path d="M12.04 2C6.56 2 2.1 6.43 2.1 11.88c0 1.75.46 3.46 1.35 4.96L2 22l5.3-1.39a10.03 10.03 0 0 0 4.74 1.2h.01c5.48 0 9.94-4.43 9.94-9.88C22 6.43 17.53 2 12.04 2Zm5.78 14.1c-.24.67-1.38 1.28-1.93 1.36-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.6-2.9-1.25-4.79-4.16-4.93-4.36-.15-.19-1.18-1.56-1.18-2.98s.75-2.12 1.01-2.4c.26-.29.58-.36.77-.36h.55c.17 0 .42-.06.66.5.24.58.83 2 .9 2.14.07.15.12.32.02.51-.1.2-.15.32-.3.49-.15.17-.32.38-.46.51-.15.15-.31.31-.13.6.17.3.76 1.24 1.63 2 .98.87 1.81 1.14 2.1 1.29.29.14.46.12.63-.07.2-.22.73-.85.92-1.14.2-.29.39-.24.66-.15.27.1 1.7.8 1.99.94.29.15.48.22.55.34.07.12.07.71-.17 1.39Z" />
                   </svg>
                </Link>
                <Link href="mailto:admin@zarin.com" aria-label="Gmail" className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center hover:bg-brand-green hover:border-brand-green hover:shadow-lg hover:scale-105 transition-all text-white">
                   <Mail className="w-5 h-5" />
                </Link>
              </div>
            </div>

          </div>
          
          {/* Bottom Bar */}
          <div className="mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-semibold tracking-wider text-slate-500">
             <div className="flex gap-8 border-b md:border-b-0 pb-4 md:pb-0 border-white/10 shrink-0">
                <Link href="/terms-of-use" className="hover:text-white transition-colors uppercase">Terms of Use</Link>
                <Link href="/privacy-policy" className="hover:text-white transition-colors uppercase">Privacy Policy</Link>
             </div>
             <p className="text-center md:text-right" suppressHydrationWarning>&copy; {new Date().getFullYear()} ZARIN REAL ESTATE. ALL RIGHTS RESERVED.</p>
          </div>
        </div>
      </footer>
  );
}
