import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, MapPin, SlidersHorizontal, X, Briefcase } from "lucide-react";
import JobCard from "../components/jobs/JobCard";
import { jobs, jobCategories, jobTypes, experienceLevels } from "../data/jobs";

export default function Jobs() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFilters, setMobileFilters] = useState(false);

  const [q, setQ] = useState(searchParams.get("q") || "");
  const [location, setLocation] = useState(searchParams.get("location") || "");
  const [category, setCategory] = useState(searchParams.get("category") || "All Categories");
  const [type, setType] = useState(searchParams.get("type") || "All Types");
  const [experience, setExperience] = useState(searchParams.get("experience") || "Any Experience");
  const [sort, setSort] = useState("latest");

  useEffect(() => {
    setQ(searchParams.get("q") || "");
    setLocation(searchParams.get("location") || "");
    setCategory(searchParams.get("category") || "All Categories");
    setType(searchParams.get("type") || "All Types");
    setExperience(searchParams.get("experience") || "Any Experience");
  }, [searchParams]);

  const filtered = useMemo(() => {
    let list = [...jobs];
    const ql = q.trim().toLowerCase();
    const locl = location.trim().toLowerCase();

    if (ql) {
      list = list.filter(
        (j) =>
          j.title.toLowerCase().includes(ql) ||
          j.company.toLowerCase().includes(ql) ||
          j.category.toLowerCase().includes(ql) ||
          j.tags.some((t) => t.toLowerCase().includes(ql)) ||
          j.description.toLowerCase().includes(ql)
      );
    }
    if (locl) {
      list = list.filter((j) => j.location.toLowerCase().includes(locl));
    }
    if (category && category !== "All Categories") {
      list = list.filter((j) => j.category === category);
    }
    if (type && type !== "All Types") {
      list = list.filter((j) => j.type === type);
    }
    if (experience && experience !== "Any Experience") {
      list = list.filter((j) => {
        const nums = j.experience.match(/(\d+)/g)?.map(Number) || [0, 0];
        const min = nums[0] ?? 0;
        const max = nums[1] ?? nums[0] ?? 0;
        if (experience === "0-2 years") return min <= 2;
        if (experience === "2-5 years") return min <= 5 && max >= 2;
        if (experience === "5+ years") return max >= 5;
        return true;
      });
    }

    if (sort === "latest") list.sort((a, b) => new Date(b.postedAt) - new Date(a.postedAt));
    if (sort === "salary") list.sort((a, b) => b.salaryMax - a.salaryMax);
    if (sort === "relevance" && ql) {
      list.sort((a, b) => {
        const sa = (a.title.toLowerCase().includes(ql) ? 2 : 0) + (a.tags.some((t) => t.toLowerCase().includes(ql)) ? 1 : 0);
        const sb = (b.title.toLowerCase().includes(ql) ? 2 : 0) + (b.tags.some((t) => t.toLowerCase().includes(ql)) ? 1 : 0);
        return sb - sa;
      });
    }
    return list;
  }, [q, location, category, type, experience, sort]);

  const applyFilters = (e) => {
    e?.preventDefault();
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (location) params.set("location", location);
    if (category && category !== "All Categories") params.set("category", category);
    if (type && type !== "All Types") params.set("type", type);
    if (experience && experience !== "Any Experience") params.set("experience", experience);
    setSearchParams(params);
    setMobileFilters(false);
  };

  const clearFilters = () => {
    setQ("");
    setLocation("");
    setCategory("All Categories");
    setType("All Types");
    setExperience("Any Experience");
    setSearchParams({});
  };

  const activeCount = [category !== "All Categories", type !== "All Types", experience !== "Any Experience", !!q.trim(), !!location.trim()].filter(Boolean).length;

  const Filters = () => (
    <div className="space-y-5">
      <div>
        <label className="block text-sm font-semibold text-slate-800">Keyword</label>
        <div className="mt-2 flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 focus-within:border-brand-400 focus-within:ring-2 focus-within:ring-brand-100">
          <Search size={17} className="text-slate-400" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Title, skill, company"
            className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-none"
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-semibold text-slate-800">Location</label>
        <div className="mt-2 flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 focus-within:border-brand-400 focus-within:ring-2 focus-within:ring-brand-100">
          <MapPin size={17} className="text-slate-400" />
          <input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="City or state"
            className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 outline-none"
          />
        </div>
      </div>
      <div>
        <label className="block text-sm font-semibold text-slate-800">Category</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)} className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100">
          {jobCategories.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div>
        <label className="block text-sm font-semibold text-slate-800">Job Type</label>
        <select value={type} onChange={(e) => setType(e.target.value)} className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100">
          {jobTypes.map((t) => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>
      <div>
        <label className="block text-sm font-semibold text-slate-800">Experience</label>
        <select value={experience} onChange={(e) => setExperience(e.target.value)} className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-brand-400 focus:ring-2 focus:ring-brand-100">
          {experienceLevels.map((x) => <option key={x} value={x}>{x}</option>)}
        </select>
      </div>
      <div className="flex gap-3 pt-2">
        <button type="button" onClick={applyFilters} className="inline-flex flex-1 items-center justify-center rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-700">Apply Filters</button>
        <button type="button" onClick={clearFilters} className="inline-flex items-center justify-center rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-50">Clear</button>
      </div>
    </div>
  );

  return (
    <div className="bg-slate-50 min-h-[60vh]">
      <div className="border-b border-slate-200 bg-white">
        <div className="container-page py-10 md:py-14">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-brand-600">Careers</p>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">Find your next BFSI opportunity</h1>
          <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">Browse verified openings from leading banks, NBFCs, and financial institutions across India.</p>
        </div>
      </div>

      <div className="container-page py-8 md:py-10">
        <div className="flex items-center justify-between gap-4 lg:hidden mb-4">
          <p className="text-sm text-slate-600"><span className="font-semibold text-slate-900">{filtered.length}</span> jobs found</p>
          <button type="button" onClick={() => setMobileFilters(true)} className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700">
            <SlidersHorizontal size={16} /> Filters {activeCount > 0 && <span className="ml-1 rounded-full bg-brand-600 px-1.5 py-0.5 text-[10px] text-white">{activeCount}</span>}
          </button>
        </div>

        <div className="grid gap-8 lg:grid-cols-[300px_1fr]">
          <aside className="hidden lg:block">
            <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-base font-bold text-slate-900">Filter Jobs</h2>
                {activeCount > 0 && <button onClick={clearFilters} className="text-xs font-semibold text-brand-600 hover:text-brand-700">Clear all</button>}
              </div>
              <div className="mt-6"><Filters /></div>
            </div>
          </aside>

          <div>
            <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="hidden text-sm text-slate-600 lg:block">
                Showing <span className="font-semibold text-slate-900">{filtered.length}</span> {filtered.length === 1 ? "job" : "jobs"}
                {q ? <span> for <span className="font-semibold text-slate-900">“{q}”</span></span> : ""}
              </p>
              <div className="flex items-center gap-3">
                <label className="text-sm text-slate-500">Sort by</label>
                <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-brand-400">
                  <option value="latest">Latest</option>
                  <option value="salary">Highest Salary</option>
                  <option value="relevance">Relevance</option>
                </select>
              </div>
            </div>

            {filtered.length > 0 ? (
              <div className="grid gap-5">
                {filtered.map((job) => <JobCard key={job.id} job={job} />)}
              </div>
            ) : (
              <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400"><Briefcase size={26} /></div>
                <h3 className="mt-5 font-display text-xl font-bold text-slate-900">No jobs found</h3>
                <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-slate-500">Try adjusting your filters or search keywords to find more opportunities.</p>
                <button onClick={clearFilters} className="mt-6 inline-flex items-center rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700">Clear filters</button>
              </div>
            )}
          </div>
        </div>
      </div>

      {mobileFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-slate-900/40" onClick={() => setMobileFilters(false)} />
          <div className="absolute bottom-0 left-0 right-0 max-h-[85vh] overflow-auto rounded-t-3xl bg-white p-6">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-slate-900">Filter Jobs</h2>
              <button onClick={() => setMobileFilters(false)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"><X size={20} /></button>
            </div>
            <Filters />
          </div>
        </div>
      )}
    </div>
  );
}
