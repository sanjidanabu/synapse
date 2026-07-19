import { FiGithub, FiTwitter, FiLinkedin } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 text-slate-400 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-2">
            <span className="text-lg font-black bg-gradient-to-r from-violet-400 to-emerald-400 bg-clip-text text-transparent">SYNAPSE.AI</span>
            <p className="text-xs text-slate-500 mt-2 max-w-sm">Adaptive zero-cost skill trade ecosystem matching global engineering expertise.</p>
          </div>
          <div>
            <h4 className="text-slate-200 text-xs font-bold uppercase tracking-wider mb-4">Links</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#features" className="hover:text-emerald-400">Features</a></li>
              <li><a href="#how-it-works" className="hover:text-emerald-400">Process</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-slate-200 text-xs font-bold uppercase tracking-wider mb-4">Connect</h4>
            <div className="flex gap-4">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="p-2 border border-slate-800 rounded-lg hover:text-white"><FiGithub /></a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-2 border border-slate-800 rounded-lg hover:text-white"><FiLinkedin /></a>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-600">
          <p>© {new Date().getFullYear()} Synapse.ai. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}