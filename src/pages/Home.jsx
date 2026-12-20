import { Link } from "react-router-dom";
import { Search, MapPin, ArrowRight, CheckCircle2, Star, Building2, Users, Target, GraduationCap, BriefcaseBusiness, Landmark, Wallet, ShieldCheck, TrendingUp, Smartphone, Quote } from "lucide-react";
import { company, services, processSteps, industries, testimonials } from "../data/company";
import { jobs } from "../data/jobs";
import JobCard from "../components/jobs/JobCard";

const iconMap = { Users, Target, GraduationCap, BriefcaseBusiness, Landmark, Wallet, ShieldCheck, TrendingUp, Smartphone, Building2 };

export default function Home() {
  const featured = jobs.filter((j) => j.featured).slice(0, 4);

  return (
    <div>
      {/* HERO */}
      <section className="relative overflow-hidden bg-navy-950 text-white">
        <div className="hero-grid absolute inset-0" />
        <div className="absolute -top-24 right-0 h-[500px] w-[500px] rounded-full bg-brand-600/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />
        <div className="container-page relative grid items-center gap-12 py-16 md:py-20 lg:grid-cols-2 lg:gap-8 lg:py-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold tracking-wide text-brand-100">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Trusted BFSI Recruitment Partner
            </p>
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Hire the right talent.{" "}
              <span className="text-brand-400">Build great teams.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              MaxHire connects leading banks, NBFCs, and financial institutions with skilled professionals.
              From entry-level to executive leadership — we deliver talent that performs.
            </p>

            {/* Search bar */}
            <form
              className="mt-10 flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/95 p-2 shadow-2xl shadow-black/20 backdrop-blur sm:flex-row"
              onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                const q = fd.get("q") || "";
                const loc = fd.get("location") || "";
                window.location.href = `/jobs?q=${encodeURIComponent(q)}&location=${encodeURIComponent(loc)}`;
              }}
            >
              <label className="flex flex-1 items-center gap-3 rounded-xl px-4 py-3">
                <Search size={20} className="shrink-0 text-slate-400" />
                <input
                  name="q"
                  type="text"
                  placeholder="Job title, skill, or keyword"
                  className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-none"
                />
              </label>
              <div className="hidden w-px bg-slate-200 sm:block" />
              <label className="flex flex-1 items-center gap-3 rounded-xl px-4 py-3">
                <MapPin size={20} className="shrink-0 text-slate-400" />
                <input
                  name="location"
                  type="text"
                  placeholder="City or location"
                  className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-none"
                />
              </label>
              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-xl bg-brand-600 px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700"
              >
                Search Jobs
              </button>
            </form>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-400">
              <span className="text-slate-500">Popular:</span>
              {["Branch Manager", "Relationship Manager", "Credit Analyst", "HRBP"].map((t) => (
                <Link key={t} to={`/jobs?q=${encodeURIComponent(t)}`} className="text-slate-300 underline decoration-white/20 underline-offset-4 hover:text-white">
                  {t}
                </Link>
              ))}
            </div>
          </div>

          {/* Hero right card */}
          <div className="relative mx-auto w-full max-w-lg lg:mx-0 lg:ml-auto">
            <div className="rounded-3xl border border-white/10 bg-white/[0.06] p-6 backdrop-blur-sm sm:p-8">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-400">Why MaxHire</p>
                  <p className="mt-1 font-display text-2xl font-bold text-white">Recruitment that matters</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
                  <CheckCircle2 size={24} />
                </div>
              </div>
              <ul className="mt-8 space-y-5">
                {[
                  "Deep BFSI domain expertise & workforce mapping",
                  "Data-driven sourcing with fast turnaround",
                  "End-to-end hiring from sourcing to joining",
                  "Empathy-led candidate engagement & support",
                ].map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-6 text-slate-300">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/10 pt-6">
                {company.stats.slice(0, 2).map((s) => (
                  <div key={s.label}>
                    <p className="font-display text-2xl font-extrabold text-white">{s.value}</p>
                    <p className="mt-1 text-xs text-slate-400">{s.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="absolute -bottom-4 -left-4 hidden rounded-2xl bg-brand-600 px-5 py-4 shadow-xl sm:block">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {["A", "R", "P", "S"].map((l, i) => (
                    <span key={i} className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-brand-600 bg-navy-800 text-[10px] font-bold text-white">
                      {l}
                    </span>
                  ))}
                </div>
                <p className="text-xs font-medium text-blue-100">500+ placed</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="border-b border-slate-200 bg-white">
        <div className="container-page grid grid-cols-2 gap-6 py-10 md:grid-cols-4">
          {company.stats.map((s) => (
            <div key={s.label} className="text-center md:text-left">
              <p className="font-display text-3xl font-extrabold text-navy-900">{s.value}</p>
              <p className="mt-1 text-sm text-slate-500">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES */}
      <section className="section-pad bg-slate-50">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">What we do</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              End-to-end hiring solutions for BFSI
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              We combine domain knowledge, a strong talent network, and an empathy-driven approach to deliver recruitment that truly works.
            </p>
          </div>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {services.map((s) => {
              const Icon = iconMap[s.icon] || BriefcaseBusiness;
              return (
                <div key={s.id} className="group rounded-2xl border border-slate-200 bg-white p-7 transition-all hover:-translate-y-0.5 hover:shadow-lg">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-slate-900">{s.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{s.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="section-pad bg-white">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">Industries we serve</p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
                Focused expertise in Banking &amp; Finance
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                We understand the BFSI ecosystem inside-out — from retail banking to fintech — so we can match the right talent to the right role.
              </p>
            </div>
            <Link to="/jobs" className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">
              Explore roles <ArrowRight size={16} />
            </Link>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind) => {
              const Icon = iconMap[ind.icon] || Building2;
              const count = jobs.filter((j) => j.category === ind.name).length;
              return (
                <Link
                  key={ind.name}
                  to={`/jobs?category=${encodeURIComponent(ind.name)}`}
                  className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-all hover:border-brand-200 hover:shadow-md"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-navy-800 group-hover:bg-brand-50 group-hover:text-brand-600">
                    <Icon size={22} />
                  </div>
                  <div>
                    <p className="font-display font-bold text-slate-900">{ind.name}</p>
                    <p className="mt-0.5 text-sm text-slate-500">{count} open position{count !== 1 ? "s" : ""}</p>
                  </div>
                  <ArrowRight size={18} className="ml-auto text-slate-300 transition-transform group-hover:translate-x-1 group-hover:text-brand-600" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED JOBS */}
      <section className="section-pad bg-slate-50">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">Featured opportunities</p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
                Latest jobs in BFSI
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
                Explore handpicked roles from trusted banks and financial institutions across India.
              </p>
            </div>
            <Link to="/jobs" className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-3 text-sm font-semibold text-white hover:bg-navy-800">
              View all jobs <ArrowRight size={16} />
            </Link>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {featured.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="section-pad bg-white">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">How it works</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              A simple, transparent hiring process
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Our structured approach ensures the right fit for both organizations and candidates.
            </p>
          </div>
          <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
            {processSteps.map((p, idx) => (
              <div key={p.step} className="relative">
                <div className="flex items-center gap-4">
                  <span className="font-display text-4xl font-extrabold text-brand-100">{p.step}</span>
                  {idx < processSteps.length - 1 && (
                    <div className="hidden h-px flex-1 bg-slate-200 xl:block" />
                  )}
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-900">{p.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section-pad bg-navy-950 text-white">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-400">Testimonials</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Trusted by employers and candidates
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-300">
              We believe in relationships built on trust, empathy, and results.
            </p>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {testimonials.map((t) => (
              <div key={t.id} className="rounded-2xl border border-white/10 bg-white/[0.04] p-7">
                <Quote size={28} className="text-brand-400/60" />
                <p className="mt-4 text-sm leading-7 text-slate-300">“{t.quote}”</p>
                <div className="mt-6 flex items-center gap-1 text-amber-400">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
                <div className="mt-4 border-t border-white/10 pt-4">
                  <p className="font-semibold text-white">{t.name}</p>
                  <p className="mt-1 text-xs text-slate-400">{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-pad bg-white">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-3xl bg-brand-600 px-8 py-12 text-white md:px-14 md:py-16">
            <div className="absolute -right-10 -top-10 h-56 w-56 rounded-full bg-white/10" />
            <div className="absolute -bottom-16 left-1/3 h-56 w-56 rounded-full bg-navy-950/10" />
            <div className="relative grid items-center gap-8 lg:grid-cols-2">
              <div>
                <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Ready to find your next opportunity?
                </h2>
                <p className="mt-4 max-w-lg text-base leading-7 text-blue-100">
                  Whether you're a candidate looking for the right role or an employer seeking top BFSI talent — MaxHire is here to help.
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row lg:justify-end">
                <Link
                  to="/register"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-semibold text-brand-700 transition-colors hover:bg-blue-50"
                >
                  I'm a Candidate <ArrowRight size={16} />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-transparent px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Hire Talent
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
