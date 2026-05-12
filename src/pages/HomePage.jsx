import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiPlay, FiCheck, FiStar, FiZap, FiTarget, FiTrendingUp, FiShield, FiChevronDown, FiChevronUp } from 'react-icons/fi';
import { useState } from 'react';
import Footer from '../components/common/Footer';
import { testimonials, pricingPlans, faqs, companies, interviewCategories } from '../data/mockData';

const features = [
  { icon: FiZap, title: 'AI-Powered Mock Interviews', desc: 'Simulate real interviews with AI that adapts to your skill level and gives instant feedback.', color: '#5865f2' },
  { icon: FiTarget, title: 'Targeted Practice', desc: '1000+ curated questions across all tech stacks with detailed explanations and hints.', color: '#00d4aa' },
  { icon: FiTrendingUp, title: 'Performance Analytics', desc: 'Track your progress with beautiful dashboards and identify weak areas to focus on.', color: '#f59e0b' },
  { icon: FiShield, title: 'Resume Analyzer', desc: 'Get your resume scored and receive specific suggestions to beat ATS systems.', color: '#8b5cf6' },
];

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay },
});

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState(null);

  return (
    <div className="bg-mesh grid-bg">
      {/* Hero */}
      <section className="min-h-screen flex items-center justify-center px-6 pt-20 relative overflow-hidden">
        {/* Glow orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #5865f2, transparent 70%)', filter: 'blur(60px)' }} />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full opacity-10 pointer-events-none"
          style={{ background: 'radial-gradient(circle, #00d4aa, transparent 70%)', filter: 'blur(60px)' }} />

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div {...fade(0)} className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium mb-8"
            style={{ background: 'rgba(88,101,242,0.15)', border: '1px solid rgba(88,101,242,0.3)', color: '#7a90ff' }}>
            <FiZap size={12} />
            AI-Powered Interview Preparation Platform
          </motion.div>

          <motion.h1 {...fade(0.1)} className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Ace Every{' '}
            <span style={{ background: 'linear-gradient(135deg, #7a90ff, #00d4aa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Tech Interview
            </span>
            {' '}With AI
          </motion.h1>

          <motion.p {...fade(0.2)} className="text-slate-400 text-xl max-w-2xl mx-auto leading-relaxed mb-10">
            Practice with realistic mock interviews, get AI feedback, analyze your resume, and track your progress — all in one place.
          </motion.p>

          <motion.div {...fade(0.3)} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register" className="btn-primary text-base px-8 py-4">
              Start Practicing Free <FiArrowRight />
            </Link>
            <Link to="/dashboard" className="btn-secondary text-base px-8 py-4">
              <FiPlay size={16} /> View Dashboard Demo
            </Link>
          </motion.div>

          <motion.div {...fade(0.4)} className="flex items-center justify-center gap-6 mt-12">
            <div className="flex -space-x-2">
              {['RS','PN','AM','SK'].map((a, i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-dark-900 flex items-center justify-center text-xs font-bold"
                  style={{ background: `hsl(${i * 60 + 220}, 70%, 50%)` }}>{a}</div>
              ))}
            </div>
            <div className="text-sm text-slate-400">
              <span className="text-white font-semibold">10,000+</span> developers trust SmartHire AI
            </div>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => <FiStar key={i} size={14} className="text-yellow-400 fill-yellow-400" />)}
              <span className="text-sm text-slate-400 ml-1">4.9/5</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trusted By */}
      <section className="py-16 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-slate-500 text-sm mb-8">Trusted by developers at</p>
          <div className="flex flex-wrap items-center justify-center gap-8">
            {companies.map(c => (
              <span key={c} className="text-slate-500 hover:text-slate-300 font-semibold text-sm transition-colors cursor-default">{c}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fade()} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Everything you need to{' '}
              <span style={{ background: 'linear-gradient(135deg, #7a90ff, #00d4aa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                get hired
              </span>
            </h2>
            <p className="text-slate-400 text-lg max-w-xl mx-auto">One platform to prepare, practice, and land your dream developer role.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => (
              <motion.div key={i} {...fade(i * 0.1)} className="glass-card p-6 hover:border-primary-500/30 transition-all duration-300 group"
                style={{ cursor: 'default' }}
                whileHover={{ y: -6 }}>
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                  style={{ background: `${f.color}20`, border: `1px solid ${f.color}30` }}>
                  <f.icon size={22} style={{ color: f.color }} />
                </div>
                <h3 className="font-semibold text-white mb-2">{f.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Interview Categories */}
      <section className="py-24 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fade()} className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Practice by{' '}
              <span style={{ background: 'linear-gradient(135deg, #7a90ff, #00d4aa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Category
              </span>
            </h2>
            <p className="text-slate-400 text-lg">Specialized question banks for every tech stack</p>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {interviewCategories.map((cat, i) => (
              <motion.div key={cat.id} {...fade(i * 0.07)}
                whileHover={{ y: -4, scale: 1.01 }}
                className="glass-card p-5 cursor-pointer group transition-all duration-300 hover:border-white/15">
                <div className="flex items-start justify-between mb-4">
                  <span className="text-3xl">{cat.icon}</span>
                  <span className="text-xs px-2 py-0.5 rounded-full font-medium"
                    style={{ background: 'rgba(88,101,242,0.15)', color: '#7a90ff', border: '1px solid rgba(88,101,242,0.25)' }}>
                    {cat.tag}
                  </span>
                </div>
                <h3 className="font-semibold text-white mb-1">{cat.title}</h3>
                <p className="text-slate-500 text-xs mb-3 leading-relaxed">{cat.desc}</p>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>{cat.questions} questions</span>
                  <span className={`px-2 py-0.5 rounded-full ${cat.difficulty === 'Hard' ? 'text-red-400 bg-red-400/10' : cat.difficulty === 'Medium' ? 'text-yellow-400 bg-yellow-400/10' : 'text-green-400 bg-green-400/10'}`}>
                    {cat.difficulty}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fade()} className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Loved by developers</h2>
            <p className="text-slate-400 text-lg">Real stories from people who got hired</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {testimonials.map((t, i) => (
              <motion.div key={i} {...fade(i * 0.1)} className="glass-card p-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(t.rating)].map((_, j) => <FiStar key={j} size={14} className="text-yellow-400" style={{ fill: '#f59e0b' }} />)}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-4">"{t.text}"</p>
                <div className="flex items-center gap-3 mt-auto">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{ background: 'linear-gradient(135deg, #5865f2, #7a90ff)' }}>{t.avatar}</div>
                  <div>
                    <p className="text-white text-sm font-semibold">{t.name}</p>
                    <p className="text-slate-500 text-xs">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 px-6 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <motion.div {...fade()} className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Simple, honest <span style={{ background: 'linear-gradient(135deg, #7a90ff, #00d4aa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>pricing</span></h2>
            <p className="text-slate-400 text-lg">No hidden fees. No surprises.</p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pricingPlans.map((plan, i) => (
              <motion.div key={i} {...fade(i * 0.1)}
                className={`glass-card p-7 relative transition-all duration-300 hover:border-primary-500/40 ${plan.popular ? 'border-primary-500/40' : ''}`}
                style={plan.popular ? { boxShadow: '0 0 40px rgba(88,101,242,0.15)' } : {}}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold text-white"
                    style={{ background: 'linear-gradient(135deg, #5865f2, #7a90ff)' }}>Most Popular</div>
                )}
                <div className="mb-6">
                  <h3 className="text-xl font-bold text-white mb-1">{plan.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-white">₹{plan.price}</span>
                    <span className="text-slate-400 text-sm">/{plan.period}</span>
                  </div>
                </div>
                <div className="space-y-3 mb-7">
                  {plan.features.map((f, j) => (
                    <div key={j} className="flex items-center gap-2">
                      <FiCheck size={14} className="text-accent-400 flex-shrink-0" />
                      <span className="text-slate-300 text-sm">{f}</span>
                    </div>
                  ))}
                </div>
                <Link to="/register" className={plan.popular ? 'btn-primary w-full justify-center' : 'btn-secondary w-full justify-center'}>
                  {plan.cta}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 px-6 border-t border-white/5">
        <div className="max-w-3xl mx-auto">
          <motion.div {...fade()} className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Frequently asked questions</h2>
          </motion.div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div key={i} {...fade(i * 0.05)}
                className="glass-card overflow-hidden cursor-pointer"
                onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                <div className="p-5 flex items-center justify-between">
                  <span className="font-medium text-white text-sm">{faq.q}</span>
                  {openFaq === i ? <FiChevronUp className="text-slate-400 flex-shrink-0" /> : <FiChevronDown className="text-slate-400 flex-shrink-0" />}
                </div>
                {openFaq === i && (
                  <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} className="px-5 pb-5">
                    <p className="text-slate-400 text-sm leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24 px-6">
        <motion.div {...fade()} className="max-w-4xl mx-auto text-center glass-card p-16 relative overflow-hidden">
          <div className="absolute inset-0 opacity-20" style={{ background: 'radial-gradient(circle at center, #5865f2, transparent 70%)' }} />
          <h2 className="text-4xl font-bold text-white mb-4 relative z-10">Ready to ace your next interview?</h2>
          <p className="text-slate-400 text-lg mb-8 relative z-10">Join 10,000+ developers who use SmartHire AI to prepare and win.</p>
          <Link to="/register" className="btn-primary text-base px-10 py-4 relative z-10 inline-flex">
            Get Started Free <FiArrowRight />
          </Link>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
