export default function HowItWorks() {
  const steps = [
    { num: "01", title: "Create Your Profile", desc: "Detail your active stack expertise and state the clear technological skills you need to learn next." },
    { num: "02", title: "AI Pairing Validation", desc: "Our neural matching layer evaluates schedules, stack parity, and expertise levels to recommend matched developers." },
    { num: "03", title: "Begin Mutual Learning", desc: "Connect via secure built-in setups, exchange code hours, and grow together." }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-slate-950 border-b border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-white tracking-tight">Three Steps to Synergy</h2>
          <p className="text-slate-400 text-sm mt-3">Simple matching structure powered by machine intelligence to guarantee mutual progress.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-12 relative">
          {steps.map((step, i) => (
            <div key={i} className="relative z-10 flex flex-col items-center text-center">
              <div className="text-5xl font-black text-slate-800 mb-4">{step.num}</div>
              <h3 className="text-lg font-bold text-slate-200 mb-2">{step.title}</h3>
              <p className="text-sm text-slate-400 max-w-xs">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}