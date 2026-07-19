import { FiCpu, FiUsers, FiTrendingUp } from 'react-icons/fi';

export default function Features() {
  const features = [
    { icon: <FiCpu className="text-emerald-400 text-3xl" />, title: "Vector-Based Pairing", desc: "Natural language profiling maps your detailed skill proficiency vectors directly against suitable counterparts without tedious manual searches." },
    { icon: <FiUsers className="text-violet-400 text-3xl" />, title: "Verified Skill Proofing", desc: "Integrate Github repos or technical credentials to auto-verify your skill tiers and levels, securing mutual trust safely." },
    { icon: <FiTrendingUp className="text-pink-400 text-3xl" />, title: "Time-Equity Swapping", desc: "No tokens or currency involved. Synapse verifies a secure, balanced hour-for-hour code-mentorship flow protocol." }
  ];

  return (
    <section id="features" className="py-20 bg-slate-950 border-b border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Autonomous Synergy Core</h2>
          <p className="mt-4 text-sm text-slate-400">Our deep matching intelligence engine handles candidate assessments and dynamic skill progression pipelines.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feat, i) => (
            <div key={i} className="bg-slate-900/40 border border-slate-900 hover:border-slate-800 p-8 rounded-2xl transition-all hover:translate-y-[-4px]">
              <div className="mb-4">{feat.icon}</div>
              <h3 className="text-lg font-bold text-slate-100 mb-2">{feat.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}