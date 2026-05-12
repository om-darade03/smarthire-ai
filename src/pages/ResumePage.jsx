import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiUpload, FiCheck, FiX, FiAlertCircle, FiTrendingUp } from 'react-icons/fi';
import DashboardLayout from '../layouts/DashboardLayout';

const mockAnalysis = {
  score: 74,
  sections: [
    { name: 'Contact Info', score: 95, status: 'good' },
    { name: 'Work Experience', score: 78, status: 'good' },
    { name: 'Skills Section', score: 60, status: 'warning' },
    { name: 'Education', score: 90, status: 'good' },
    { name: 'Projects', score: 82, status: 'good' },
    { name: 'Keywords & ATS', score: 55, status: 'bad' },
  ],
  presentSkills: ['React.js', 'JavaScript', 'HTML/CSS', 'Spring Boot', 'MySQL', 'REST APIs', 'Git'],
  missingSkills: ['TypeScript', 'Docker', 'AWS/Cloud', 'Redis', 'Kafka', 'GraphQL', 'System Design'],
  suggestions: [
    { type: 'critical', text: 'Add measurable achievements (e.g., "Reduced load time by 40%")' },
    { type: 'critical', text: 'Include more Java/Spring Boot keywords for ATS matching' },
    { type: 'warning', text: 'Add a professional summary at the top' },
    { type: 'warning', text: 'Quantify your BizFlow ERP project impact' },
    { type: 'tip', text: 'Add your GitHub profile link with project statistics' },
    { type: 'tip', text: 'Include certifications section (IBM SQL, Accenture, etc.)' },
  ],
};

const typeConfig = {
  critical: { color: '#ef4444', bg: 'rgba(239,68,68,0.1)', border: 'rgba(239,68,68,0.2)', icon: FiX },
  warning: { color: '#f59e0b', bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.2)', icon: FiAlertCircle },
  tip: { color: '#00d4aa', bg: 'rgba(0,212,170,0.08)', border: 'rgba(0,212,170,0.2)', icon: FiTrendingUp },
};

export default function ResumePage() {
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  const [drag, setDrag] = useState(false);

  const startAnalysis = () => {
    setAnalyzing(true);
    setTimeout(() => { setAnalyzing(false); setAnalyzed(true); }, 2500);
  };

  return (
    <DashboardLayout>
      <div className="max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Resume Analyzer</h1>
          <p className="text-slate-400">Upload your resume to get an AI-powered ATS score and improvement suggestions</p>
        </motion.div>

        {!analyzed ? (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl mx-auto">
            <div
              onDragOver={e => { e.preventDefault(); setDrag(true); }}
              onDragLeave={() => setDrag(false)}
              onDrop={e => { e.preventDefault(); setDrag(false); startAnalysis(); }}
              className={`glass-card p-16 text-center cursor-pointer transition-all duration-300 ${drag ? 'border-primary-500/60 bg-primary-500/5' : 'hover:border-white/20'}`}
              onClick={startAnalysis}
            >
              {analyzing ? (
                <div>
                  <div className="w-16 h-16 rounded-full border-2 border-primary-500/30 border-t-primary-500 animate-spin mx-auto mb-4" />
                  <h3 className="text-white font-semibold text-lg mb-2">Analyzing your resume...</h3>
                  <p className="text-slate-400 text-sm">Running ATS check, skill extraction & scoring</p>
                </div>
              ) : (
                <div>
                  <div className="w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6"
                    style={{ background: 'rgba(88,101,242,0.15)', border: '1px solid rgba(88,101,242,0.3)' }}>
                    <FiUpload size={32} style={{ color: '#7a90ff' }} />
                  </div>
                  <h3 className="text-white font-semibold text-xl mb-2">Drop your resume here</h3>
                  <p className="text-slate-400 text-sm mb-4">or click to browse files</p>
                  <p className="text-slate-600 text-xs">Supports PDF, DOCX, DOC — Max 5MB</p>
                </div>
              )}
            </div>
            <p className="text-center text-slate-500 text-xs mt-4">
              🔒 Your resume is processed securely and never shared with third parties
            </p>
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            {/* Score Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
              {/* Main score */}
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                className="glass-card p-8 flex flex-col items-center justify-center text-center">
                <div className="relative w-36 h-36 mb-4">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="8" />
                    <motion.circle cx="50" cy="50" r="42" fill="none" stroke="#5865f2" strokeWidth="8"
                      strokeLinecap="round"
                      initial={{ strokeDasharray: '0 264' }}
                      animate={{ strokeDasharray: `${(mockAnalysis.score / 100) * 264} 264` }}
                      transition={{ duration: 1.5, ease: 'easeOut' }}
                      style={{ strokeDashoffset: 0 }} />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-4xl font-bold text-white">{mockAnalysis.score}</span>
                    <span className="text-slate-400 text-xs">/ 100</span>
                  </div>
                </div>
                <h3 className="font-bold text-white mb-1">ATS Score</h3>
                <p className="text-yellow-400 text-sm">Good — Room to improve</p>
                <button onClick={() => setAnalyzed(false)} className="btn-secondary mt-4 text-xs py-2 px-4">
                  Upload New Resume
                </button>
              </motion.div>

              {/* Section scores */}
              <div className="glass-card p-6 lg:col-span-2">
                <h3 className="font-semibold text-white mb-4">Section Breakdown</h3>
                <div className="space-y-3">
                  {mockAnalysis.sections.map((s, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <span className="text-slate-300 text-sm w-36 shrink-0">{s.name}</span>
                      <div className="flex-1 h-2 rounded-full bg-white/5">
                        <motion.div initial={{ width: 0 }} animate={{ width: `${s.score}%` }}
                          transition={{ duration: 0.8, delay: i * 0.1 }}
                          className="h-full rounded-full"
                          style={{ background: s.status === 'good' ? '#00d4aa' : s.status === 'warning' ? '#f59e0b' : '#ef4444' }} />
                      </div>
                      <span className="text-sm font-semibold w-10 text-right"
                        style={{ color: s.status === 'good' ? '#00d4aa' : s.status === 'warning' ? '#f59e0b' : '#ef4444' }}>
                        {s.score}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Skills */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="glass-card p-6">
                <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
                  <FiCheck className="text-green-400" /> Detected Skills
                </h3>
                <div className="flex flex-wrap gap-2">
                  {mockAnalysis.presentSkills.map(s => (
                    <span key={s} className="px-3 py-1 rounded-full text-xs font-medium text-green-400"
                      style={{ background: 'rgba(0,212,170,0.1)', border: '1px solid rgba(0,212,170,0.25)' }}>{s}</span>
                  ))}
                </div>
              </div>
              <div className="glass-card p-6">
                <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
                  <FiX className="text-red-400" /> Missing Skills (High Demand)
                </h3>
                <div className="flex flex-wrap gap-2">
                  {mockAnalysis.missingSkills.map(s => (
                    <span key={s} className="px-3 py-1 rounded-full text-xs font-medium text-red-400"
                      style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)' }}>{s}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Suggestions */}
            <div className="glass-card p-6">
              <h3 className="font-semibold text-white mb-4">Improvement Suggestions</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {mockAnalysis.suggestions.map((s, i) => {
                  const cfg = typeConfig[s.type];
                  return (
                    <div key={i} className="flex items-start gap-3 p-4 rounded-xl"
                      style={{ background: cfg.bg, border: `1px solid ${cfg.border}` }}>
                      <cfg.icon size={16} style={{ color: cfg.color, flexShrink: 0, marginTop: 2 }} />
                      <p className="text-sm text-slate-300">{s.text}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </DashboardLayout>
  );
}
