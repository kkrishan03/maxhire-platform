import { useParams, Link } from "react-router-dom";
import { MapPin, Briefcase, Clock, IndianRupee, Building2, ArrowLeft, CheckCircle2, Share2, Bookmark, GraduationCap, Users } from "lucide-react";
import { jobs } from "../data/jobs";
import { timeAgo, formatDate } from "../utils/format";
import JobCard from "../components/jobs/JobCard";
import { useState } from "react";

export default function JobDetails() {
  const { id } = useParams();
  const job = jobs.find((j) => j.id === id);
  const [applied, setApplied] = useState(() => {
    try { return JSON.parse(localStorage.getItem("maxhire_applied") || "[]").includes(id); } catch { return false; }
  });
  const [saved, setSaved] = useState(() => {
    try { return JSON.parse(localStorage.getItem("maxhire_saved") || "[]").includes(id); } catch { return false; }
  });

  if (!job) {
    return (
      <div className="container-page py-24 text-center">
        <h1 className="font-display text-2xl font-bold text-slate-900">Job not found</h1>
        <p className="mt-2 text-slate-600">The role you’re looking for may have been removed.</p>
        <Link to="/jobs" className="mt-6 inline-flex items-center gap-2 rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white">Browse jobs</Link>
      </div>
    );
  }

  const related = jobs.filter((j) => j.category === job.category && j.id !== job.id).slice(0, 2);

  const handleApply = () => {
    const key = "maxhire_applied";
    const list = JSON.parse(localStorage.getItem(key) || "[]");
    if (!list.includes(id)) { list.push(id); localStorage.setItem(key, JSON.stringify(list)); }
    const appsKey = "maxhire_applications";
    const apps = JSON.parse(localStorage.getItem(appsKey) || "[]");
    if (!apps.find((a) => a.jobId === id)) {
      apps.unshift({ jobId: id, title: job.title, company: job.company, location: job.location, appliedAt: new Date().toISOString().slice(0,10), status: "Application Submitted" });
      localStorage.setItem(appsKey, JSON.stringify(apps));
    }
    setApplied(true);
  };

  const toggleSave = () => {
    const key = "maxhire_saved";
    const list = JSON.parse(localStorage.getItem(key) || "[]");
    const next = list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
    localStorage.setItem(key, JSON.stringify(next));
    setSaved(next.includes(id));
  };

  const handleShare = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try { await navigator.share({ title: job.title, text: `${job.title} at ${job.company}`, url }); } catch { /* ignore */ }
    } else {
      await navigator.clipboard?.writeText(url);
      alert("Job link copied to clipboard.");
    }
  };

  return (
    <div className="bg-slate-50">
      <div className="border-b border-slate-200 bg-white">
        <div className="container-page py-8 md:py-10">
          <Link to="/jobs" className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-brand-600">
            <ArrowLeft size={16} /> Back to jobs
          </Link>

          <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex items-start gap-4 sm:gap-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-navy-900 font-display text-lg font-bold text-white">
                {job.company.split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase()}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">{job.category}</span>
                  {job.featured && <span className="inline-flex rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">Featured</span>}
                </div>
                <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">{job.title}</h1>
                <p className="mt-2 text-base text-slate-600">{job.company}</p>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-500">
                  <span className="inline-flex items-center gap-1.5"><MapPin size={16} className="text-slate-400" />{job.location}</span>
                  <span className="inline-flex items-center gap-1.5"><Briefcase size={16} className="text-slate-400" />{job.experience}</span>
                  <span className="inline-flex items-center gap-1.5"><IndianRupee size={16} className="text-slate-400" />{job.salary}</span>
                  <span className="inline-flex items-center gap-1.5"><Clock size={16} className="text-slate-400" />Posted {timeAgo(job.postedAt)}</span>
                </div>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-3">
              <button onClick={toggleSave} className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border ${saved ? "border-brand-200 bg-brand-50 text-brand-600" : "border-slate-200 bg-white text-slate-500 hover:bg-slate-50"}`} aria-label="Save job">
                <Bookmark size={18} fill={saved ? "currentColor" : "none"} />
              </button>
              <button onClick={handleShare} className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 hover:bg-slate-50" aria-label="Share job">
                <Share2 size={18} />
              </button>
              <button
                onClick={handleApply}
                disabled={applied}
                className={`inline-flex items-center justify-center rounded-xl px-7 py-3 text-sm font-semibold text-white transition-colors ${applied ? "bg-emerald-600 cursor-default" : "bg-brand-600 hover:bg-brand-700"}`}
              >
                {applied ? "Applied ✓" : "Apply Now"}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container-page py-10">
        <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
              <h2 className="font-display text-xl font-bold text-slate-900">Job Description</h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">{job.description}</p>

              <h3 className="mt-8 font-display text-lg font-bold text-slate-900">Responsibilities</h3>
              <ul className="mt-4 space-y-3">
                {job.responsibilities.map((r) => (
                  <li key={r} className="flex gap-3 text-sm leading-7 text-slate-600">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-500" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>

              <h3 className="mt-8 font-display text-lg font-bold text-slate-900">Requirements</h3>
              <ul className="mt-4 space-y-3">
                {job.requirements.map((r) => (
                  <li key={r} className="flex gap-3 text-sm leading-7 text-slate-600">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-brand-500" />
                    <span>{r}</span>
                  </li>
                ))}
              </ul>

              <h3 className="mt-8 font-display text-lg font-bold text-slate-900">Benefits</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {job.benefits.map((b) => (
                  <span key={b} className="rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-700">{b}</span>
                ))}
              </div>
            </div>

            {related.length > 0 && (
              <div>
                <h2 className="font-display text-xl font-bold text-slate-900">Similar jobs</h2>
                <div className="mt-5 grid gap-5 md:grid-cols-2">
                  {related.map((r) => <JobCard key={r.id} job={r} compact />)}
                </div>
              </div>
            )}
          </div>

          <aside className="space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="font-display text-base font-bold text-slate-900">Job Overview</h3>
              <dl className="mt-5 space-y-4">
                {[
                  { icon: IndianRupee, label: "Salary", value: job.salary },
                  { icon: Briefcase, label: "Experience", value: job.experience },
                  { icon: Building2, label: "Job Type", value: job.type },
                  { icon: Users, label: "Work Mode", value: job.workMode },
                  { icon: MapPin, label: "Location", value: job.location },
                  { icon: Clock, label: "Posted On", value: formatDate(job.postedAt) },
                  { icon: GraduationCap, label: "Category", value: job.category },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                      <Icon size={17} />
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">{label}</dt>
                      <dd className="mt-0.5 text-sm font-medium text-slate-800">{value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
              <button
                onClick={handleApply}
                disabled={applied}
                className={`mt-6 inline-flex w-full items-center justify-center rounded-xl px-6 py-3 text-sm font-semibold text-white transition-colors ${applied ? "bg-emerald-600 cursor-default" : "bg-brand-600 hover:bg-brand-700"}`}
              >
                {applied ? "Application Submitted" : "Apply for this Job"}
              </button>
              <p className="mt-3 text-center text-xs text-slate-400">This is a demo application flow (no backend).</p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-navy-950 p-6 text-white">
              <h3 className="font-display text-base font-bold">Need hiring support?</h3>
              <p className="mt-2 text-sm leading-6 text-slate-300">MaxHire helps BFSI organizations hire quality talent faster.</p>
              <Link to="/contact" className="mt-4 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 hover:bg-slate-100">
                Contact Us
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
