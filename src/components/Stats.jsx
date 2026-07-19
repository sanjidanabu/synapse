export default function Stats() {
  const stats = [
    { val: "94%", label: "Match Accuracy", desc: "Automated custom routing parameters" },
    { val: "12K+", label: "Completed Swaps", desc: "Across diverse developer skills" },
    { val: "30M+", label: "Mins Learned", desc: "Peer-to-peer training shared" },
    { val: "$0", label: "Learning Costs", desc: "100% mutual skill exchange" }
  ];

  return (
    <section className="py-16 bg-slate-950 border-b border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, i) => (
            <div key={i} className="border-r border-slate-900 last:border-0 pr-4">
              <h3 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">{stat.val}</h3>
              <p className="mt-1 font-semibold text-sm text-slate-300">{stat.label}</p>
              <p className="text-xs text-slate-500 mt-1">{stat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}