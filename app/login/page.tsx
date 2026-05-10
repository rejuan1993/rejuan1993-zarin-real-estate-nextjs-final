'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronRight, Layout, Briefcase } from 'lucide-react';

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col items-center justify-center p-4">
      {/* Logo */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-12 flex items-center gap-3"
      >
        <div className="relative h-12 w-12 overflow-hidden rounded-xl shadow-lg shadow-brand-green/15 ring-1 ring-slate-200">
          <Image
            src="/zarin-logo.png"
            alt="Zarin logo"
            fill
            sizes="48px"
            className="object-cover"
            priority
          />
        </div>
        <span className="text-3xl font-bold text-slate-900 tracking-tight">Zarin</span>
      </motion.div>

      {/* Login Card */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-[560px] w-full bg-white rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.04)] border border-slate-100 p-8 md:p-16 text-center"
      >
        <p className="text-[#a3e635] text-[10px] font-bold tracking-[0.2em] uppercase mb-4">THE ARCHITECTURAL CURATOR</p>
        <h1 className="text-[40px] font-black text-slate-900 mb-4 tracking-tight">Welcome Back</h1>
        <p className="text-slate-400 font-medium mb-12">Select your account type to access your dashboard.</p>

        <div className="space-y-4 mb-12 text-left">
          {/* Seller Option */}
          <Link href="/dashboard" className="flex items-center gap-6 p-6 rounded-2xl bg-[#f8fafc] border border-slate-100/50 hover:bg-white hover:border-[#bdfa4b] hover:shadow-lg transition-all group">
            <div className="w-14 h-14 bg-[#ecfccb] rounded-xl flex items-center justify-center text-[#65a30d]">
              <Layout className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-slate-900 leading-tight">Login as a Seller</h3>
              <p className="text-sm text-slate-400 font-medium">List properties and manage sales</p>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-[#65a30d] transition-colors" />
          </Link>

          {/* Agent Option */}
          <Link href="/dashboard" className="flex items-center gap-6 p-6 rounded-2xl bg-[#f8fafc] border border-slate-100/50 hover:bg-white hover:border-[#bdfa4b] hover:shadow-lg transition-all group">
            <div className="w-14 h-14 bg-[#bdfa4b] rounded-xl flex items-center justify-center text-[#3f6212]">
              <Briefcase className="w-6 h-6" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-slate-900 leading-tight">Login as an Agent</h3>
              <p className="text-sm text-slate-400 font-medium">Access tools and lead management</p>
            </div>
            <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-[#3f6212] transition-colors" />
          </Link>
        </div>

        <p className="text-slate-500 font-medium">
          Don&apos;t have an account? <Link href="/contact" className="text-[#65a30d] font-bold hover:underline underline-offset-4">Join the collective</Link>
        </p>
      </motion.div>

      {/* Footer Links */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-16 flex items-center gap-8 text-[10px] font-bold tracking-widest text-slate-400 uppercase"
      >
        <Link href="/privacy-policy" className="hover:text-slate-600 transition-colors">PRIVACY POLICY</Link>
        <Link href="/terms-of-use" className="hover:text-slate-600 transition-colors">TERMS OF SERVICE</Link>
        <Link href="/contact" className="hover:text-slate-600 transition-colors">SUPPORT</Link>
      </motion.div>
    </div>
  );
}
