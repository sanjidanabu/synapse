'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiLogOut, FiLogIn, FiUserPlus } from 'react-icons/fi';


import { authClient } from '@/lib/auth-client'; 

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  
  const { data: session, isPending } = authClient.useSession();

  const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

 
  const publicLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Blog', path: '/blog' },
    { name: 'Items', path: '/items' },
  ];

 
  const protectedLinks = [
    { name: 'Add Items', path: '/add-items' },
    { name: 'Manage Items', path: '/manage-items' },
    {name: 'Ai Tools' , path:'/ai-tools'},
  ];

  
  const handleLogout = async () => {
    try {
      await authClient.signOut();
      setIsMobileMenuOpen(false);
      router.push('/login'); 
      router.refresh(); 
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-slate-950/80 backdrop-blur-md border-b border-slate-900 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          
         
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-2xl font-black bg-gradient-to-r from-violet-400 via-fuchsia-400 to-emerald-400 bg-clip-text text-transparent tracking-wider">
              SYNAPSE.AI
            </Link>
          </div>

       
          <div className="hidden md:flex space-x-6 items-center">
            {/* Public paths display */}
            {publicLinks.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  pathname === link.path
                    ? 'bg-emerald-950/40 text-emerald-400 border border-emerald-500/20'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900'
                }`}
              >
                {link.name}
              </Link>
            ))}

            {/* Session protected paths visibility mapping conditional check logic */}
            {session && protectedLinks.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  pathname === link.path
                    ? 'bg-violet-950/40 text-violet-400 border border-violet-500/20'
                    : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Action Trigger Buttons Auth context for Desktop platforms */}
          <div className="hidden md:flex items-center space-x-4">
            {isPending ? (
              <div className="w-20 h-9 bg-slate-900 border border-slate-800 rounded-lg animate-pulse" />
            ) : session ? (
              <div className="flex items-center space-x-4">
                <span className="text-xs text-slate-400 border border-violet-500/30 bg-violet-950/20 px-3 py-1.5 rounded-full">
                  ⚡ User Active
                </span>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-slate-300 hover:text-rose-400 border border-slate-800 hover:border-rose-950 bg-slate-900/40 hover:bg-rose-950/20 rounded-lg transition-all"
                >
                  <FiLogOut className="text-sm" /> Log out
                </button>
              </div>
            ) : (
              <>
                <Link
                  href="/login"
                  className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-slate-400 hover:text-white transition-all"
                >
                  Log in
                </Link>
                <Link
                  href="/signup"
                  className="flex items-center gap-1.5 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-slate-950 bg-gradient-to-r from-emerald-400 to-violet-400 hover:from-emerald-300 hover:to-violet-300 rounded-lg shadow-md shadow-emerald-950/20 transition-all"
                >
                  <FiUserPlus className="text-sm" /> Sign up
                </Link>
              </>
            )}
          </div>

          {/* Mobile responsive toggle controller icon markup area */}
          <div className="flex items-center md:hidden">
            <button
              onClick={toggleMenu}
              className="text-slate-400 hover:text-white focus:outline-none p-2 rounded-lg"
            >
              {isMobileMenuOpen ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Responsive Overlay Mobile Drawer Component Stack */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden bg-slate-950/95 backdrop-blur-lg border-t border-slate-900 shadow-xl absolute w-full left-0 top-16"
          >
            <div className="px-4 pt-3 pb-6 space-y-2">
              {/* Public mapping array iteration for smartphones viewports */}
              {publicLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-3 py-2 rounded-md text-base font-medium transition-all ${
                    pathname === link.path
                      ? 'bg-emerald-950/50 text-emerald-400'
                      : 'text-slate-400 hover:text-white hover:bg-slate-900'
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              {/* Private routes conditional evaluation blocks on mobile platforms */}
              {session && protectedLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-3 py-2 rounded-md text-base font-medium transition-all ${
                    pathname === link.path
                      ? 'bg-violet-950/50 text-violet-400'
                      : 'text-slate-400 hover:text-white hover:bg-slate-900'
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              {/* Responsive Bottom Auth action hooks alignment settings */}
              <div className="mt-4 pt-4 border-t border-slate-900">
                {isPending ? (
                   <div className="w-full h-10 bg-slate-900 border border-slate-800 rounded-xl animate-pulse px-3"></div>
                ) : session ? (
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center gap-2 px-3 py-3 text-base font-medium text-rose-400 bg-rose-950/20 border border-rose-900/50 rounded-xl transition-all"
                  >
                    <FiLogOut /> Log out
                  </button>
                ) : (
                  <div className="flex flex-col space-y-2">
                    <Link
                      href="/login"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block text-center px-4 py-3 text-base font-medium text-slate-300 bg-slate-900 border border-slate-800 hover:bg-slate-850 rounded-xl transition-all"
                    >
                      Log in
                    </Link>
                    <Link
                      href="/signup"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block text-center px-4 py-3 text-base font-medium text-slate-950 bg-gradient-to-r from-emerald-400 to-violet-400 font-bold rounded-xl transition-all"
                    >
                      Sign up
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}