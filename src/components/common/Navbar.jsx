import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiMenu, FiX, FiZap } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { label: 'Features', to: '/#features' },
  { label: 'Pricing', to: '/pricing' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isDashboard = pathname.startsWith('/dashboard') || pathname.startsWith('/practice') || 
    pathname.startsWith('/resume') || pathname.startsWith('/analytics') || 
    pathname.startsWith('/profile') || pathname.startsWith('/settings');

  if (isDashboard) return null;

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-dark-800/80 backdrop-blur-xl border-b border-white/5' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #5865f2, #00d4aa)' }}>
            <FiZap className="text-white text-sm" />
          </div>
          <span className="font-bold text-lg">
            <span style={{ background: 'linear-gradient(135deg,#7a90ff,#00d4aa)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>
              SmartHire
            </span>
            <span className="text-white ml-1">AI</span>
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map(l => (
            <Link key={l.label} to={l.to}
              className="text-slate-400 hover:text-white text-sm font-medium transition-colors duration-200">
              {l.label}
            </Link>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Link to="/login" className="btn-secondary py-2 px-5 text-sm">Sign In</Link>
          <Link to="/register" className="btn-primary py-2 px-5 text-sm">Get Started Free</Link>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-slate-400 hover:text-white p-2">
          {mobileOpen ? <FiX size={20} /> : <FiMenu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
            className="md:hidden bg-dark-800/95 backdrop-blur-xl border-b border-white/5 px-6 py-4 flex flex-col gap-3">
            {navLinks.map(l => (
              <Link key={l.label} to={l.to} onClick={() => setMobileOpen(false)}
                className="text-slate-300 hover:text-white py-2 text-sm font-medium">{l.label}</Link>
            ))}
            <div className="flex gap-3 pt-2">
              <Link to="/login" className="btn-secondary py-2 px-4 text-sm flex-1 justify-center">Sign In</Link>
              <Link to="/register" className="btn-primary py-2 px-4 text-sm flex-1 justify-center">Get Started</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
