import { Link } from "react-router-dom";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="font-display text-7xl font-extrabold text-brand-100">404</p>
      <h1 className="mt-4 font-display text-3xl font-extrabold text-navy-900">Page not found</h1>
      <p className="mt-3 max-w-md text-slate-600">The page you’re looking for doesn’t exist or has been moved.</p>
      <div className="mt-8 flex items-center gap-4">
        <Link to="/" className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-700">
          <Home size={16} /> Go Home
        </Link>
        <Link to="/jobs" className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">
          Browse Jobs
        </Link>
      </div>
    </div>
  );
}
