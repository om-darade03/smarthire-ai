import { motion } from 'framer-motion';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { FiArrowUp, FiArrowRight, FiPlay } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import DashboardLayout from '../layouts/DashboardLayout';
import { dashboardStats, weeklyProgress, skillProgress, recentActivity, performanceData } from '../data/mockData';
import { useApp } from '../context/AppContext';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="glass-card px-4 py-3 text-sm">
        <p className="text-slate-400 mb-1">{label}</p>
        <p className="text-white font-semibold">{payload[0].value}{payload[0].name === 'score' ? '%' : ''}</p>
      </div>
    );
  }
  return null;
};

const statColors = {
  primary: { bg: 'rgba(88,101,242,0.15)', border: 'rgba(88,101,242,0.3)', text: '#7a90ff' },
  orange: { bg: 'rgba(245,158,11,0.15)', border: 'rgba(245,158,11,0.3)', text: '#f59e0b' },
  accent: { bg: 'rgba(0,212,170,0.15)', border: 'rgba(0,212,170,0.3)', text: '#00d4aa' },
  purple: { bg: 'rgba(139,92,246,0.15)', border: 'rgba(139,92,246,0.3)', text: '#8b5cf6' },
};

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, delay },
});

export default function DashboardPage() {
  const { user } = useApp();

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-7xl">
        {/* Welcome */}
        <motion.div {...fade(0)} className="glass-card p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
          style={{ background: 'linear-gradient(135deg, rgba(88,101,242,0.12), rgba(0,212,170,0.06))', borderColor: 'rgba(88,101,242,0.2)' }}>
          <div>
            <h1 className="text-2xl font-bold text-white mb-1">Welcome back, {user.name.split(' ')[0]} 👋</h1>
            <p className="text-slate-400 text-sm">You're on a <span className="text-orange-400 font-semibold">{user.streak}-day streak</span> — keep going!</p>
          </div>
          <Link to="/practice" className="btn-primary shrink-0">
            <FiPlay size={16} /> Start Practice
          </Link>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {dashboardStats.map((stat, i) => {
            const c = statColors[stat.color];
            return (
              <motion.div key={i} {...fade(0.1 + i * 0.05)} className="glass-card p-6 hover:border-white/15 transition-all duration-300"
                style={{ cursor: 'default' }} whileHover={{ y: -4 }}>
                <div className="flex items-start justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center text-2xl"
                    style={{ background: c.bg, border: `1px solid ${c.border}` }}>{stat.icon}</div>
                  <span className="flex items-center gap-1 text-xs font-medium text-green-400">
                    <FiArrowUp size={12} />{stat.change}
                  </span>
                </div>
                <p className="text-3xl font-bold text-white mb-1">{stat.value}</p>
                <p className="text-slate-400 text-sm">{stat.label}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Performance line chart */}
          <motion.div {...fade(0.3)} className="glass-card p-6 lg:col-span-2">
            <h3 className="font-semibold text-white mb-1">Performance Over Time</h3>
            <p className="text-slate-500 text-xs mb-5">Average interview score per month</p>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="month" tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} domain={[50, 100]} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="score" stroke="#5865f2" strokeWidth={2.5}
                  dot={{ fill: '#5865f2', r: 3 }} activeDot={{ r: 5, fill: '#7a90ff' }} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Weekly bar chart */}
          <motion.div {...fade(0.35)} className="glass-card p-6">
            <h3 className="font-semibold text-white mb-1">This Week</h3>
            <p className="text-slate-500 text-xs mb-5">Daily practice sessions</p>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={weeklyProgress} barSize={20}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="day" tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="interviews" fill="#00d4aa" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Skills + Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Skill progress */}
          <motion.div {...fade(0.4)} className="glass-card p-6">
            <h3 className="font-semibold text-white mb-5">Skill Progress</h3>
            <div className="space-y-4">
              {skillProgress.map((s, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm text-slate-300">{s.skill}</span>
                    <span className="text-sm font-semibold" style={{ color: s.color }}>{s.level}%</span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/5">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${s.level}%` }}
                      transition={{ duration: 0.8, delay: 0.5 + i * 0.1 }}
                      className="h-full rounded-full" style={{ background: s.color }} />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Recent Activity */}
          <motion.div {...fade(0.45)} className="glass-card p-6">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-semibold text-white">Recent Activity</h3>
              <Link to="/practice" className="text-primary-400 text-xs hover:text-primary-300 flex items-center gap-1">
                View all <FiArrowRight size={12} />
              </Link>
            </div>
            <div className="space-y-3">
              {recentActivity.map((a) => (
                <div key={a.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors">
                  <span className="text-xl">{a.icon}</span>
                  <div className="flex-1">
                    <p className="text-sm text-white font-medium">{a.title}</p>
                    <p className="text-xs text-slate-500">{a.time}</p>
                  </div>
                  {a.score !== null ? (
                    <span className={`text-sm font-bold ${a.score >= 85 ? 'text-green-400' : a.score >= 70 ? 'text-yellow-400' : 'text-red-400'}`}>
                      {a.score}%
                    </span>
                  ) : (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-400">In Progress</span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </DashboardLayout>
  );
}
