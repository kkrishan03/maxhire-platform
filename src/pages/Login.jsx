import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, Briefcase, ArrowRight, Eye, EyeOff, UserCircle, Building2, Info } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState("candidate");
  const [show, setShow] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!form.email || !form.password) {
      setError("Please enter your email and password.");
      return;
    }
    const res = login({ email: form.email, password: form.password, role });
    if (!res.ok) {
      setError(res.error);
      return;
    }
    navigate(res.user.role === "recruiter" ? "/recruiter/dashboard" : "/candidate/dashboard");
  };

  const fillDemo = (demoRole) => {
    setRole(demoRole);
    if (demoRole === "recruiter") {
      setForm({ email: "recruiter@maxhire.co.in", password: "Recruiter@123" });
    } else {
      setForm({ email: "candidate@maxhire.co.in", password: "Candidate@123" });
    }
    setError("");
  };

  return (
    <div className="bg-slate-50">
      <div className="container-page flex min-h-[calc(100vh-72px)] items-center justify-center py-12">
        <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-2">
          {/* Left */}
          <div className="relative hidden bg-navy-950 p-10 text-white lg:flex lg:flex-col lg:justify-between">
            <div className="absolute inset-0 hero-grid opacity-60" />
            <div className="absolute -top-16 right-0 h-56 w-56 rounded-full bg-brand-600/30 blur-3xl" />
            <div className="relative">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white">
                  <Briefcase size={20} />
                </div>
                <span className="font-display text-xl font-extrabold">Max<span className="text-brand-400">Hire</span></span>
              </div>
              <h2 className="mt-14 font-display text-4xl font-extrabold leading-tight">
                Welcome back to your career hub.
              </h2>
              <p className="mt-5 max-w-sm text-base leading-7 text-slate-300">
                Sign in to track applications, discover BFSI opportunities, and connect with top employers.
              </p>
            </div>
            <div className="relative space-y-4 text-sm text-slate-300">
              {["Trusted BFSI recruitment partner", "Opportunities across India", "End-to-end hiring support"].map((t) => (
                <div key={t} className="flex items-center gap-3">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {t}
                </div>
              ))}
            </div>
          </div>

          {/* Right */}
          <div className="p-8 sm:p-10 md:p-12">
            <div className="mx-auto max-w-md">
              <p className="text-sm font-semibold text-brand-600">Sign in</p>
              <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-navy-900">Access your account</h1>
              <p className="mt-2 text-sm text-slate-500">
                Don’t have an account?{" "}
                <Link to="/register" className="font-semibold text-brand-600 hover:text-brand-700">Create one</Link>
              </p>

              {/* Role toggle */}
              <div className="mt-8 grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
                {[
                  { value: "candidate", label: "Candidate", icon: UserCircle },
                  { value: "recruiter", label: "Recruiter", icon: Building2 },
                ].map(({ value, label, icon: Icon }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => { setRole(value); setError(""); }}
                    className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                      role === value ? "bg-white text-navy-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
                    }`}
                  >
                    <Icon size={17} /> {label}
                  </button>
                ))}
              </div>

              <form onSubmit={onSubmit} className="mt-8 space-y-5">
                {error && <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
                <div>
                  <label className="block text-sm font-medium text-slate-700">Email address</label>
                  <div className="mt-2 flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 focus-within:border-brand-400 focus-within:ring-2 focus-within:ring-brand-100">
                    <Mail size={18} className="text-slate-400" />
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-none"
                    />
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between">
                    <label className="block text-sm font-medium text-slate-700">Password</label>
                    <button type="button" className="text-xs font-medium text-brand-600 hover:text-brand-700" onClick={() => alert("Demo only: password reset is not available without a backend.")}>Forgot password?</button>
                  </div>
                  <div className="mt-2 flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 focus-within:border-brand-400 focus-within:ring-2 focus-within:ring-brand-100">
                    <Lock size={18} className="text-slate-400" />
                    <input
                      type={show ? "text" : "password"}
                      value={form.password}
                      onChange={(e) => setForm({ ...form, password: e.target.value })}
                      placeholder="Enter your password"
                      className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-none"
                    />
                    <button type="button" onClick={() => setShow((v) => !v)} className="text-slate-400 hover:text-slate-600">
                      {show ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white hover:bg-brand-700">
                  Sign in <ArrowRight size={16} />
                </button>
              </form>

              <div className="mt-6 rounded-xl border border-blue-100 bg-blue-50/70 p-4">
                <div className="flex items-start gap-2.5">
                  <Info size={16} className="mt-0.5 shrink-0 text-brand-600" />
                  <div>
                    <p className="text-sm font-semibold text-slate-800">Demo credentials</p>
                    <div className="mt-2 space-y-2 text-xs text-slate-600">
                      <button type="button" onClick={() => fillDemo("candidate")} className="block w-full rounded-lg bg-white px-3 py-2 text-left hover:bg-slate-50 border border-blue-100">
                        <span className="font-semibold text-slate-800">Candidate:</span> candidate@maxhire.co.in <span className="text-slate-400">/</span> Candidate@123
                      </button>
                      <button type="button" onClick={() => fillDemo("recruiter")} className="block w-full rounded-lg bg-white px-3 py-2 text-left hover:bg-slate-50 border border-blue-100">
                        <span className="font-semibold text-slate-800">Recruiter:</span> recruiter@maxhire.co.in <span className="text-slate-400">/</span> Recruiter@123
                      </button>
                    </div>
                    <p className="mt-2 text-[11px] text-slate-500">Click a credential to auto-fill.</p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
