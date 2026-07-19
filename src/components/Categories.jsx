import { FiCpu, FiCode, FiFeather, FiVideo, FiArrowRight } from 'react-icons/fi';

export default function Categories() {
  const categories = [
    { title: "AI & Machine Learning", count: "120+ Experts", icon: <FiCpu className="text-emerald-400 text-2xl" /> },
    { title: "Frontend Development", count: "340+ Experts", icon: <FiCode className="text-violet-400 text-2xl" /> },
    { title: "UI/UX Design", count: "190+ Experts", icon: <FiFeather className="text-pink-400 text-2xl" /> },
    { title: "Content & Copywriting", count: "90+ Experts", icon: <FiVideo className="text-amber-400 text-2xl" /> },
  ];

  return (
    <section id="categories" className="py-20 bg-slate-950 border-b border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl font-bold text-white tracking-tight">Active Tech Domains</h2>
            <p className="text-slate-400 text-sm mt-2">Browse the categories where engineers are actively trading skills today.</p>
          </div>
          <button className="mt-4 md:mt-0 flex items-center gap-1.5 text-xs font-semibold text-emerald-400 hover:text-emerald-300">
            Browse All domains <FiArrowRight />
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, idx) => (
            <div key={idx} className="group cursor-pointer bg-slate-900/20 border border-slate-900 hover:border-slate-800 p-6 rounded-xl transition-all">
              <div className="p-3 bg-slate-900 rounded-lg inline-block">{cat.icon}</div>
              <h3 className="text-base font-bold text-slate-200 mt-4 group-hover:text-emerald-400 transition-colors">{cat.title}</h3>
              <p className="text-xs text-slate-500 mt-1">{cat.count}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}