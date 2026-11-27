import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, MessageCircle } from "lucide-react";
import { CASE_STUDIES, getWhatsAppUrl } from "@/data/agencyData";
import { Navbar } from "@/components/layout/Navbar";

export function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = CASE_STUDIES.find((item) => item.slug === slug);

  if (!study) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[#F7F7F7] text-[#212121]">
      <Navbar />
      <main className="mx-auto max-w-4xl px-6 pt-32 pb-24">
        <Link
          href="/#work"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#6B6B6B] hover:text-[#212121] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>

        <div className="mt-8">
          <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-[#6B6B6B]">
            <span>{study.category}</span>
            <span>•</span>
            <span>{study.year}</span>
          </div>

          <h1 className="mt-4 text-3xl sm:text-5xl font-semibold tracking-tight text-[#212121]">
            {study.title}
          </h1>

          <p className="mt-5 text-lg text-[#6B6B6B] leading-relaxed">{study.summary}</p>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-[#212121]/10 bg-white">
          <img
            src={study.image}
            alt={study.title}
            className="w-full aspect-[16/9] object-cover"
          />
        </div>

        <div className="mt-8 grid grid-cols-3 gap-4 rounded-2xl border border-[#212121]/10 bg-white p-6">
          {study.metrics.map((metric) => (
            <div key={metric.label} className="text-center">
              <p className="text-2xl sm:text-4xl font-semibold text-[#212121]">
                {metric.value}
              </p>
              <p className="mt-1 text-xs font-mono uppercase tracking-wider text-[#6B6B6B]">
                {metric.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 space-y-6">
          <div className="rounded-2xl border border-[#212121]/10 bg-white p-7">
            <p className="text-xs font-mono uppercase tracking-widest text-[#6B6B6B]">
              01 / The Challenge
            </p>
            <p className="mt-3 text-base text-[#212121]/80 leading-relaxed">{study.problem}</p>
          </div>

          <div className="rounded-2xl border border-[#212121]/10 bg-white p-7">
            <p className="text-xs font-mono uppercase tracking-widest text-[#6B6B6B]">
              02 / What VectraIt Built
            </p>
            <p className="mt-3 text-base text-[#212121]/80 leading-relaxed">{study.action}</p>
            <ul className="mt-5 space-y-2.5">
              {study.liveHighlights.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-sm text-[#212121]">
                  <CheckCircle2 className="h-4 w-4 text-[#4D65FF] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#212121]/10 bg-white p-7">
            <p className="text-xs font-mono uppercase tracking-widest text-[#6B6B6B]">
              03 / Business Result
            </p>
            <p className="mt-3 text-base text-[#212121]/80 leading-relaxed">{study.result}</p>
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#212121] p-8 text-white">
          <div>
            <h2 className="text-2xl font-semibold text-white">
              Want results like this for your brand?
            </h2>
            <p className="mt-1 text-sm text-white/75">
              Launch a single page in 3 days (₹4,999) or 5 pages in 5 days (₹9,999).
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={getWhatsAppUrl(
                `Hi VectraIt! I saw the ${study.title} case study and want to build something similar.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#F7F7F7] px-6 py-3 text-sm font-medium text-[#212121] hover:bg-[#4D65FF] hover:text-white transition"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
            <Link
              href="/#contact"
              className="inline-flex items-center rounded-full border border-white/25 px-6 py-3 text-sm font-medium text-white hover:bg-white/10 transition"
            >
              Send Brief
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
