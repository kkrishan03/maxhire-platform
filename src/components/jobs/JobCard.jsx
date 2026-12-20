import { MapPin, Clock, Briefcase, IndianRupee, Bookmark, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { timeAgo } from "../../utils/format";

export default function JobCard({ job, compact = false }) {
  return (
    <div className="group relative flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lg hover:shadow-brand-600/5">
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-navy-900 font-display text-sm font-bold text-white">
            {job.company
              .split(" ")
              .filter(Boolean)
              .slice(0, 2)
              .map((w) => w[0])
              .join("")
              .toUpperCase()}
          </div>
          <div className="min-w-0">
            <Link
              to={`/jobs/${job.id}`}
              className="font-display text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-brand-700"
            >
              {job.title}
            </Link>
            <p className="mt-1 text-sm text-slate-500">{job.company}</p>
          </div>
        </div>
        <span className="hidden shrink-0 rounded-full bg-slate-100 p-2 text-slate-400 sm:inline-flex">
          <Bookmark size={16} />
        </span>
      </div>

      <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-500">
        <span className="inline-flex items-center gap-1.5">
          <MapPin size={15} className="text-slate-400" />
          {job.location}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Briefcase size={15} className="text-slate-400" />
          {job.experience}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <IndianRupee size={15} className="text-slate-400" />
          {job.salary}
        </span>
      </div>

      {!compact && (
        <p className="mt-4 line-clamp-2 text-sm leading-6 text-slate-500">{job.description}</p>
      )}

      <div className="mt-5 flex flex-wrap gap-2">
        <span className="inline-flex items-center rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
          {job.category}
        </span>
        <span className="inline-flex items-center rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
          {job.type}
        </span>
        <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
          {job.workMode}
        </span>
      </div>

      <div className="mt-6 flex items-center justify-between gap-4 border-t border-slate-100 pt-4">
        <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
          <Clock size={14} />
          {timeAgo(job.postedAt)}
        </span>
        <Link
          to={`/jobs/${job.id}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700"
        >
          View Details <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </div>
  );
}
