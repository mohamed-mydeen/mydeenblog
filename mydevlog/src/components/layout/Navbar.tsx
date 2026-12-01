import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Menu, X, Command, Home, BookOpen, Globe, Mail, User } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Writing', href: '/blog' },
  { label: 'Daily News', href: '/news' },
  { label: 'About', href: '/about' },
  { label: 'Newsletter', href: '/newsletter' },
];

const BOTTOM_NAV_ITEMS = [
  { label: 'Home', href: '/', icon: Home },
  { label: 'Writing', href: '/blog', icon: BookOpen },
  { label: 'News', href: '/news', icon: Globe },
  { label: 'Newsletter', href: '/newsletter', icon: Mail },
  { label: 'About', href: '/about', icon: User },
];

interface NavbarProps {
  onOpenCommand: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onOpenCommand }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-white dark:bg-ink-950 border-b-2 border-slate-900 dark:border-white/20'
            : 'bg-white/95 dark:bg-ink-950/95 border-b-2 border-slate-900/15 dark:border-white/10'
        }`}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="group flex items-center gap-2.5">
            <img
              src="/favicon.svg"
              alt="Mydeen Dev Logo"
              width={28}
              height={28}
              className="w-7 h-7 rounded-lg shadow-sm group-hover:scale-105 transition-transform duration-200"
            />
            <span className="font-display font-semibold text-slate-900 dark:text-white text-[15px] tracking-tight">
              mydeen<span className="text-indigo-500">.dev</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1.5">
            {NAV_LINKS.map(link => (
              <Link
                key={link.href}
                to={link.href}
                className={`px-3.5 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  pathname === link.href
                    ? 'text-slate-900 dark:text-white bg-slate-100 dark:bg-white/10 font-semibold neo-btn'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenCommand}
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-300 text-[12px] font-medium neo-btn"
              aria-label="Open command palette"
            >
              <Search size={12} />
              <span>Search</span>
              <div className="flex items-center gap-0.5 ml-1">
                <kbd className="flex items-center justify-center w-4 h-4 bg-white dark:bg-ink-800 rounded text-[10px] border border-slate-900/30 dark:border-white/25">
                  <Command size={8} />
                </kbd>
                <kbd className="flex items-center justify-center w-4 h-4 bg-white dark:bg-ink-800 rounded text-[10px] border border-slate-900/30 dark:border-white/25">K</kbd>
              </div>
            </button>
            <button
              onClick={onOpenCommand}
              className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg bg-white dark:bg-ink-900 neo-btn"
              aria-label="Search articles"
            >
              <Search size={16} />
            </button>
            <button
              onClick={() => setMobileOpen(v => !v)}
              className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg bg-white dark:bg-ink-900 neo-btn"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Floating Bottom Navigation Bar */}
      <nav
        aria-label="Mobile bottom navigation"
        className="md:hidden fixed bottom-4 left-4 right-4 z-40 rounded-2xl bg-white dark:bg-ink-900 neo-card px-2 py-2 flex items-center justify-around"
      >
        {BOTTOM_NAV_ITEMS.map(({ label, href, icon: Icon }) => {
          const isActive =
            href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);
          return (
            <Link
              key={href}
              to={href}
              aria-label={label}
              title={label}
              className={`w-11 h-10 rounded-xl flex items-center justify-center transition-all duration-150 ${
                isActive
                  ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-[2px_2px_0_#4f46e5]'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Icon size={18} strokeWidth={isActive ? 2.4 : 2} />
            </Link>
          );
        })}
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-30 bg-white/95 dark:bg-ink-950/95 backdrop-blur-xl border-b border-slate-200/60 dark:border-white/10 md:hidden"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {NAV_LINKS.map(link => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="px-4 py-3 rounded-xl text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <button
                onClick={() => { setMobileOpen(false); onOpenCommand(); }}
                className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
              >
                <Search size={14} />
                Search articles
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
