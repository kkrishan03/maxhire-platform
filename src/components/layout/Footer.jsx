import { Link } from "react-router-dom";
import { Briefcase, Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { company } from "../../data/company";

function LinkedInIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.61 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
    </svg>
  );
}
function XIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}
function FacebookIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46H15.2c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="container-page section-pad">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white">
                <Briefcase size={20} strokeWidth={2.2} />
              </div>
              <div className="leading-none">
                <span className="font-display text-xl font-extrabold tracking-tight text-white">
                  Max<span className="text-brand-400">Hire</span>
                </span>
                <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-400">
                  Consultants
                </span>
              </div>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
              {company.description}
            </p>
            <p className="mt-5 font-display text-sm font-semibold tracking-wide text-brand-400">
              {company.tagline}
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[
                { icon: LinkedInIcon, href: company.socials.linkedin, label: "LinkedIn" },
                { icon: XIcon, href: company.socials.twitter, label: "X" },
                { icon: FacebookIcon, href: company.socials.facebook, label: "Facebook" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition-colors hover:border-brand-500 hover:bg-brand-600 hover:text-white"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-5">
            <div>
              <h4 className="font-display text-sm font-bold text-white">Company</h4>
              <ul className="mt-4 space-y-3">
                {[
                  { label: "About Us", to: "/about" },
                  { label: "Find Jobs", to: "/jobs" },
                  { label: "Contact", to: "/contact" },
                  { label: "For Recruiters", to: "/recruiter/dashboard" },
                ].map((l) => (
                  <li key={l.to + l.label}>
                    <Link to={l.to} className="text-sm text-slate-400 transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-display text-sm font-bold text-white">For Candidates</h4>
              <ul className="mt-4 space-y-3">
                {[
                  { label: "Browse Jobs", to: "/jobs" },
                  { label: "Create Account", to: "/register" },
                  { label: "Candidate Login", to: "/login" },
                  { label: "Dashboard", to: "/candidate/dashboard" },
                ].map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-sm text-slate-400 transition-colors hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-display text-sm font-bold text-white">Specializations</h4>
              <ul className="mt-4 space-y-3">
                {["Retail Banking", "NBFC & Microfinance", "Wealth Management", "Insurance", "Fintech"].map((s) => (
                  <li key={s}>
                    <Link to="/jobs" className="text-sm text-slate-400 transition-colors hover:text-white">
                      {s}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-sm font-bold text-white">Contact Us</h4>
            <ul className="mt-4 space-y-4">
              <li className="flex gap-3 text-sm">
                <MapPin size={18} className="mt-0.5 shrink-0 text-brand-400" />
                <span className="text-slate-400">{company.address}</span>
              </li>
              <li className="flex gap-3 text-sm">
                <Phone size={18} className="mt-0.5 shrink-0 text-brand-400" />
                <div className="text-slate-400">
                  <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="block hover:text-white">
                    {company.phone}
                  </a>
                  <a href={`tel:${company.phone2.replace(/\s/g, "")}`} className="mt-1 block hover:text-white">
                    {company.phone2}
                  </a>
                </div>
              </li>
              <li className="flex gap-3 text-sm">
                <Mail size={18} className="mt-0.5 shrink-0 text-brand-400" />
                <a href={`mailto:${company.email}`} className="break-all text-slate-400 hover:text-white">
                  {company.email}
                </a>
              </li>
            </ul>
            <Link
              to="/contact"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-400 transition-colors hover:text-brand-300"
            >
              Get in touch <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-4 py-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {company.legalName} All rights reserved.</p>
          <p className="text-slate-500">CIN: {company.cin}</p>
        </div>
      </div>
    </footer>
  );
}
