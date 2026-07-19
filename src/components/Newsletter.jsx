import { FiSend } from 'react-icons/fi';

export default function Newsletter() {
  return (
    <section className="py-20 bg-slate-950 border-b border-slate-900">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-white">Join the Skill Pipeline</h2>
        <p className="text-slate-400 text-sm mt-3">Receive optimized tech pairings and community coding tips weekly.</p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input type="email" placeholder="Enter your email address" className="flex-grow bg-slate-900 border border-slate-800 px-4 py-3 rounded-xl text-sm focus:outline-none focus:border-violet-500 text-slate-200" />
          <button className="flex items-center justify-center gap-2 bg-gradient-to-r from-violet-500 to-indigo-600 px-6 py-3 rounded-xl text-sm font-bold hover:opacity-90">
            Subscribe <FiSend />
          </button>
        </div>
      </div>
    </section>
  );
}