import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, Briefcase, ArrowRight, Eye, EyeOff, UserCircle, Building2, User, Phone, Building } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [role, setRole] = useState("candidate");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    password: "",
    confirm: "",
    agree: false,
  });

  const onChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === "checkbox" ? checked : value }));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    setError("");
    if (!form.name || !form.email || !form.password) {
      setError("Please fill in all required fields.");
      return;
    }
    if (form.password.length < 6) {
      setError("Password should be at least 6 characters.");
      return;
    }
    if (form.password !== form.confirm) {
      setError("Passwords do not match.");
      return;
    }
    if (!form.agree) {
      setError("Please accept the terms to continue.");
      return;
    }
    const res = register({ name: form.name, email: form.email, phone: form.phone, company: form.company, role, password: form.password });
    if (!res.ok) {
      setError(res.error);
      return;
    }
    navigate(res.user.role === "recruiter" ? "/recruiter/dashboard" : "/candidate/dashboard");
  };

  return (
    <div className="bg-slate-50">
      <div className="container-page flex min-h-[calc(100vh-72px)] items-center justify-center py-12">
        <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm lg:grid-cols-2">
          {/* Left */}
          <div className="relative hidden bg-navy-950 p-10 text-white lg:flex lg:flex-col lg:justify-between">
            <div className="absolute inset-0 hero-grid opacity-60" />
            <div className="absolute bottom-0 left-0 h-56 w-56 rounded-full bg-emerald-500/20 blur-3xl" />
            <div className="relative">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white">
                  <Briefcase size={20} />
                </div>
                <span className="font-display text-xl font-extrabold">Max<span className="text-brand-400">Hire</span></span>
              </div>
              <h2 className="mt-14 font-display text-4xl font-extrabold leading-tight">
                Start your journey with MaxHire.
              </h2>
              <p className="mt-5 max-w-sm text-base leading-7 text-slate-300">
                Create an account to apply for BFSI jobs, track your applications, or hire top talent for your organization.
              </p>
            </div>
            <div className="relative rounded-2xl border border-white/10 bg-white/5 p-5">
              <p className="text-sm font-semibold text-white">Why join MaxHire?</p>
              <ul className="mt-4 space-y-3 text-sm text-slate-300">
                {["Verified BFSI opportunities across India", "Personalized job recommendations", "Support from experienced consultants", "Fast & transparent hiring process"].map((t) => (
                  <li key={t} className="flex gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right */}
          <div className="p-8 sm:p-10 md:p-12">
            <div className="mx-auto max-w-md">
              <p className="text-sm font-semibold text-brand-600">Create account</p>
              <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-navy-900">Join MaxHire</h1>
              <p className="mt-2 text-sm text-slate-500">
                Already have an account?{" "}
                <Link to="/login" className="font-semibold text-brand-600 hover:text-brand-700">Sign in</Link>
              </p>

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

              <form onSubmit={onSubmit} className="mt-8 space-y-4">
                {error && <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

                <Field icon={User} label="Full name *" name="name" value={form.name} onChange={onChange} placeholder="Enter your full name" />
                <Field icon={Mail} label="Email address *" name="email" type="email" value={form.email} onChange={onChange} placeholder="you@example.com" />
                <Field icon={Phone} label="Phone number" name="phone" value={form.phone} onChange={onChange} placeholder="+91 XXXXX XXXXX" />
                {role === "recruiter" && (
                  <Field icon={Building} label="Company name" name="company" value={form.company} onChange={onChange} placeholder="Your company name" />
                )}

                <div>
                  <label className="block text-sm font-medium text-slate-700">Password *</label>
                  <div className="mt-2 flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 focus-within:border-brand-400 focus-within:ring-2 focus-within:ring-brand-100">
                    <Lock size={18} className="text-slate-400" />
                    <input
                      type={show ? "text" : "password"}
                      name="password"
                      value={form.password}
                      onChange={onChange}
                      placeholder="Create a password"
                      className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-none"
                    />
                    <button type="button" onClick={() => setShow((v) => !v)} className="text-slate-400 hover:text-slate-600">
                      {show ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <Field icon={Lock} label="Confirm password *" name="confirm" type={show ? "text" : "password"} value={form.confirm} onChange={onChange} placeholder="Re-enter password" />

                <label className="flex items-start gap-3 pt-1 text-sm text-slate-600">
                  <input type="checkbox" name="agree" checked={form.agree} onChange={onChange} className="mt-1 h-4 w-4 rounded border-slate-300 text-brand-600 focus:ring-brand-500" />
                  <span>I agree to the <span className="font-medium text-slate-800">Terms of Service</span> and <span className="font-medium text-slate-800">Privacy Policy</span>. (Demo)</span>
                </label>

                <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white hover:bg-brand-700">
                  Create Account <ArrowRight size={16} />
                </button>
              </form>

              <p className="mt-6 text-center text-xs leading-5 text-slate-400">
                Demo only — registration creates a local browser session. The pre-made dummy accounts are listed on the Sign in page.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Field({ icon: Icon, label, name, type = "text", value, onChange, placeholder }) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700">{label}</label>
      <div className="mt-2 flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 focus-within:border-brand-400 focus-within:ring-2 focus-within:ring-brand-100">
        <Icon size={18} className="text-slate-400" />
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-none"
        />
      </div>
    </div>
  );
}
