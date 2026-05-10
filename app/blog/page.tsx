import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { blogPosts } from "@/data/blog-posts";

export default function BlogPage() {
  return (
    <main className="pt-[100px] pb-24 min-h-screen bg-slate-50 selection:bg-brand-green selection:text-white">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="text-xs font-bold tracking-widest text-slate-400 uppercase mb-4 flex items-center gap-2">
          <Link href="/" className="hover:text-brand-green transition-colors">HOME</Link>
          <span>&rsaquo;</span>
          <span className="text-brand-green text-opacity-80">BLOG</span>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 border-b border-slate-200 pb-8 mb-10">
          <div>
            <p className="text-brand-green text-[10px] font-bold tracking-widest uppercase mb-2">MARKET NOTES</p>
            <h1 className="text-4xl md:text-6xl font-black text-brand-dark tracking-tight">Latest From Our Blog</h1>
          </div>
          <p className="text-slate-500 font-medium max-w-md italic">
            Buyer guidance, project insights, and legal-finance notes for better property decisions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article key={post.title} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all border border-slate-100 group flex flex-col">
              <Link href={`/blog/${post.slug}`} className="relative h-56 overflow-hidden block">
                <Image src={post.image} alt={post.title} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-700" />
              </Link>
              <div className="p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-3 text-xs font-bold tracking-widest uppercase mb-4">
                  <span className="text-brand-green">{post.category}</span>
                  <span className="text-slate-300">&bull;</span>
                  <span className="text-slate-400">{post.date}</span>
                </div>
                <Link href={`/blog/${post.slug}`}>
                  <h2 className="text-xl font-extrabold text-brand-dark mb-3 leading-tight group-hover:text-brand-green transition-colors">{post.title}</h2>
                </Link>
                <p className="text-slate-500 text-sm mb-6 flex-1 font-medium leading-relaxed">{post.description}</p>
                <Link href={`/blog/${post.slug}`} className="mt-auto pt-4 border-t border-slate-50 text-brand-dark font-bold text-sm flex items-center gap-2 group-hover:text-brand-green transition-colors uppercase tracking-wider">
                  Read Full Guide <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
