import { useApp } from '../context/AppContext';
import Sidebar from '../components/common/Sidebar';
import { FiBell, FiSearch } from 'react-icons/fi';
import { motion } from 'framer-motion';

export default function DashboardLayout({ children }) {
  const { sidebarOpen, user, notifications } = useApp();

  return (
    <div className="min-h-screen flex" style={{ background: '#080b14' }}>
      <Sidebar />
      <motion.main
        animate={{ marginLeft: sidebarOpen ? 240 : 72 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="flex-1 min-h-screen"
      >
        {/* Top bar */}
        <header className="h-16 flex items-center justify-between px-6 border-b border-white/5 sticky top-0 z-30"
          style={{ background: 'rgba(8,11,20,0.9)', backdropFilter: 'blur(20px)' }}>
          <div className="flex items-center gap-3 bg-white/5 rounded-xl px-4 py-2 w-64 border border-white/5">
            <FiSearch className="text-slate-500 text-sm" />
            <input placeholder="Search topics..." className="bg-transparent text-sm text-slate-300 placeholder-slate-600 outline-none w-full" />
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-all">
              <FiBell size={18} />
              {notifications > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 rounded-full text-[10px] font-bold flex items-center justify-center"
                  style={{ background: '#5865f2' }}>{notifications}</span>
              )}
            </button>
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold cursor-pointer"
              style={{ background: 'linear-gradient(135deg, #5865f2, #7a90ff)' }}>
              {user.avatar}
            </div>
          </div>
        </header>
        <div className="p-6">
          {children}
        </div>
      </motion.main>
    </div>
  );
}
