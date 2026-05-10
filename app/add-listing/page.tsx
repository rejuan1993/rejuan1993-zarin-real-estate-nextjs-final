'use client'

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check, 
  ChevronRight, 
  ChevronLeft, 
  Upload,
  MapPin, 
  Building, 
  Info, 
  FileText, 
  User,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import Link from 'next/link';
import { submitLead } from '@/lib/lead-client';

export default function AddListingPage() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    // Step 1
    title: '',
    category: '',
    propertyType: '',
    location: '',
    price: '',
    size: '',
    bedrooms: '',
    bathrooms: '',
    balconies: '',
    summary: '',
    
    // Step 2
    description: '',
    amenities: [] as string[],
    images: null as any,
    floorPlan: null as any,
    mapLink: '',
    contactPreference: 'Phone',
    
    // Step 3
    fullName: '',
    phone: '',
    email: '',
    verificationDoc: null as any,
    agentSeller: 'Seller',
    termsAccepted: false
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleCheckboxChange = (amenity: string) => {
    setFormData(prev => {
      const current = prev.amenities;
      if (current.includes(amenity)) {
        return { ...prev, amenities: current.filter(a => a !== amenity) };
      }
      return { ...prev, amenities: [...current, amenity] };
    });
  };

  const validateStep = (currentStep: number) => {
    const newErrors: Record<string, string> = {};
    
    if (currentStep === 1) {
      if (!formData.title) newErrors.title = 'Title is required';
      if (!formData.category) newErrors.category = 'Category is required';
      if (!formData.propertyType) newErrors.propertyType = 'Property type is required';
      if (!formData.location) newErrors.location = 'Location is required';
      if (!formData.price) newErrors.price = 'Price is required';
      if (!formData.size) newErrors.size = 'Property size is required';
    } 
    else if (currentStep === 2) {
      if (!formData.description) newErrors.description = 'Description is required';
      if (!formData.contactPreference) newErrors.contactPreference = 'Contact preference is required';
    }
    else if (currentStep === 3) {
      if (!formData.fullName) newErrors.fullName = 'Full name is required';
      if (!formData.phone) newErrors.phone = 'Phone number is required';
      if (!formData.email) newErrors.email = 'Email is required';
      if (!formData.termsAccepted) newErrors.termsAccepted = 'You must accept the terms and conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(step)) {
      setStep(prev => Math.min(prev + 1, 3));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const prevStep = () => {
    setStep(prev => Math.max(prev - 1, 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const submitForm = async () => {
    if (validateStep(3)) {
      setIsSubmitting(true);

      try {
        const { images, floorPlan, verificationDoc, ...serializableListing } = formData;
        await submitLead({
          formType: 'add_listing',
          name: formData.fullName,
          phone: formData.phone,
          email: formData.email,
          propertyTitle: formData.title,
          message: formData.description,
          fields: {
            ...serializableListing,
            uploadedFiles: {
              hasImages: Boolean(images),
              hasFloorPlan: Boolean(floorPlan),
              hasVerificationDoc: Boolean(verificationDoc),
            },
          },
        });
        setIsSubmitting(false);
        setIsSuccess(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } catch (error) {
        const fieldErrors = (error as Error & { fieldErrors?: Record<string, string> }).fieldErrors;
        setErrors({
          ...(fieldErrors ?? {}),
          submit: error instanceof Error ? error.message : 'Unable to submit this listing. Please try again.',
        });
        setIsSubmitting(false);
      }
    }
  };

  const steps = [
    { id: 1, title: 'Basic Info', icon: Building },
    { id: 2, title: 'Details & Media', icon: FileText },
    { id: 3, title: 'Verification', icon: ShieldCheck }
  ];

  const renderError = (field: string) => {
    return errors[field] ? <span className="text-rose-500 text-xs mt-1 block">{errors[field]}</span> : null;
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen pt-[120px] pb-24 bg-slate-50 flex items-center justify-center px-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl p-10 max-w-lg w-full text-center shadow-xl border border-slate-100"
        >
          <div className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-brand-green" />
          </div>
          <h2 className="text-3xl font-extrabold text-brand-dark mb-4 tracking-tight">Listing Submitted!</h2>
          <p className="text-slate-500 mb-8 leading-relaxed">
            Thank you for submitting your property. Our team will review your listing and verify your documents. We will contact you within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/" className="px-6 py-3 bg-slate-100 text-slate-700 font-bold rounded-xl hover:bg-slate-200 transition-colors">
              Back to Home
            </Link>
            <button 
              onClick={() => {
                setIsSuccess(false);
                setStep(1);
                setFormData({
                  title: '', category: '', propertyType: '', location: '', price: '', size: '', bedrooms: '', bathrooms: '', balconies: '', summary: '',
                  description: '', amenities: [], images: null, floorPlan: null, mapLink: '', contactPreference: 'Phone',
                  fullName: '', phone: '', email: '', verificationDoc: null, agentSeller: 'Seller', termsAccepted: false
                });
              }}
              className="px-6 py-3 bg-brand-green text-white font-bold rounded-xl hover:bg-[#489c13] transition-colors shadow-lg shadow-brand-green/20"
            >
              Add Another Listing
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-[100px] pb-24 bg-slate-50 selection:bg-brand-green selection:text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-5xl font-extrabold text-brand-dark tracking-tight mb-4">Add Your Listing</h1>
          <p className="text-slate-500 font-medium max-w-2xl mx-auto">
            Showcase your property to thousands of potential buyers and tenants. Complete the steps below to publish your listing.
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between items-center relative">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-slate-200 rounded-full z-0"></div>
            <div 
              className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-brand-green rounded-full z-0 transition-all duration-500"
              style={{ width: `${((step - 1) / 2) * 100}%` }}
            ></div>

            {steps.map((s, idx) => {
              const isActive = step >= s.id;
              const isCurrent = step === s.id;
              const Icon = s.icon;
              
              return (
                <div key={s.id} className="relative z-10 flex flex-col items-center">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 ${isActive ? 'bg-brand-green text-white shadow-lg shadow-brand-green/30' : 'bg-white text-slate-400 border-2 border-slate-200'}`}>
                    {step > s.id ? <Check className="w-6 h-6" /> : <Icon className="w-5 h-5" />}
                  </div>
                  <span className={`absolute top-14 whitespace-nowrap text-xs font-bold uppercase tracking-wider ${isCurrent ? 'text-brand-dark' : isActive ? 'text-brand-green' : 'text-slate-400'}`}>
                    {s.title}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden mt-16">
          <div className="p-6 md:p-10">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="text-2xl font-bold text-brand-dark mb-6 flex items-center gap-2">
                    <Info className="w-6 h-6 text-brand-green" /> Basic Information
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Property Title <span className="text-rose-500">*</span></label>
                      <input 
                        type="text" 
                        name="title" 
                        value={formData.title} 
                        onChange={handleInputChange}
                        placeholder="e.g. Modern Luxury Apartment in Gulshan" 
                        className={`w-full px-4 py-3 rounded-xl border ${errors.title ? 'border-rose-500 ring-1 ring-rose-500' : 'border-slate-200'} focus:border-brand-green focus:ring-1 focus:ring-brand-green outline-none transition-all text-sm font-medium`}
                      />
                      {renderError('title')}
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Category <span className="text-rose-500">*</span></label>
                      <select 
                        name="category" 
                        value={formData.category} 
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 rounded-xl border ${errors.category ? 'border-rose-500 ring-1 ring-rose-500' : 'border-slate-200'} focus:border-brand-green focus:ring-1 focus:ring-brand-green outline-none transition-all text-sm font-medium bg-white`}
                      >
                        <option value="">Select Category</option>
                        <option value="Residential">Residential</option>
                        <option value="Commercial">Commercial</option>
                        <option value="Land">Land</option>
                      </select>
                      {renderError('category')}
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Property Type <span className="text-rose-500">*</span></label>
                      <select 
                        name="propertyType" 
                        value={formData.propertyType} 
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 rounded-xl border ${errors.propertyType ? 'border-rose-500 ring-1 ring-rose-500' : 'border-slate-200'} focus:border-brand-green focus:ring-1 focus:ring-brand-green outline-none transition-all text-sm font-medium bg-white`}
                      >
                        <option value="">Select Type</option>
                        <option value="Apartment">Apartment</option>
                        <option value="House/Villa">House / Villa</option>
                        <option value="Office Space">Office Space</option>
                        <option value="Shop">Shop / Retail</option>
                      </select>
                      {renderError('propertyType')}
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Location/Address <span className="text-rose-500">*</span></label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input 
                          type="text" 
                          name="location" 
                          value={formData.location} 
                          onChange={handleInputChange}
                          placeholder="Full property address" 
                          className={`w-full pl-10 pr-4 py-3 rounded-xl border ${errors.location ? 'border-rose-500 ring-1 ring-rose-500' : 'border-slate-200'} focus:border-brand-green focus:ring-1 focus:ring-brand-green outline-none transition-all text-sm font-medium`}
                        />
                      </div>
                      {renderError('location')}
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Price (BDT) <span className="text-rose-500">*</span></label>
                      <input 
                        type="text" 
                        name="price" 
                        value={formData.price} 
                        onChange={handleInputChange}
                        placeholder="e.g. 15000000" 
                        className={`w-full px-4 py-3 rounded-xl border ${errors.price ? 'border-rose-500 ring-1 ring-rose-500' : 'border-slate-200'} focus:border-brand-green focus:ring-1 focus:ring-brand-green outline-none transition-all text-sm font-medium`}
                      />
                      {renderError('price')}
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Property Size (sqft) <span className="text-rose-500">*</span></label>
                      <input 
                        type="text" 
                        name="size" 
                        value={formData.size} 
                        onChange={handleInputChange}
                        placeholder="e.g. 1500" 
                        className={`w-full px-4 py-3 rounded-xl border ${errors.size ? 'border-rose-500 ring-1 ring-rose-500' : 'border-slate-200'} focus:border-brand-green focus:ring-1 focus:ring-brand-green outline-none transition-all text-sm font-medium`}
                      />
                      {renderError('size')}
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Beds</label>
                        <input type="number" name="bedrooms" value={formData.bedrooms} onChange={handleInputChange} min="0" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-green focus:ring-1 focus:ring-brand-green outline-none transition-all text-sm font-medium" />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Baths</label>
                        <input type="number" name="bathrooms" value={formData.bathrooms} onChange={handleInputChange} min="0" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-green focus:ring-1 focus:ring-brand-green outline-none transition-all text-sm font-medium" />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Balconies</label>
                        <input type="number" name="balconies" value={formData.balconies} onChange={handleInputChange} min="0" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-green focus:ring-1 focus:ring-brand-green outline-none transition-all text-sm font-medium" />
                      </div>
                    </div>

                    <div className="md:col-span-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Short Summary</label>
                      <input 
                        type="text" 
                        name="summary" 
                        value={formData.summary} 
                        onChange={handleInputChange}
                        placeholder="A brief 1-line catchy summary" 
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-green focus:ring-1 focus:ring-brand-green outline-none transition-all text-sm font-medium"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="text-2xl font-bold text-brand-dark mb-6 flex items-center gap-2">
                    <FileText className="w-6 h-6 text-brand-green" /> Details & Media
                  </h2>
                  <div className="space-y-6">
                    <div>
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Detailed Description <span className="text-rose-500">*</span></label>
                      <textarea 
                        name="description" 
                        value={formData.description} 
                        onChange={handleInputChange}
                        rows={5}
                        placeholder="Provide full details about the property..." 
                        className={`w-full px-4 py-3 rounded-xl border ${errors.description ? 'border-rose-500 ring-1 ring-rose-500' : 'border-slate-200'} focus:border-brand-green focus:ring-1 focus:ring-brand-green outline-none transition-all text-sm font-medium resize-none`}
                      />
                      {renderError('description')}
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3 block">Key Features & Amenities</label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                        {['Parking', 'Elevator', 'Generator', 'Security Guard', 'Gym', 'Swimming Pool', 'Servant Quarters', 'Gas Supply', 'CCTV'].map(amenity => (
                          <label key={amenity} className="flex items-center gap-2 cursor-pointer group">
                            <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${formData.amenities.includes(amenity) ? 'bg-brand-green border-brand-green' : 'border-slate-300 group-hover:border-brand-green'}`}>
                              {formData.amenities.includes(amenity) && <Check className="w-3 h-3 text-white" />}
                            </div>
                            <span className="text-sm font-medium text-slate-600">{amenity}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Property Images (Max 10)</label>
                        <div className="border-2 border-dashed border-slate-200 hover:border-brand-green rounded-xl p-8 text-center transition-colors cursor-pointer group bg-slate-50">
                          <Upload className="w-8 h-8 text-slate-400 group-hover:text-brand-green mx-auto mb-3 transition-colors" />
                          <p className="text-sm font-medium text-slate-600 mb-1">Click to upload or drag and drop</p>
                          <p className="text-xs text-slate-400">JPG, PNG or WEBP (Max 5MB each)</p>
                        </div>
                      </div>
                      
                      <div>
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Floor Plan (Optional)</label>
                        <div className="border-2 border-dashed border-slate-200 hover:border-brand-green rounded-xl p-8 text-center transition-colors cursor-pointer group bg-slate-50">
                          <Upload className="w-8 h-8 text-slate-400 group-hover:text-brand-green mx-auto mb-3 transition-colors" />
                          <p className="text-sm font-medium text-slate-600 mb-1">Upload floor plan document</p>
                          <p className="text-xs text-slate-400">PDF, JPG or PNG (Max 5MB)</p>
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Google Maps Link</label>
                      <input 
                        type="text" 
                        name="mapLink" 
                        value={formData.mapLink} 
                        onChange={handleInputChange}
                        placeholder="https://maps.google.com/..." 
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-brand-green focus:ring-1 focus:ring-brand-green outline-none transition-all text-sm font-medium"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Preferred Contact Method</label>
                      <div className="flex gap-4">
                        {['Phone', 'Email', 'WhatsApp'].map(method => (
                          <label key={method} className="flex items-center gap-2 cursor-pointer">
                            <input 
                              type="radio" 
                              name="contactPreference" 
                              value={method}
                              checked={formData.contactPreference === method}
                              onChange={handleInputChange}
                              className="accent-brand-green w-4 h-4"
                            />
                            <span className="text-sm font-medium text-slate-600">{method}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="text-2xl font-bold text-brand-dark mb-6 flex items-center gap-2">
                    <ShieldCheck className="w-6 h-6 text-brand-green" /> Identity Confirmation
                  </h2>
                  <div className="max-w-2xl">
                    <div className="bg-brand-green/5 border border-brand-green/20 rounded-xl p-4 mb-8 flex gap-3">
                      <ShieldCheck className="w-6 h-6 text-brand-green shrink-0 mt-0.5" />
                      <p className="text-sm text-slate-600 leading-relaxed font-medium">
                        To maintain the quality and security of Zarin Real Estate, we require all listers to verify their identity. Your personal information is encrypted and securely stored.
                      </p>
                    </div>

                    <div className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Full Name <span className="text-rose-500">*</span></label>
                          <input 
                            type="text" 
                            name="fullName" 
                            value={formData.fullName} 
                            onChange={handleInputChange}
                            placeholder="As per legal document" 
                            className={`w-full px-4 py-3 rounded-xl border ${errors.fullName ? 'border-rose-500 ring-1 ring-rose-500' : 'border-slate-200'} focus:border-brand-green focus:ring-1 focus:ring-brand-green outline-none transition-all text-sm font-medium`}
                          />
                          {renderError('fullName')}
                        </div>
                        <div>
                          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Phone Number <span className="text-rose-500">*</span></label>
                          <input 
                            type="tel" 
                            name="phone" 
                            value={formData.phone} 
                            onChange={handleInputChange}
                            placeholder="01XXXXXXXXX" 
                            className={`w-full px-4 py-3 rounded-xl border ${errors.phone ? 'border-rose-500 ring-1 ring-rose-500' : 'border-slate-200'} focus:border-brand-green focus:ring-1 focus:ring-brand-green outline-none transition-all text-sm font-medium`}
                          />
                          {renderError('phone')}
                        </div>
                      </div>

                      <div>
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Email Address <span className="text-rose-500">*</span></label>
                        <input 
                          type="email" 
                          name="email" 
                          value={formData.email} 
                          onChange={handleInputChange}
                          placeholder="Your active email" 
                          className={`w-full px-4 py-3 rounded-xl border ${errors.email ? 'border-rose-500 ring-1 ring-rose-500' : 'border-slate-200'} focus:border-brand-green focus:ring-1 focus:ring-brand-green outline-none transition-all text-sm font-medium`}
                        />
                        {renderError('email')}
                      </div>

                      <div>
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Upload NID / Passport Document</label>
                        <div className="border border-slate-200 rounded-xl p-4 flex items-center justify-between bg-slate-50 hover:border-brand-green cursor-pointer transition-colors">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-sm border border-slate-100">
                              <FileText className="w-5 h-5 text-brand-green" />
                            </div>
                            <div>
                              <p className="text-sm font-bold text-slate-700">Identity Document</p>
                              <p className="text-xs font-medium text-slate-500">PDF, JPG or PNG (Max 5MB)</p>
                            </div>
                          </div>
                          <button className="text-sm font-bold text-brand-green hover:bg-brand-green/10 px-3 py-1.5 rounded-lg transition-colors">
                            Select File
                          </button>
                        </div>
                      </div>

                      <div>
                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">I am listed as</label>
                        <div className="flex gap-4">
                          {['Owner/Seller', 'Agent/Broker', 'Developer'].map(role => (
                            <label key={role} className="flex items-center gap-2 cursor-pointer">
                              <input 
                                type="radio" 
                                name="agentSeller" 
                                value={role}
                                checked={formData.agentSeller === role}
                                onChange={handleInputChange}
                                className="accent-brand-green w-4 h-4"
                              />
                              <span className="text-sm font-medium text-slate-600">{role}</span>
                            </label>
                          ))}
                        </div>
                      </div>

                      <div className="pt-4 border-t border-slate-100">
                        <label className="flex items-start gap-3 cursor-pointer group">
                          <div className={`mt-0.5 w-5 h-5 rounded border flex shrink-0 items-center justify-center transition-colors ${formData.termsAccepted ? 'bg-brand-green border-brand-green' : 'border-slate-300 group-hover:border-brand-green'}`}>
                            <input 
                              type="checkbox" 
                              name="termsAccepted"
                              checked={formData.termsAccepted}
                              onChange={(e) => {
                                setFormData(prev => ({...prev, termsAccepted: e.target.checked}));
                                if (e.target.checked && errors.termsAccepted) {
                                  setErrors(prev => {
                                    const newErrors = {...prev};
                                    delete newErrors.termsAccepted;
                                    return newErrors;
                                  });
                                }
                              }}
                              className="hidden" 
                            />
                            {formData.termsAccepted && <Check className="w-3 h-3 text-white" />}
                          </div>
                          <div>
                            <span className="text-sm font-medium text-slate-600 leading-relaxed block">
                              I confirm that I have the right to list this property and agree to Zarin Real Estate&apos;s <Link href="/terms-of-use" className="text-brand-green hover:underline">Terms of Service</Link> and <Link href="/privacy-policy" className="text-brand-green hover:underline">Privacy Policy</Link>.
                            </span>
                            {renderError('termsAccepted')}
                          </div>
                        </label>
                      </div>

                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          {/* Form Footer */}
          <div className="bg-slate-50 p-6 md:p-8 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            {step > 1 ? (
              <button 
                onClick={prevStep}
                className="w-full sm:w-auto px-6 py-3 border border-slate-300 text-slate-600 font-bold rounded-xl hover:bg-slate-100 transition-colors flex items-center justify-center gap-2"
              >
                <ChevronLeft className="w-4 h-4" /> Back
              </button>
            ) : (
              <div></div> // Empty div for spacing
            )}

            {step < 3 ? (
              <button 
                onClick={nextStep}
                className="w-full sm:w-auto bg-[#57bc16] hover:bg-[#489c13] text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2 ml-auto"
              >
                Next Step <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button 
                onClick={submitForm}
                disabled={isSubmitting}
                className="w-full sm:w-auto bg-gradient-to-r from-brand-green to-emerald-500 hover:from-emerald-500 hover:to-brand-green disabled:opacity-70 disabled:cursor-not-allowed text-white px-10 py-3 rounded-xl font-bold transition-all shadow-xl shadow-brand-green/30 active:scale-95 flex items-center justify-center gap-2 ml-auto"
              >
                {isSubmitting ? (
                  <span className="flex items-center gap-2">Processing <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div></span>
                ) : (
                  <span className="flex items-center gap-2">Submit Listing <Check className="w-4 h-4" /></span>
                )}
              </button>
            )}
          </div>
          {errors.submit ? (
            <div className="px-6 md:px-8 pb-6 text-sm font-semibold text-rose-500">
              {errors.submit}
            </div>
          ) : null}
        </div>

      </div>
    </div>
  );
}
