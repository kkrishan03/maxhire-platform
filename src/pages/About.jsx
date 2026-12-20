import { CheckCircle2, Target, Eye, HeartHandshake, Users, TrendingUp, Award, Building2 } from "lucide-react";
import { company, services, processSteps } from "../data/company";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-navy-950 text-white">
        <div className="container-page py-16 md:py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-400">About MaxHire</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
            Your trusted partner in BFSI talent acquisition.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            {company.description}
          </p>
        </div>
      </section>

      {/* Story / mission */}
      <section className="section-pad bg-white">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">Who we are</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
              Built on domain expertise and empathy.
            </h2>
            <p className="mt-5 text-base leading-8 text-slate-600">
              Max Hire Consultants Pvt. Ltd. was founded under the aegis of <span className="font-semibold text-slate-800">Mr. Mukesh Jangid</span>, an experienced banking recruitment professional and accomplished mentor. With deep roots in the BFSI ecosystem, we understand the unique hiring needs of banks, NBFCs, and financial institutions.
            </p>
            <p className="mt-4 text-base leading-8 text-slate-600">
              We believe recruitment is more than filling positions — it’s about aligning talent aspirations with organizational goals. That’s why we work with empathy, stay close to our candidates, and deliver hires that perform.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-6">
              <div className="rounded-2xl bg-slate-50 p-5">
                <p className="font-display text-2xl font-extrabold text-navy-900">{company.established}</p>
                <p className="mt-1 text-sm text-slate-500">Established</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-5">
                <p className="font-display text-2xl font-extrabold text-navy-900">BFSI</p>
                <p className="mt-1 text-sm text-slate-500">Core Domain Focus</p>
              </div>
            </div>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              { icon: Target, title: "Our Mission", text: "To connect the right talent with the right opportunity, creating value for both candidates and organizations." },
              { icon: Eye, title: "Our Vision", text: "To be the most trusted BFSI recruitment partner in India, known for quality, speed, and empathy." },
              { icon: HeartHandshake, title: "Our Values", text: "Empathy, integrity, commitment, and excellence guide every placement we make." },
              { icon: Award, title: "Our Promise", text: "Quality shortlists, transparent process, and end-to-end support from sourcing to joining." },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                  <item.icon size={22} />
                </div>
                <h3 className="mt-4 font-display font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What makes us different */}
      <section className="section-pad bg-slate-50">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">Why choose MaxHire</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">What sets us apart</h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              { icon: Building2, title: "Deep BFSI Knowledge", text: "Our team is backed by banking professionals with thorough knowledge of the banking ecosystem, roles, and organizational structures." },
              { icon: Users, title: "Data-Driven Recruitment", text: "We maintain a strong talent database and use a structured sourcing process to deliver quality profiles within timelines." },
              { icon: TrendingUp, title: "End-to-End Ownership", text: "From requirement understanding to candidate joining and settling-in — we stay involved at every step of the hiring journey." },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-slate-200 bg-white p-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-white">
                  <item.icon size={22} />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-pad bg-white">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">Our process</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">How we deliver the right hire</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {processSteps.map((p) => (
              <div key={p.step} className="rounded-2xl border border-slate-200 p-6">
                <span className="font-display text-3xl font-extrabold text-brand-200">{p.step}</span>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-900">{p.title}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-600">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership / Company details */}
      <section className="section-pad bg-slate-50">
        <div className="container-page grid gap-10 lg:grid-cols-2 lg:items-center">
          <div className="rounded-3xl bg-navy-950 p-8 text-white md:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-400">Leadership</p>
            <h2 className="mt-4 font-display text-3xl font-extrabold">Led by industry experience.</h2>
            <p className="mt-5 text-base leading-8 text-slate-300">
              MaxHire is led by <span className="font-semibold text-white">{company.director}</span>, an experienced banking recruitment professional and accomplished mentor. His hands-on understanding of BFSI hiring enables MaxHire to deliver accurate, high-quality talent solutions.
            </p>
            <div className="mt-8 space-y-3 text-sm text-slate-300">
              <div className="flex gap-3"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-400" /><span>Banking recruitment expertise</span></div>
              <div className="flex gap-3"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-400" /><span>Strong industry network across India</span></div>
              <div className="flex gap-3"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-400" /><span>Mentorship-driven candidate support</span></div>
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">Company details</p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy-900">Max Hire Consultants Pvt. Ltd.</h2>
            <dl className="mt-8 space-y-5">
              {[
                { label: "Legal Name", value: company.legalName },
                { label: "CIN", value: company.cin },
                { label: "Established", value: company.established },
                { label: "Directors", value: company.directors },
                { label: "Location", value: company.location },
                { label: "Focus", value: "BFSI Recruitment, HR Consulting, Training & Counseling" },
              ].map((row) => (
                <div key={row.label} className="flex gap-4 border-b border-slate-200 pb-4 last:border-0">
                  <dt className="w-32 shrink-0 text-sm font-medium text-slate-500">{row.label}</dt>
                  <dd className="text-sm text-slate-800">{row.value}</dd>
                </div>
              ))}
            </dl>
            <Link to="/contact" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-700">
              Work with us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
