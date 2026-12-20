import { Navigate, Link } from "react-router-dom";
import { Briefcase, Users, FileCheck, Clock, Plus, Search, MoreHorizontal, Eye, MapPin, ArrowUpRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { jobs } from "../data/jobs";
import { formatDate } from "../utils/format";

const pipeline = [
  { name: "Amit Sharma", role: "Branch Manager", stage: "Interview", applied: "2026-12-18", match: "92%" },
  { name: "Neha Gupta", role: "Credit Analyst", stage: "Shortlisted", applied: "2026-12-17", match: "88%" },
  { name: "Rahul Verma", role: "Relationship Manager - Wealth", stage: "Screening", applied: "2026-12-16", match: "85%" },
  { name: "Priya Singh", role: "HR Business Partner - BFSI", stage: "Offer", applied: "2026-12-14", match: "95%" },
  { name: "Karan Meena", role: "Loan Officer - Home Loans", stage: "New", applied: "2026-12-19", match: "79%" },
];

const stageColor = (s) => {
  const map = {
    New: "bg-slate-100 text-slate-700",
    Screening: "bg-blue-50 text-blue-700",
    Shortlisted: "bg-violet-50 text-violet-700",
    Interview: "bg-amber-50 text-amber-700",
    Offer: "bg-emerald-50 text-emerald-700",
  };
  return map[s] || "bg-slate-100 text-slate-700";
};

export default function RecruiterDashboard() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== "recruiter") return <Navigate to="/candidate/dashboard" replace />;

  const activeJobs = jobs.slice(0, 6);

  return (
    <div className="bg-slate-50 min-h-[60vh]">
      <div className="border-b border-slate-200 bg-white">
        <div className="container-page flex flex-col gap-5 py-8 md:flex-row md:items-center md:justify-between md:py-10">
          <div>
            <p className="text-sm font-semibold text-brand-600">Recruiter Dashboard</p>
            <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-navy-900">
              Hello, {user.name.split(" ")[0]}
            </h1>
            <p className="mt-2 text-slate-600">Manage your job postings, candidates, and hiring pipeline.</p>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/jobs" className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">
              <Eye size={16} /> View Job Board
            </Link>
            <button className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-700">
              <Plus size={16} /> Post a Job
            </button>
          </div>
        </div>
      </div>

      <div className="container-page py-8 md:py-10 space-y-6">
        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[
            { label: "Active Jobs", value: "12", icon: Briefcase, color: "bg-blue-50 text-brand-600", note: "+2 this week" },
            { label: "Total Applicants", value: "148", icon: Users, color: "bg-emerald-50 text-emerald-600", note: "24 new" },
            { label: "Shortlisted", value: "36", icon: FileCheck, color: "bg-violet-50 text-violet-600", note: "8 awaiting review" },
            { label: "Avg. Time to Hire", value: "12 days", icon: Clock, color: "bg-amber-50 text-amber-600", note: "Within target" },
          ].map((s) => (
            <div key={s.label} className="rounded-2xl border border-slate-200 bg-white p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-slate-500">{s.label}</p>
                  <p className="mt-2 font-display text-2xl font-extrabold text-slate-900">{s.value}</p>
                  <p className="mt-2 text-xs text-slate-500">{s.note}</p>
                </div>
                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${s.color}`}>
                  <s.icon size={20} />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid gap-6 xl:grid-cols-[1fr_380px]">
          {/* Active jobs */}
          <div className="rounded-2xl border border-slate-200 bg-white">
            <div className="flex flex-col gap-4 border-b border-slate-100 px-6 py-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">Active Job Postings</h2>
                <p className="mt-1 text-sm text-slate-500">Overview of your current openings (demo data).</p>
              </div>
              <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2">
                <Search size={16} className="text-slate-400" />
                <input placeholder="Search jobs..." className="w-40 bg-transparent text-sm outline-none placeholder:text-slate-400" />
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] text-left text-sm">
                <thead className="bg-slate-50 text-slate-500">
                  <tr>
                    <th className="px-6 py-3 font-medium">Job Title</th>
                    <th className="px-6 py-3 font-medium">Location</th>
                    <th className="px-6 py-3 font-medium">Applicants</th>
                    <th className="px-6 py-3 font-medium">Posted</th>
                    <th className="px-6 py-3 font-medium">Status</th>
                    <th className="px-6 py-3 font-medium"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {activeJobs.map((j, i) => {
                    const applicants = [24, 18, 12, 31, 9, 15][i] || 10;
                    return (
                      <tr key={j.id} className="hover:bg-slate-50/60">
                        <td className="px-6 py-4">
                          <p className="font-medium text-slate-900">{j.title}</p>
                          <p className="mt-0.5 text-xs text-slate-500">{j.category}</p>
                        </td>
                        <td className="px-6 py-4 text-slate-600">
                          <span className="inline-flex items-center gap-1.5"><MapPin size={14} className="text-slate-400" />{j.location.split(",")[0]}</span>
                        </td>
                        <td className="px-6 py-4">
                          <span className="font-medium text-slate-900">{applicants}</span>
                        </td>
                        <td className="px-6 py-4 text-slate-600">{formatDate(j.postedAt)}</td>
                        <td className="px-6 py-4">
                          <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">Active</span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <Link to={`/jobs/${j.id}`} className="inline-flex rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700" aria-label="View">
                            <ArrowUpRight size={16} />
                          </Link>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Pipeline */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-display text-lg font-bold text-slate-900">Candidate Pipeline</h2>
                <p className="mt-1 text-sm text-slate-500">Recent applicant activity</p>
              </div>
              <button className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"><MoreHorizontal size={18} /></button>
            </div>
            <div className="mt-6 space-y-4">
              {pipeline.map((c) => (
                <div key={c.name} className="flex items-start gap-4 rounded-xl border border-slate-100 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 font-semibold text-slate-600 text-sm">
                    {c.name.split(" ").map(p=>p[0]).slice(0,2).join("")}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="font-medium text-slate-900">{c.name}</p>
                      <span className="shrink-0 text-xs font-semibold text-brand-600">{c.match}</span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-slate-500">{c.role}</p>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <span className={`inline-flex rounded-full px-2 py-0.5 text-[11px] font-semibold ${stageColor(c.stage)}`}>{c.stage}</span>
                      <span className="text-[11px] text-slate-400">{formatDate(c.applied)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-5 w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50">
              View all candidates
            </button>
          </div>
        </div>

        {/* Hiring note */}
        <div className="rounded-2xl bg-brand-600 px-6 py-6 text-white md:px-8 md:flex md:items-center md:justify-between">
          <div>
            <h3 className="font-display text-lg font-bold">Need help hiring for BFSI roles?</h3>
            <p className="mt-1 text-sm text-blue-100">MaxHire’s expert consultants can source and shortlist the right talent for you.</p>
          </div>
          <Link to="/contact" className="mt-4 inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-brand-700 hover:bg-blue-50 md:mt-0">
            Request Talent <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
