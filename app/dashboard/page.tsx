'use client';

import { 
   LayoutDashboard, 
   Building, 
   Users, 
   Settings, 
   LogOut, 
   Bell, 
   Search,
   Plus,
   ArrowUpRight,
   TrendingUp
} from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row pt-[70px]">
      
      {/* Sidebar - Desktop */}
      <aside className="w-full md:w-64 bg-[#072e04] border-r border-white/5 flex-shrink-0 hidden md:flex flex-col text-white sticky top-[70px] h-[calc(100vh-70px)]">
         <div className="p-8 pb-4">
            <p className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400 mb-6">MAIN MENU</p>
            <nav className="space-y-2">
               <a href="#overview" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-brand-green/20 text-brand-green font-bold text-sm">
                  <LayoutDashboard className="w-4 h-4" /> Overview
               </a>
               <a href="#listings" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-300 hover:text-white hover:bg-white/5 font-medium text-sm transition-colors">
                  <Building className="w-4 h-4" /> My Listings
               </a>
               <a href="#clients" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-300 hover:text-white hover:bg-white/5 font-medium text-sm transition-colors">
                  <Users className="w-4 h-4" /> Clients
               </a>
            </nav>
         </div>

         <div className="mt-auto p-8 border-t border-white/10">
            <nav className="space-y-2">
               <a href="#settings" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-300 hover:text-white hover:bg-white/5 font-medium text-sm transition-colors">
                  <Settings className="w-4 h-4" /> Settings
               </a>
               <Link href="/" className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-300 hover:text-rose-400 hover:bg-rose-500/10 font-medium text-sm transition-colors">
                  <LogOut className="w-4 h-4" /> Exit Portal
               </Link>
            </nav>
         </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-x-hidden p-6 md:p-10">
         
         {/* Top Actions */}
         <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
            <div>
               <h1 className="text-3xl font-black text-brand-dark tracking-tight mb-1">Welcome back, Agent.</h1>
               <p className="text-slate-500 font-medium text-sm">Here is what&apos;s happening with your portfolio today.</p>
            </div>
            <div className="flex items-center gap-4 hidden md:flex">
               <button className="w-10 h-10 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:text-brand-dark transition-colors shadow-sm relative">
                  <Bell className="w-4 h-4" />
                  <span className="w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-white absolute top-0 right-0"></span>
               </button>
               <Link href="/add-listing" className="bg-[#57bc16] hover:bg-[#489c13] text-white px-5 py-2.5 rounded-lg flex items-center gap-2 font-bold transition-all shadow-md active:scale-95 text-xs uppercase tracking-widest pl-3">
                  <Plus className="w-4 h-4" /> Add Property
               </Link>
            </div>
         </div>

         {/* Stats Cards */}
         <div id="overview" className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 scroll-mt-24">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 relative overflow-hidden">
               <div className="absolute top-0 right-0 p-6 opacity-5"><Building className="w-16 h-16"/></div>
               <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Total Listings</p>
               <h3 className="text-3xl font-black text-brand-dark mb-4">24</h3>
               <div className="flex items-center gap-2 text-xs font-bold">
                  <span className="text-emerald-500 flex items-center"><ArrowUpRight className="w-3 h-3 mr-0.5" /> 12%</span>
                  <span className="text-slate-400">vs last month</span>
               </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 relative overflow-hidden">
               <div className="absolute top-0 right-0 p-6 opacity-5"><TrendingUp className="w-16 h-16"/></div>
               <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Active Inquiries</p>
               <h3 className="text-3xl font-black text-brand-dark mb-4">86</h3>
               <div className="flex items-center gap-2 text-xs font-bold">
                  <span className="text-emerald-500 flex items-center"><ArrowUpRight className="w-3 h-3 mr-0.5" /> 4%</span>
                  <span className="text-slate-400">vs last month</span>
               </div>
            </div>
            <div className="bg-[#072e04] p-6 rounded-2xl shadow-lg relative overflow-hidden text-white">
               <div className="absolute top-0 right-0 w-32 h-32 bg-brand-green/20 blur-[30px] rounded-full pointer-events-none"></div>
               <p className="text-xs font-bold text-slate-300 uppercase tracking-widest mb-2">Portfolio Value</p>
               <h3 className="text-3xl font-black text-white mb-4">$84.2M</h3>
               <div className="flex items-center gap-2 text-xs font-bold text-brand-green">
                  <span>Updated just now</span>
               </div>
            </div>
         </div>

         {/* Recent Activity Table Space */}
         <div id="listings" className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden scroll-mt-24">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
               <h3 className="font-bold text-brand-dark uppercase tracking-widest text-xs">Recent Performance</h3>
               <Link href="/properties" className="text-brand-green text-xs font-bold uppercase tracking-widest hover:text-emerald-700">View All</Link>
            </div>
            <div className="p-10 text-center flex flex-col items-center justify-center">
               <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center text-slate-300 mb-4">
                  <Search className="w-6 h-6" />
               </div>
               <h4 className="text-lg font-bold text-slate-600 mb-2">No recent activity</h4>
               <p className="text-sm font-medium text-slate-400 max-w-sm">Data will populate here once transactions begin accumulating on your active listings.</p>
            </div>
         </div>

         <div id="clients" className="sr-only">Clients section anchor</div>
         <div id="settings" className="sr-only">Settings section anchor</div>

      </main>
    </div>
  );
}
