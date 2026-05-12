import { Link, useLocation } from 'react-router-dom';
import { FiZap, FiGrid, FiMessageSquare, FiFileText, FiBarChart2, FiUser, FiSettings, FiLogOut, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { useApp } from '../../context/AppContext';
import { motion, AnimatePresence } from 'framer-motion';

const navItems = [
  { icon: FiGrid, label: 'Dashboard', to: '/dashboard' },
  { icon: FiMessageSquare, label: 'Practice', to: '/practice' },
  { icon: FiFileText, label: 'Resume', to: '/resume' },
  { icon: FiBarChart2, label: 'Analytics', to: '/analytics' },
  { icon: FiUser, label: 'Profile', to: '/profile' },
  { icon: FiSettings, label: 'Settings', to: '/settings' },
];

export default function Sidebar() {
  const { pathname } = useLocation();
  const { sidebarOpen, toggleSidebar, user } = useApp();

  return (
    <motion.aside
      initial={false}
      animate={{ width: sidebarOpen ? 240 : 72 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className="fixed left-0 top-0 h-screen z-40 flex flex-col"
      style={{ background: 'rgba(13,17,23,0.95)', borderRight: '1px solid rgba(255,255,255,0.06)', backdropFilter: 'blur(20px)' }}
    >
      {/* Logo */}
      <div className="h-16 flex items-center px-5 border-b border-white/5 gap-3">
        <div className="w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #5865f2, #00d4aa)' }}>
          <FiZap className="text-white text-sm" />
        </div>
        <AnimatePresence>
          {sidebarOpen && (
            <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="font-bold text-sm whitespace-nowrap overflow-hidden">
              <span style={{ background: 'linear-gradient(135deg,#7a90ff,#00d4aa)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>
                SmartHire
              </span>
              <span className="text-white ml-1">AI</span>
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map(({ icon: Icon, label, to }) => {
          const active = pathname === to || pathname.startsWith(to + '/');
          return (
            <Link key={to} to={to}>
              <div className={`sidebar-item ${active ? 'active' : ''}`}>
                <Icon size={18} className="flex-shrink-0" />
                <AnimatePresence>
                  {sidebarOpen && (
                    <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                      className="whitespace-nowrap">{label}</motion.span>
                  )}
                </AnimatePresence>
              </div>
            </Link>
          );
        })}
      </nav>

      {/* User area */}
      <div className="px-3 py-4 border-t border-white/5">
        <div className={`flex items-center gap-3 px-3 py-2 rounded-xl ${sidebarOpen ? '' : 'justify-center'}`}>
          <div className="w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold"
            style={{ background: 'linear-gradient(135deg, #5865f2, #7a90ff)' }}>
            {user.avatar}
          </div>
          <AnimatePresence>
            {sidebarOpen && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="flex-1 overflow-hidden">
                <p className="text-xs font-semibold text-white truncate">{user.name}</p>
                <p className="text-xs text-slate-500 truncate">{user.role}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <button onClick={() => {}} className="sidebar-item w-full mt-1 text-red-400 hover:text-red-300 hover:bg-red-500/10">
          <FiLogOut size={16} className="flex-shrink-0" />
          <AnimatePresence>
            {sidebarOpen && (
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                Sign Out
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>

      {/* Collapse toggle */}
      <button onClick={toggleSidebar}
        className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center text-slate-400 hover:text-white transition-colors"
        style={{ background: '#1a2332', border: '1px solid rgba(255,255,255,0.1)' }}>
        {sidebarOpen ? <FiChevronLeft size={12} /> : <FiChevronRight size={12} />}
      </button>
    </motion.aside>
  );
}
