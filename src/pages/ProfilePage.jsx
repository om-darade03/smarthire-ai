import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiEdit2, FiCheck, FiX, FiGithub, FiLinkedin, FiGlobe } from 'react-icons/fi';
import DashboardLayout from '../layouts/DashboardLayout';
import { useApp } from '../context/AppContext';
import { skillProgress, achievements, recentActivity } from '../data/mockData';

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, delay },
});

export default function ProfilePage() {
  const { user } = useApp();
  const [editOpen, setEditOpen] = useState(false);
  const [form, setForm] = useState({
    name: user.name, role: user.role, email: user.email,
    bio: 'BCA graduate | Java Full Stack developer in the making | Building BizFlow ERP',
    github: 'github.com/omdarade', linkedin: 'linkedin.com/in/omdarade', website: 'omdarade.netlify.app',
  });

  return (
    <DashboardLayout>
      <div className="max-w-5xl space-y-6">
        {/* Profile card */}
        <motion.div {...fade(0)} className="glass-card p-8">
          <div className="flex flex-col md:flex-row items-start gap-6">
            <div className="relative">
              <div className="w-24 h-24 rounded-2xl flex items-center justify-center text-3xl font-bold"
                style={{ background: 'linear-gradient(135deg, #5865f2, #00d4aa)' }}>
                {user.avatar}
              </div>
              <div className="absolute -bottom-2 -right-2 w-7 h-7 rounded-full flex items-center justify-center"
                style={{ background: '#00d4aa' }}>
                <FiCheck size={12} className="text-white" />
              </div>
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <h1 className="text-2xl font-bold text-white mb-1">{form.name}</h1>
                  <p className="text-primary-400 font-medium text-sm mb-1">{form.role}</p>
                  <p className="text-slate-400 text-sm mb-3">{form.bio}</p>
                  <div className="flex flex-wrap gap-3">
                    {[
                      { icon: FiGithub, label: form.github },
                      { icon: FiLinkedin, label: form.linkedin },
                      { icon: FiGlobe, label: form.website },
                    ].map(({ icon: Icon, label }, i) => (
                      <a key={i} href="#" className="flex items-center gap-1.5 text-slate-400 hover:text-white text-xs transition-colors">
                        <Icon size={13} /> {label}
                      </a>
                    ))}
                  </div>
                </div>
                <button onClick={() => setEditOpen(true)} className="btn-secondary py-2 px-4 text-sm shrink-0">
                  <FiEdit2 size={14} /> Edit Profile
                </button>
              </div>
            </div>
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-3 gap-4 mt-8 pt-6 border-t border-white/5">
            {[
              { label: 'Interviews', value: user.totalInterviews },
              { label: 'Avg Score', value: `${user.avgScore}%` },
              { label: 'Day Streak', value: user.streak },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <p className="text-2xl font-bold text-white mb-0.5">{s.value}</p>
                <p className="text-slate-400 text-xs">{s.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Skills */}
          <motion.div {...fade(0.15)} className="glass-card p-6">
            <h3 className="font-semibold text-white mb-5">Skill Levels</h3>
            <div className="space-y-3">
              {skillProgress.map((s, i) => (
                <div key={i}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-300">{s.skill}</span>
                    <span style={{ color: s.color }}>{s.level}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/5">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${s.level}%` }}
                      transition={{ duration: 0.8, delay: 0.3 + i * 0.08 }}
                      className="h-full rounded-full" style={{ background: s.color }} />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Achievements */}
          <motion.div {...fade(0.2)} className="glass-card p-6">
            <h3 className="font-semibold text-white mb-5">Achievements</h3>
            <div className="grid grid-cols-3 gap-3">
              {achievements.map((a) => (
                <div key={a.id} className={`p-3 rounded-xl text-center transition-all ${a.earned ? 'opacity-100' : 'opacity-30'}`}
                  style={{ background: a.earned ? 'rgba(88,101,242,0.1)' : 'rgba(255,255,255,0.03)', border: `1px solid ${a.earned ? 'rgba(88,101,242,0.25)' : 'rgba(255,255,255,0.06)'}` }}>
                  <div className="text-2xl mb-1">{a.icon}</div>
                  <p className="text-white text-xs font-semibold leading-tight">{a.title}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Activity timeline */}
        <motion.div {...fade(0.3)} className="glass-card p-6">
          <h3 className="font-semibold text-white mb-5">Activity Timeline</h3>
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-px bg-white/5" />
            <div className="space-y-4">
              {recentActivity.map((a, i) => (
                <div key={a.id} className="flex items-start gap-4 pl-10 relative">
                  <div className="absolute left-0 w-8 h-8 rounded-full flex items-center justify-center text-sm"
                    style={{ background: a.type === 'completed' ? 'rgba(0,212,170,0.15)' : 'rgba(88,101,242,0.15)', border: `1px solid ${a.type === 'completed' ? 'rgba(0,212,170,0.3)' : 'rgba(88,101,242,0.3)'}` }}>
                    {a.icon}
                  </div>
                  <div className="flex-1 flex items-center justify-between py-1">
                    <div>
                      <p className="text-white text-sm font-medium">{a.title}</p>
                      <p className="text-slate-500 text-xs">{a.time}</p>
                    </div>
                    {a.score && (
                      <span className={`text-sm font-bold ${a.score >= 85 ? 'text-green-400' : 'text-yellow-400'}`}>
                        {a.score}%
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Edit modal */}
      {editOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)' }}>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            className="glass-card p-8 w-full max-w-lg">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">Edit Profile</h2>
              <button onClick={() => setEditOpen(false)} className="text-slate-400 hover:text-white p-1"><FiX /></button>
            </div>
            <div className="space-y-4">
              {[
                { label: 'Full Name', key: 'name', type: 'text' },
                { label: 'Role / Title', key: 'role', type: 'text' },
                { label: 'Email', key: 'email', type: 'email' },
              ].map(({ label, key, type }) => (
                <div key={key}>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">{label}</label>
                  <input type={type} value={form[key]} onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))}
                    className="input-field" />
                </div>
              ))}
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Bio</label>
                <textarea value={form.bio} onChange={e => setForm(p => ({ ...p, bio: e.target.value }))}
                  rows={3} className="input-field resize-none" />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setEditOpen(false)} className="btn-secondary flex-1 justify-center">Cancel</button>
              <button onClick={() => setEditOpen(false)} className="btn-primary flex-1 justify-center">Save Changes</button>
            </div>
          </motion.div>
        </div>
      )}
    </DashboardLayout>
  );
}
