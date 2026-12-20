import { Link, Navigate } from "react-router-dom";
import { Briefcase, MapPin, Clock, Bookmark, FileText, User, Mail, Phone, ArrowRight, TrendingUp, CheckCircle2, Building2 } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { jobs } from "../data/jobs";
import { formatDate } from "../utils/format";

function readList(key) {
  try { return JSON.parse(localStorage.getItem(key) || "[]"); } catch { return []; }
}

export default function CandidateDashboard() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (user.role !== "candidate") return <Navigate to="/recruiter/dashboard" replace />;

  const applications = readList("maxhire_applications");
  const savedIds = readList("maxhire_saved");
  const savedJobs = jobs.filter((j) => savedIds.includes(j.id));
  const recommended = jobs.filter((j) => !savedIds.includes(j.id)).slice(0, 3);

  const statusColor = (s) => {
    if (s === "Shortlisted") return "bg-emerald-50 text-emerald-700";
    if (s === "Interview Scheduled") return "bg-amber-50 text-amber-700";
    if (s === "Under Review") return "bg-blue-50 text-blue-700";
    return "bg-slate-100 text-slate-700";
  };

  // Seed demo applications if none exist
  const displayApps = applications.length > 0 ? applications : [
    { jobId: "job-001", title: "Branch Manager", company: "Leading Private Sector Bank", location: "Jaipur, Rajasthan", appliedAt: "2026-12-10", status: "Under Review" },
    { jobId: "job-002", title: "Relationship Manager - Wealth", company: "Premier Wealth Management Firm", location: "Mumbai, Maharashtra", appliedAt: "2026-12-08", status: "Shortlisted" },
    { jobId: "job-003", title: "Credit Analyst", company: "Fast-Growing NBFC", location: "Delhi NCR", appliedAt: "2026-12-05", status: "Application Submitted" },
  ];

  return (
    <div className="bg-slate-50 min-h-[60vh]">
      <div className="border-b border-slate-200 bg-white">
        <div className="container-page py-8 md:py-10">
          <p className="text-sm font-semibold text-brand-600">Candidate Dashboard</p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-navy-900">Welcome back, {user.name.split(" ")[0]} 👋</h1>
          <p className="mt-2 text-slate-600">Track your applications, saved jobs, and recommended opportunities.</p>
        </div>
      </div>

      <div className="container-page py-8 md:py-10">
        <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
          {/* Sidebar */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-600 font-display text-lg font-bold text-white">
                  {user.name.split(" ").filter(Boolean).slice(0,2).map(p=>p[0]).join("").toUpperCase()}
                </div>
                <div>
                  <p className="font-display text-lg font-bold text-slate-900">{user.name}</p>
                  <p className="text-sm text-slate-500">BFSI Professional</p>
                </div>
              </div>
              <div className="mt-6 space-y-3 text-sm">
                <div className="flex items-center gap-3 text-slate-600"><Mail size={16} className="text-slate-400" /><span className="break-all">{user.email}</span></div>
                <div className="flex items-center gap-3 text-slate-600"><Phone size={16} className="text-slate-400" /><span>{user.phone || "+91 XXXXX XXXXX"}</span></div>
                <div className="flex items-center gap-3 text-slate-600"><MapPin size={16} className="text-slate-400" /><span>Rajasthan, India</span></div>
              </div>
              <div className="mt-6 border-t border-slate-100 pt-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-600">Profile completeness</span>
                  <span className="font-semibold text-slate-900">70%</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-slate-100">
                  <div className="h-2 w-[70%] rounded-full bg-brand-600" />
                </div>
                <p className="mt-3 text-xs text-slate-500">Add your resume and skills to get better job matches. (Demo)</p>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-navy-950 p-6 text-white">
              <p className="font-display font-bold">Looking for the right role?</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">Our consultants can help you find the perfect BFSI opportunity.</p>
              <Link to="/contact" className="mt-4 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-navy-900 hover:bg-slate-100">
                Talk to MaxHire <ArrowRight size={15} />
              </Link>
            </div>
          </div>

          {/* Main */}
          <div className="space-y-6">
            {/* Stats */}
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { label: "Applications", value: displayApps.length, icon: FileText, color: "bg-blue-50 text-brand-600" },
                { label: "Shortlisted", value: displayApps.filter((a) => a.status === "Shortlisted").length, icon: CheckCircle2, color: "bg-emerald-50 text-emerald-600" },
                { label: "Saved Jobs", value: savedJobs.length, icon: Bookmark, color: "bg-amber-50 text-amber-600" },
                { label: "Profile Views", value: 18, icon: TrendingUp, color: "bg-violet-50 text-violet-600" },
              ].map((s) => (
                <div key={s.label} className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-slate-500">{s.label}</p>
                      <p className="mt-2 font-display text-2xl font-extrabold text-slate-900">{s.value}</p>
                    </div>
                    <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${s.color}`}>
                      <s.icon size={20} />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Applications */}
            <div className="rounded-2xl border border-slate-200 bg-white">
              <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
                <div>
                  <h2 className="font-display text-lg font-bold text-slate-900">My Applications</h2>
                  <p className="mt-1 text-sm text-slate-500">Track the status of your job applications.</p>
                </div>
                <Link to="/jobs" className="text-sm font-semibold text-brand-600 hover:text-brand-700">Browse jobs</Link>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] text-left text-sm">
                  <thead className="bg-slate-50 text-slate-500">
                    <tr>
                      <th className="px-6 py-3 font-medium">Job Role</th>
                      <th className="px-6 py-3 font-medium">Company</th>
                      <th className="px-6 py-3 font-medium">Applied On</th>
                      <th className="px-6 py-3 font-medium">Status</th>
                      <th className="px-6 py-3 font-medium">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {displayApps.map((a, i) => (
                      <tr key={a.jobId + i} className="hover:bg-slate-50/60">
                        <td className="px-6 py-4">
                          <p className="font-medium text-slate-900">{a.title}</p>
                          <p className="mt-0.5 text-xs text-slate-500">{a.location}</p>
                        </td>
                        <td className="px-6 py-4 text-slate-600">{a.company}</td>
                        <td className="px-6 py-4 text-slate-600">{formatDate(a.appliedAt)}</td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${statusColor(a.status)}`}>{a.status}</span>
                        </td>
                        <td className="px-6 py-4">
                          <Link to={`/jobs/${a.jobId}`} className="font-medium text-brand-600 hover:text-brand-700">View</Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Saved & Recommended */}
            <div className="grid gap-6 xl:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-bold text-slate-900">Saved Jobs</h2>
                  <span className="text-sm text-slate-500">{savedJobs.length} saved</span>
                </div>
                <div className="mt-5 space-y-4">
                  {savedJobs.length > 0 ? savedJobs.slice(0, 3).map((j) => (
                    <Link key={j.id} to={`/jobs/${j.id}`} className="flex items-start gap-4 rounded-xl border border-slate-100 p-4 hover:bg-slate-50">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-navy-900 text-xs font-bold text-white">
                        {j.company.split(" ").slice(0,2).map(w=>w[0]).join("")}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-medium text-slate-900 truncate">{j.title}</p>
                        <p className="mt-0.5 text-xs text-slate-500">{j.company} • {j.location}</p>
                      </div>
                    </Link>
                  )) : (
                    <p className="text-sm text-slate-500 py-4">No saved jobs yet. <Link to="/jobs" className="text-brand-600 font-medium">Browse jobs</Link> to save roles.</p>
                  )}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-bold text-slate-900">Recommended for You</h2>
                  <Link to="/jobs" className="text-sm font-semibold text-brand-600 hover:text-brand-700">See all</Link>
                </div>
                <div className="mt-5 space-y-4">
                  {recommended.map((j) => (
                    <Link key={j.id} to={`/jobs/${j.id}`} className="flex items-start gap-4 rounded-xl border border-slate-100 p-4 hover:bg-slate-50">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                        <Building2 size={18} />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-medium text-slate-900 truncate">{j.title}</p>
                        <p className="mt-0.5 text-xs text-slate-500">{j.location} • {j.salary}</p>
                      </div>
                      <ArrowRight size={16} className="mt-1 shrink-0 text-slate-300" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
