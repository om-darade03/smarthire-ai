import { motion } from 'framer-motion';
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend
} from 'recharts';
import DashboardLayout from '../layouts/DashboardLayout';
import { performanceData, weeklyProgress, categoryDistribution, skillProgress } from '../data/mockData';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload?.length) {
    return (
      <div className="glass-card px-4 py-3 text-sm">
        <p className="text-slate-400 mb-1">{label}</p>
        {payload.map((p, i) => (
          <p key={i} className="font-semibold" style={{ color: p.color || '#fff' }}>
            {p.name}: {p.value}{p.name === 'score' ? '%' : ''}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, delay },
});

const summaryStats = [
  { label: 'Total Sessions', value: '47', sub: 'All time', color: '#5865f2' },
  { label: 'Best Score', value: '96%', sub: 'React interview', color: '#00d4aa' },
  { label: 'Avg Duration', value: '28 min', sub: 'Per session', color: '#f59e0b' },
  { label: 'Questions Done', value: '342', sub: 'Across all topics', color: '#8b5cf6' },
];

export default function AnalyticsPage() {
  return (
    <DashboardLayout>
      <div className="max-w-7xl space-y-6">
        <motion.div {...fade(0)}>
          <h1 className="text-3xl font-bold text-white mb-1">Analytics</h1>
          <p className="text-slate-400">Deep dive into your interview performance and progress</p>
        </motion.div>

        {/* Summary cards */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          {summaryStats.map((s, i) => (
            <motion.div key={i} {...fade(0.1 + i * 0.05)} className="glass-card p-5" whileHover={{ y: -3 }}>
              <p className="text-slate-400 text-xs mb-2">{s.label}</p>
              <p className="text-3xl font-bold mb-1" style={{ color: s.color }}>{s.value}</p>
              <p className="text-slate-500 text-xs">{s.sub}</p>
            </motion.div>
          ))}
        </div>

        {/* Performance trend + Pie */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <motion.div {...fade(0.25)} className="glass-card p-6 lg:col-span-2">
            <h3 className="font-semibold text-white mb-1">Score Trend (Monthly)</h3>
            <p className="text-slate-500 text-xs mb-5">Your interview score progression over time</p>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="month" tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} domain={[50, 100]} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="score" stroke="#5865f2" strokeWidth={2.5}
                  dot={{ fill: '#5865f2', r: 4, strokeWidth: 0 }}
                  activeDot={{ r: 6, fill: '#7a90ff' }} name="score" />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div {...fade(0.3)} className="glass-card p-6">
            <h3 className="font-semibold text-white mb-1">Category Distribution</h3>
            <p className="text-slate-500 text-xs mb-4">Sessions by interview type</p>
            <ResponsiveContainer width="100%" height={160}>
              <PieChart>
                <Pie data={categoryDistribution} cx="50%" cy="50%" innerRadius={45} outerRadius={70}
                  paddingAngle={4} dataKey="value">
                  {categoryDistribution.map((entry, i) => (
                    <Cell key={i} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-2">
              {categoryDistribution.map((d, i) => (
                <div key={i} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ background: d.fill }} />
                    <span className="text-slate-400">{d.name}</span>
                  </div>
                  <span className="text-slate-300 font-medium">{d.value}%</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Weekly + Skills */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <motion.div {...fade(0.35)} className="glass-card p-6">
            <h3 className="font-semibold text-white mb-1">Weekly Activity</h3>
            <p className="text-slate-500 text-xs mb-5">Interviews & scores this week</p>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={weeklyProgress} barSize={18} barGap={6}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
                <XAxis dataKey="day" tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fill: '#475569', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 11, color: '#475569' }} />
                <Bar dataKey="interviews" fill="#5865f2" radius={[4, 4, 0, 0]} name="interviews" />
                <Bar dataKey="score" fill="#00d4aa" radius={[4, 4, 0, 0]} name="score" />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div {...fade(0.4)} className="glass-card p-6">
            <h3 className="font-semibold text-white mb-5">Skill Mastery Breakdown</h3>
            <div className="space-y-4">
              {skillProgress.map((s, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm text-slate-300">{s.skill}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-500">
                        {s.level >= 80 ? 'Advanced' : s.level >= 60 ? 'Intermediate' : 'Beginner'}
                      </span>
                      <span className="text-sm font-bold" style={{ color: s.color }}>{s.level}%</span>
                    </div>
                  </div>
                  <div className="w-full h-2 rounded-full bg-white/5">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${s.level}%` }}
                      transition={{ duration: 0.9, delay: 0.5 + i * 0.1 }}
                      className="h-full rounded-full" style={{ background: s.color }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-5 p-4 rounded-xl text-sm" style={{ background: 'rgba(88,101,242,0.08)', border: '1px solid rgba(88,101,242,0.2)' }}>
              <p className="text-primary-400 font-semibold mb-1">💡 AI Recommendation</p>
              <p className="text-slate-400">Focus on <span className="text-white font-medium">System Design</span> and <span className="text-white font-medium">DSA</span> — they are your weakest areas and commonly tested in senior roles.</p>
            </div>
          </motion.div>
        </div>

        {/* Completion heatmap-style */}
        <motion.div {...fade(0.45)} className="glass-card p-6">
          <h3 className="font-semibold text-white mb-1">30-Day Practice Heatmap</h3>
          <p className="text-slate-500 text-xs mb-5">Daily interview completions over the past month</p>
          <div className="flex gap-1.5 flex-wrap">
            {Array.from({ length: 30 }, (_, i) => {
              const intensity = Math.random();
              const active = Math.random() > 0.3;
              return (
                <motion.div key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + i * 0.02 }}
                  title={`Day ${i + 1}`}
                  className="w-8 h-8 rounded-lg cursor-pointer transition-all hover:scale-110"
                  style={{
                    background: active
                      ? `rgba(88,101,242,${0.2 + intensity * 0.8})`
                      : 'rgba(255,255,255,0.04)',
                    border: active ? '1px solid rgba(88,101,242,0.4)' : '1px solid rgba(255,255,255,0.05)'
                  }}
                />
              );
            })}
          </div>
          <div className="flex items-center gap-2 mt-4">
            <span className="text-slate-500 text-xs">Less</span>
            {[0.2, 0.4, 0.6, 0.8, 1].map(o => (
              <div key={o} className="w-4 h-4 rounded" style={{ background: `rgba(88,101,242,${o})` }} />
            ))}
            <span className="text-slate-500 text-xs">More</span>
          </div>
        </motion.div>
      </div>
    </DashboardLayout>
  );
}
