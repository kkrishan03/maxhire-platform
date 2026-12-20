import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, Building2 } from "lucide-react";
import { company } from "../data/company";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "Hiring Requirement", message: "" });
  const [sent, setSent] = useState(false);

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    // Demo: no backend. Show success.
    setSent(true);
  };

  return (
    <div className="bg-slate-50">
      <div className="border-b border-slate-200 bg-white">
        <div className="container-page py-12 md:py-16">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">Contact Us</p>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">
            Let’s build your next great team.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600">
            Whether you’re hiring for BFSI roles or looking for your next opportunity, we’d love to hear from you.
          </p>
        </div>
      </div>

      <div className="container-page py-10 md:py-14">
        <div className="grid gap-8 lg:grid-cols-[380px_1fr]">
          {/* Contact info */}
          <div className="space-y-6">
            <div className="rounded-2xl bg-navy-950 p-7 text-white">
              <h2 className="font-display text-xl font-bold">Get in touch</h2>
              <p className="mt-2 text-sm leading-6 text-slate-300">
                Reach out to us for recruitment partnerships, hiring requirements, or career inquiries.
              </p>
              <div className="mt-8 space-y-5">
                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-brand-400">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">Phone</p>
                    <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="mt-1 block text-sm text-slate-300 hover:text-white">{company.phone}</a>
                    <a href={`tel:${company.phone2.replace(/\s/g, "")}`} className="block text-sm text-slate-300 hover:text-white">{company.phone2}</a>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-brand-400">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">Email</p>
                    <a href={`mailto:${company.email}`} className="mt-1 block text-sm text-slate-300 hover:text-white break-all">{company.email}</a>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-brand-400">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">Location</p>
                    <p className="mt-1 text-sm text-slate-300">{company.address}</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-brand-400">
                    <Clock size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">Business Hours</p>
                    <p className="mt-1 text-sm text-slate-300">Mon - Sat: 9:30 AM - 6:30 PM</p>
                    <p className="text-sm text-slate-300">Sunday: Closed</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
                  <Building2 size={20} />
                </div>
                <div>
                  <p className="font-display font-bold text-slate-900">For Employers</p>
                  <p className="text-sm text-slate-500">Hire BFSI talent faster</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-6 text-slate-600">
                Share your hiring requirement and our team will get back with relevant profiles and a tailored recruitment plan.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 md:p-8">
            {sent ? (
              <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                  <CheckCircle2 size={32} />
                </div>
                <h2 className="mt-6 font-display text-2xl font-bold text-slate-900">Message received!</h2>
                <p className="mt-3 max-w-md text-sm leading-6 text-slate-600">
                  Thank you for reaching out to MaxHire. This is a demo form (no backend), but in a live setup our team would respond within 24 hours.
                </p>
                <button
                  onClick={() => { setSent(false); setForm({ name: "", email: "", phone: "", subject: "Hiring Requirement", message: "" }); }}
                  className="mt-8 inline-flex items-center rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-700"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <>
                <h2 className="font-display text-xl font-bold text-slate-900">Send us a message</h2>
                <p className="mt-2 text-sm text-slate-500">Fill in the form below and we’ll get back to you shortly.</p>
                <form onSubmit={onSubmit} className="mt-8 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="block text-sm font-medium text-slate-700">Full name *</label>
                      <input name="name" required value={form.name} onChange={onChange} placeholder="Your name" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700">Email address *</label>
                      <input name="email" type="email" required value={form.email} onChange={onChange} placeholder="you@example.com" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100" />
                    </div>
                  </div>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label className="block text-sm font-medium text-slate-700">Phone number</label>
                      <input name="phone" value={form.phone} onChange={onChange} placeholder="+91 XXXXX XXXXX" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700">Subject</label>
                      <select name="subject" value={form.subject} onChange={onChange} className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-700 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100">
                        <option>Hiring Requirement</option>
                        <option>Looking for a Job</option>
                        <option>Partnership Inquiry</option>
                        <option>Training & Counseling</option>
                        <option>General Inquiry</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700">Message *</label>
                    <textarea name="message" required value={form.message} onChange={onChange} rows={6} placeholder="Tell us about your hiring needs or career goals..." className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100 resize-y" />
                  </div>
                  <div className="flex items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-slate-400">Demo form — submissions are not sent to a server.</p>
                    <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-7 py-3.5 text-sm font-semibold text-white hover:bg-brand-700">
                      Send Message <Send size={16} />
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
