import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiBell, FiShield, FiMonitor, FiUser, FiTrash2 } from 'react-icons/fi';
import DashboardLayout from '../layouts/DashboardLayout';

function Toggle({ value, onChange }) {
  return (
    <button onClick={() => onChange(!value)}
      className="w-11 h-6 rounded-full transition-all duration-300 relative flex-shrink-0"
      style={{ background: value ? 'linear-gradient(135deg, #5865f2, #7a90ff)' : 'rgba(255,255,255,0.1)' }}>
      <div className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all duration-300"
        style={{ left: value ? '22px' : '2px' }} />
    </button>
  );
}

function SettingRow({ label, desc, value, onChange }) {
  return (
    <div className="flex items-center justify-between py-4 border-b border-white/5 last:border-0">
      <div>
        <p className="text-white text-sm font-medium">{label}</p>
        {desc && <p className="text-slate-500 text-xs mt-0.5">{desc}</p>}
      </div>
      <Toggle value={value} onChange={onChange} />
    </div>
  );
}

const themes = [
  { name: 'Deep Space', primary: '#5865f2', accent: '#00d4aa' },
  { name: 'Emerald', primary: '#10b981', accent: '#06b6d4' },
  { name: 'Violet', primary: '#8b5cf6', accent: '#ec4899' },
  { name: 'Amber', primary: '#f59e0b', accent: '#ef4444' },
];

export default function SettingsPage() {
  const [notifications, setNotifications] = useState({ email: true, push: false, weekly: true, tips: true });
  const [privacy, setPrivacy] = useState({ publicProfile: false, showStats: true, shareProgress: false });
  const [appearance, setAppearance] = useState({ animations: true, compactMode: false, highContrast: false });
  const [selectedTheme, setSelectedTheme] = useState(0);

  const fade = (delay = 0) => ({
    initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 },
    transition: { duration: 0.4, delay },
  });

  return (
    <DashboardLayout>
      <div className="max-w-3xl space-y-6">
        <motion.div {...fade(0)}>
          <h1 className="text-3xl font-bold text-white mb-1">Settings</h1>
          <p className="text-slate-400">Manage your account preferences and configuration</p>
        </motion.div>

        {/* Notification Settings */}
        <motion.div {...fade(0.1)} className="glass-card p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: 'rgba(88,101,242,0.15)', border: '1px solid rgba(88,101,242,0.3)' }}>
              <FiBell size={16} style={{ color: '#7a90ff' }} />
            </div>
            <div>
              <h2 className="font-semibold text-white">Notifications</h2>
              <p className="text-slate-500 text-xs">Control how we communicate with you</p>
            </div>
          </div>
          <SettingRow label="Email Notifications" desc="Receive interview reminders and results via email"
            value={notifications.email} onChange={v => setNotifications(p => ({ ...p, email: v }))} />
          <SettingRow label="Push Notifications" desc="Browser push notifications for practice reminders"
            value={notifications.push} onChange={v => setNotifications(p => ({ ...p, push: v }))} />
          <SettingRow label="Weekly Progress Report" desc="Weekly email summary of your interview performance"
            value={notifications.weekly} onChange={v => setNotifications(p => ({ ...p, weekly: v }))} />
          <SettingRow label="Tips & Resources" desc="AI-curated tips and learning resources"
            value={notifications.tips} onChange={v => setNotifications(p => ({ ...p, tips: v }))} />
        </motion.div>

        {/* Appearance */}
        <motion.div {...fade(0.15)} className="glass-card p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: 'rgba(0,212,170,0.15)', border: '1px solid rgba(0,212,170,0.3)' }}>
              <FiMonitor size={16} style={{ color: '#00d4aa' }} />
            </div>
            <div>
              <h2 className="font-semibold text-white">Appearance</h2>
              <p className="text-slate-500 text-xs">Customize your visual experience</p>
            </div>
          </div>

          <div className="mb-5">
            <p className="text-sm font-medium text-white mb-3">Color Theme</p>
            <div className="grid grid-cols-4 gap-3">
              {themes.map((t, i) => (
                <button key={i} onClick={() => setSelectedTheme(i)}
                  className={`p-3 rounded-xl text-center transition-all ${selectedTheme === i ? 'ring-2 ring-white/20' : 'hover:bg-white/5'}`}
                  style={{ background: selectedTheme === i ? 'rgba(255,255,255,0.08)' : 'rgba(255,255,255,0.03)', border: `1px solid ${selectedTheme === i ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.06)'}` }}>
                  <div className="w-6 h-6 rounded-full mx-auto mb-2"
                    style={{ background: `linear-gradient(135deg, ${t.primary}, ${t.accent})` }} />
                  <p className="text-xs text-slate-400">{t.name}</p>
                </button>
              ))}
            </div>
          </div>

          <SettingRow label="Animations" desc="Enable smooth transitions and motion effects"
            value={appearance.animations} onChange={v => setAppearance(p => ({ ...p, animations: v }))} />
          <SettingRow label="Compact Mode" desc="Reduce padding for a denser information layout"
            value={appearance.compactMode} onChange={v => setAppearance(p => ({ ...p, compactMode: v }))} />
          <SettingRow label="High Contrast" desc="Increase text and border contrast"
            value={appearance.highContrast} onChange={v => setAppearance(p => ({ ...p, highContrast: v }))} />
        </motion.div>

        {/* Privacy */}
        <motion.div {...fade(0.2)} className="glass-card p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: 'rgba(139,92,246,0.15)', border: '1px solid rgba(139,92,246,0.3)' }}>
              <FiShield size={16} style={{ color: '#8b5cf6' }} />
            </div>
            <div>
              <h2 className="font-semibold text-white">Privacy</h2>
              <p className="text-slate-500 text-xs">Manage your data and visibility</p>
            </div>
          </div>
          <SettingRow label="Public Profile" desc="Let other users see your profile and achievements"
            value={privacy.publicProfile} onChange={v => setPrivacy(p => ({ ...p, publicProfile: v }))} />
          <SettingRow label="Show Statistics" desc="Display your performance stats on your public profile"
            value={privacy.showStats} onChange={v => setPrivacy(p => ({ ...p, showStats: v }))} />
          <SettingRow label="Share Progress" desc="Contribute anonymized data to improve AI recommendations"
            value={privacy.shareProgress} onChange={v => setPrivacy(p => ({ ...p, shareProgress: v }))} />
        </motion.div>

        {/* Account */}
        <motion.div {...fade(0.25)} className="glass-card p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: 'rgba(245,158,11,0.15)', border: '1px solid rgba(245,158,11,0.3)' }}>
              <FiUser size={16} style={{ color: '#f59e0b' }} />
            </div>
            <div>
              <h2 className="font-semibold text-white">Account</h2>
              <p className="text-slate-500 text-xs">Manage your account and subscription</p>
            </div>
          </div>
          <div className="space-y-3">
            <button className="btn-secondary w-full justify-start py-3 px-4 text-sm">
              Change Password
            </button>
            <button className="btn-secondary w-full justify-start py-3 px-4 text-sm">
              Export My Data
            </button>
            <button className="w-full flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition-all duration-200 border border-red-500/20">
              <FiTrash2 size={14} /> Delete Account
            </button>
          </div>
        </motion.div>

        <motion.div {...fade(0.3)} className="pb-6">
          <button className="btn-primary">Save All Settings</button>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
