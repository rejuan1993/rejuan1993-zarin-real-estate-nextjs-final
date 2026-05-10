import Link from "next/link";
import { Facebook, Instagram, MessageCircle } from "lucide-react";

const socialLinks = [
  {
    label: "Facebook",
    href: "https://facebook.com/",
    icon: Facebook,
  },
  {
    label: "Instagram",
    href: "https://instagram.com/",
    icon: Instagram,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/8801978815850",
    icon: MessageCircle,
  },
];

export const metadata = {
  title: "Query Sent Successfully | Zarin Real Estate",
  description: "Your Zarin real estate message or query has been sent successfully.",
};

export default function ThankYouPage() {
  return (
    <main className="pt-[100px] min-h-screen bg-slate-50 selection:bg-brand-green selection:text-white flex items-center">
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 p-8 sm:p-12">
          <p className="text-brand-green text-xs font-bold tracking-[0.2em] uppercase mb-4">Query Sent</p>
          <h1 className="text-3xl md:text-5xl font-black text-brand-dark tracking-tight leading-tight mb-6">
            Your Message/Query has been sent successfully. We will contact you soon. Thank you for choosing Zarin.
          </h1>

          <p className="text-slate-500 font-bold text-sm uppercase tracking-widest mb-5">Find us on:</p>
          <div className="flex items-center justify-center gap-3 mb-8">
            {socialLinks.map((social) => {
              const Icon = social.icon;

              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 text-brand-dark hover:text-white hover:bg-brand-green hover:border-brand-green flex items-center justify-center transition-all shadow-sm"
                >
                  <Icon className="w-5 h-5" />
                </a>
              );
            })}
          </div>

          {/* Update the Facebook and Instagram href values above when the real social profiles are ready. */}
          <Link href="/" className="inline-flex items-center justify-center bg-[#57bc16] hover:bg-[#489c13] text-white px-8 py-4 rounded-xl font-bold transition-all shadow-lg active:scale-95 text-sm uppercase tracking-widest">
            Back to Home
          </Link>
        </div>
      </section>
    </main>
  );
}
