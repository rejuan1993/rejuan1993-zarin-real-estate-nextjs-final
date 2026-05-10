import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { blogPosts, getBlogPost } from "@/data/blog-posts";

type BlogDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    return {
      title: "Blog | Zarin Real Estate",
    };
  }

  return {
    metadataBase: new URL("https://zarinred.com"),
    title: post.seoTitle,
    description: post.metaDescription,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: post.seoTitle,
      description: post.metaDescription,
      type: "article",
      url: `/blog/${post.slug}`,
      images: [
        {
          url: post.image,
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
  };
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) notFound();

  return (
    <main className="pt-[100px] pb-24 min-h-screen bg-slate-50 selection:bg-brand-green selection:text-white">
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <nav className="text-xs font-bold tracking-widest text-slate-400 uppercase mb-6 flex items-center gap-2" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-brand-green transition-colors">HOME</Link>
          <span>&rsaquo;</span>
          <Link href="/blog" className="hover:text-brand-green transition-colors">BLOG</Link>
          <span>&rsaquo;</span>
          <span className="text-brand-green text-opacity-80">GUIDE</span>
        </nav>

        <header className="mb-10">
          <Link href="/blog" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brand-green hover:text-emerald-700 mb-6">
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>
          <div className="flex items-center gap-3 text-xs font-bold tracking-widest uppercase mb-5">
            <span className="text-brand-green">{post.category}</span>
            <span className="text-slate-300">&bull;</span>
            <time className="text-slate-400">{post.date}</time>
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-brand-dark tracking-tight leading-[0.95] mb-6">
            {post.title}
          </h1>
          <p className="text-lg md:text-xl text-slate-500 font-medium leading-relaxed">
            {post.metaDescription}
          </p>
        </header>

        <div className="relative h-[320px] md:h-[460px] rounded-3xl overflow-hidden shadow-xl mb-12 bg-slate-200">
          <Image src={post.image} alt={post.title} fill priority sizes="(max-width: 768px) 100vw, 900px" className="object-cover" />
        </div>

        <section className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-slate-100 mb-8">
          <p className="text-slate-600 text-lg font-medium leading-8">{post.intro}</p>
        </section>

        <div className="space-y-8">
          {post.sections.map((section) => (
            <section key={section.heading} className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-slate-100">
              <h2 className="text-2xl md:text-3xl font-black text-brand-dark tracking-tight mb-5">{section.heading}</h2>
              <div className="space-y-5">
                {section.body.map((paragraph) => (
                  <p key={paragraph} className="text-slate-600 font-medium leading-8">{paragraph}</p>
                ))}
              </div>
              {section.subheading ? (
                <h3 className="text-lg font-black text-brand-dark mt-7 mb-3">{section.subheading}</h3>
              ) : null}
              {section.bullets ? (
                <ul className="mt-5 space-y-3">
                  {section.bullets.map((bullet) => (
                    <li key={bullet} className="flex gap-3 text-slate-600 font-semibold leading-7">
                      <span className="mt-2 h-2 w-2 rounded-full bg-brand-green shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>

        <section className="bg-[#0f172a] rounded-3xl p-6 md:p-10 shadow-xl my-8 text-white">
          <p className="text-[#bdfa4b] text-[10px] font-black uppercase tracking-widest mb-3">Talk to Zarin</p>
          <h2 className="text-2xl md:text-3xl font-black tracking-tight mb-4">Need help choosing a property?</h2>
          <p className="text-slate-300 font-medium leading-7 mb-6">
            Share your preferred location, budget, and timeline. Our team will help you compare suitable Zarin projects in Savar and nearby Dhaka areas.
          </p>
          <Link href="/contact" className="inline-flex items-center gap-2 bg-[#bdfa4b] text-[#111f03] px-6 py-4 rounded-xl font-black uppercase tracking-wider text-xs hover:bg-white transition-colors">
            Contact Zarin <ArrowRight className="w-4 h-4" />
          </Link>
        </section>

        <section className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-slate-100">
          <h2 className="text-2xl md:text-3xl font-black text-brand-dark tracking-tight mb-6">FAQ</h2>
          <div className="space-y-5">
            {post.faqs.map((faq) => (
              <div key={faq.question} className="border-b border-slate-100 pb-5 last:border-0 last:pb-0">
                <h3 className="text-lg font-black text-brand-dark mb-2">{faq.question}</h3>
                <p className="text-slate-600 font-medium leading-7">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <h2 className="sr-only">Conclusion</h2>
          <p className="text-slate-600 text-lg font-medium leading-8 bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-slate-100">
            {post.conclusion}
          </p>
        </section>
      </article>
    </main>
  );
}
