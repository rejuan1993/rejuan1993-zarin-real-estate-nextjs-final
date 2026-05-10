'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Phone, Mail } from "lucide-react";
import { submitLead } from "@/lib/lead-client";

const DEFAULT_CONTACT_SUBJECT = 'Property Acquisition';

function getInitialContactContext() {
  if (typeof window === 'undefined') {
    return {
      formType: 'contact',
      propertyTitle: '',
      subject: DEFAULT_CONTACT_SUBJECT,
    };
  }

  const params = new URLSearchParams(window.location.search);
  const formType = params.get('formType') || params.get('type') || 'contact';
  const propertyTitle = params.get('property') || '';
  const subject = params.get('subject') || propertyTitle || DEFAULT_CONTACT_SUBJECT;

  return { formType, propertyTitle, subject };
}

export default function ContactPage() {
  const router = useRouter();
  const [initialContactContext] = useState(getInitialContactContext);
  const [isSent, setIsSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const contactFormType = initialContactContext.formType;
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: initialContactContext.subject,
    propertyTitle: initialContactContext.propertyTitle,
    message: '',
  });

  const updateField = (field: keyof typeof formData, value: string) => {
    setFormData((current) => ({ ...current, [field]: value }));
    setFieldErrors((current) => {
      if (!current[field] && !(field === 'firstName' && current.name)) return current;
      const next = { ...current };
      delete next[field];
      if (field === 'firstName') delete next.name;
      return next;
    });
    setFormError('');
    setIsSent(false);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    setIsSubmitting(true);
    setFieldErrors({});
    setFormError('');
    setIsSent(false);

    try {
      await submitLead({
        formType: contactFormType,
        firstName: formData.firstName,
        lastName: formData.lastName,
        phone: formData.phone,
        email: formData.email,
        message: formData.message,
        propertyTitle: formData.propertyTitle,
        fields: {
          subject: formData.subject,
        },
      });
      router.push('/thank-you');
    } catch (error) {
      const nextErrors = (error as Error & { fieldErrors?: Record<string, string> }).fieldErrors;
      setFieldErrors(nextErrors ?? {});
      setFormError(error instanceof Error ? error.message : 'Unable to submit the inquiry. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pt-[100px] bg-slate-50 min-h-screen selection:bg-brand-green selection:text-white">
      
      {/* Header */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 mb-16 pt-10 text-center">
        <p className="text-brand-green text-xs font-bold tracking-[0.2em] uppercase mb-4">REACH OUT</p>
        <h1 className="text-4xl md:text-6xl font-black text-brand-dark tracking-tight mb-6">Contact Zarin</h1>
        <p className="text-slate-500 font-medium max-w-xl mx-auto">Whether you are looking to acquire a new property, sell an asset, or explore an investment portfolio, our advisors are at your disposal.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
         <div className="bg-white rounded-3xl overflow-hidden shadow-xl shadow-slate-200/50 flex flex-col md:flex-row border border-slate-100">
            
            {/* Contact Info */}
            <div className="w-full md:w-1/3 bg-[#072e04] p-10 md:p-14 text-white relative overflow-hidden">
               {/* Decoration */}
               <div className="absolute top-0 right-0 w-64 h-64 bg-brand-green/20 blur-[80px] rounded-full pointer-events-none"></div>
               
               <h3 className="text-2xl font-black mb-10 relative z-10 !text-white">Direct Lines</h3>
               
               <div className="space-y-10 relative z-10">
                  <div className="flex items-start gap-4">
                     <MapPin className="w-6 h-6 text-brand-green shrink-0 mt-1" />
                     <div>
                        <h4 className="font-bold text-sm uppercase tracking-widest !text-white mb-2">Headquarters</h4>
                        <p className="font-medium text-lg !text-white">Zarin Dream Garden, A-72/8,<br/>Jaleshwar, Savar, Dhaka</p>
                     </div>
                  </div>
                  <div className="flex items-start gap-4">
                     <Phone className="w-6 h-6 text-brand-green shrink-0 mt-1" />
                     <div>
                        <h4 className="font-bold text-sm uppercase tracking-widest !text-white mb-2">Phone</h4>
                        <p className="font-medium text-lg !text-white">01978-815850</p>
                     </div>
                  </div>
                  <div className="flex items-start gap-4">
                     <Mail className="w-6 h-6 text-brand-green shrink-0 mt-1" />
                     <div>
                        <h4 className="font-bold text-sm uppercase tracking-widest !text-white mb-2">Email</h4>
                        <p className="font-medium text-lg !text-white">admin@zarin.com</p>
                     </div>
                  </div>
               </div>
            </div>

            {/* Contact Form */}
            <div className="w-full md:w-2/3 p-10 md:p-14">
               <h3 className="text-2xl font-black text-brand-dark mb-8">Send an Inquiry</h3>
               <form
                  className="space-y-6"
                  onSubmit={handleSubmit}
                  noValidate
               >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div>
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 block">First Name</label>
                        <input type="text" value={formData.firstName} onChange={(event) => updateField('firstName', event.target.value)} className={`w-full bg-slate-50 border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green/50 placeholder:text-slate-300 font-medium ${fieldErrors.name ? 'border-rose-300' : 'border-slate-200'}`} placeholder="Write your first name" aria-invalid={fieldErrors.name ? 'true' : 'false'} />
                        {fieldErrors.name ? <p className="mt-1 text-xs font-semibold text-rose-500">{fieldErrors.name}</p> : null}
                     </div>
                     <div>
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 block">Last Name</label>
                        <input type="text" value={formData.lastName} onChange={(event) => updateField('lastName', event.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green/50 placeholder:text-slate-300 font-medium" placeholder="Write your last name" />
                     </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div>
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 block">Email Address</label>
                        <input type="email" value={formData.email} onChange={(event) => updateField('email', event.target.value)} className={`w-full bg-slate-50 border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green/50 placeholder:text-slate-300 font-medium ${fieldErrors.email ? 'border-rose-300' : 'border-slate-200'}`} placeholder="jane@example.com" aria-invalid={fieldErrors.email ? 'true' : 'false'} />
                        {fieldErrors.email ? <p className="mt-1 text-xs font-semibold text-rose-500">{fieldErrors.email}</p> : null}
                     </div>
                     <div>
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 block">Phone Number</label>
                        <input type="tel" value={formData.phone} onChange={(event) => updateField('phone', event.target.value)} className={`w-full bg-slate-50 border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green/50 placeholder:text-slate-300 font-medium ${fieldErrors.phone ? 'border-rose-300' : 'border-slate-200'}`} placeholder="01xxxxxxxxx" aria-invalid={fieldErrors.phone ? 'true' : 'false'} />
                        {fieldErrors.phone ? <p className="mt-1 text-xs font-semibold text-rose-500">{fieldErrors.phone}</p> : null}
                     </div>
                  </div>
                  <div>
                     <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 block">Subject</label>
                     <select value={formData.subject} onChange={(event) => updateField('subject', event.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green/50 text-slate-600 font-medium appearance-none">
                        <option>Property Acquisition</option>
                        <option>Selling an Asset</option>
                        <option>Investment Consulting</option>
                        <option>Request Preview</option>
                        <option>Schedule Viewing</option>
                        <option>Request Details</option>
                        <option>Book a Tour</option>
                        <option>Media Inquiry</option>
                        <option>Other</option>
                     </select>
                  </div>
                  {formData.propertyTitle ? (
                     <div>
                        <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 block">Property</label>
                        <input type="text" value={formData.propertyTitle} onChange={(event) => updateField('propertyTitle', event.target.value)} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green/50 placeholder:text-slate-300 font-medium" placeholder="Property name or ID" />
                     </div>
                  ) : null}
                  <div>
                     <label className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 block">Message</label>
                     <textarea rows={5} value={formData.message} onChange={(event) => updateField('message', event.target.value)} className={`w-full bg-slate-50 border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green/50 placeholder:text-slate-300 font-medium resize-none ${fieldErrors.message ? 'border-rose-300' : 'border-slate-200'}`} placeholder="Tell us about your requirements..." aria-invalid={fieldErrors.message ? 'true' : 'false'}></textarea>
                     {fieldErrors.message ? <p className="mt-1 text-xs font-semibold text-rose-500">{fieldErrors.message}</p> : null}
                  </div>
                  <button type="submit" disabled={isSubmitting} className="w-full md:w-auto bg-[#57bc16] hover:bg-[#489c13] disabled:opacity-70 disabled:cursor-not-allowed text-white px-10 py-4 rounded-xl font-bold transition-all shadow-lg active:scale-95 text-sm uppercase tracking-widest flex justify-center mt-4">
                     {isSubmitting ? "SENDING..." : isSent ? "MESSAGE SENT" : "SEND MESSAGE"}
                  </button>
                  {formError ? (
                     <p className="text-sm font-semibold text-rose-500">
                        {formError}
                     </p>
                  ) : null}
                  {isSent && (
                     <p className="text-sm font-semibold text-brand-green">
                        Thank you. Our advisors will follow up shortly.
                     </p>
                  )}
               </form>
            </div>

         </div>

         {/* Google Map */}
         <div className="w-full h-96 mt-16 rounded-3xl overflow-hidden shadow-xl shadow-slate-200/50 border border-slate-100">
            <iframe
               title="Zarin Dream Garden live map"
               src="https://maps.google.com/maps?hl=en&q=Zarin%20Dream%20Garden%2C%20A-72%2F8%2C%20Jaleshwar%2C%20Savar%2C%20Dhaka&z=16&ie=UTF8&iwloc=B&output=embed" 
               width="100%" 
               height="100%" 
               style={{ border: 0 }} 
               allowFullScreen={true} 
               loading="lazy" 
               referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
         </div>

      </div>
    </div>
  );
}
