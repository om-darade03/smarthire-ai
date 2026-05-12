import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCheck, FiMail, FiMapPin, FiPhone, FiZap, FiArrowRight } from 'react-icons/fi';
import { pricingPlans } from '../data/mockData';
import Footer from '../components/common/Footer';

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 },
  viewport: { once: true }, transition: { duration: 0.5, delay },
});

export function PricingPage() {
  return (
    <div className="bg-mesh grid-bg min-h-screen pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div {...fade()} className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-4">
            Simple, transparent{' '}
            <span style={{ background: 'linear-gradient(135deg, #7a90ff, #00d4aa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              pricing
            </span>
          </h1>
          <p className="text-slate-400 text-lg">Start free. Upgrade when you're ready.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {pricingPlans.map((plan, i) => (
            <motion.div key={i} {...fade(i * 0.1)}
              className={`glass-card p-8 relative transition-all duration-300 hover:border-primary-500/40 ${plan.popular ? 'border-primary-500/40' : ''}`}
              style={plan.popular ? { boxShadow: '0 0 50px rgba(88,101,242,0.15)' } : {}}>
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold text-white"
                  style={{ background: 'linear-gradient(135deg, #5865f2, #7a90ff)' }}>Most Popular</div>
              )}
              <h3 className="text-2xl font-bold text-white mb-1">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-5xl font-bold text-white">₹{plan.price}</span>
                <span className="text-slate-400">/{plan.period}</span>
              </div>
              <div className="space-y-3 mb-8">
                {plan.features.map((f, j) => (
                  <div key={j} className="flex items-center gap-3">
                    <FiCheck size={14} className="text-accent-400 flex-shrink-0" />
                    <span className="text-slate-300 text-sm">{f}</span>
                  </div>
                ))}
              </div>
              <Link to="/register" className={`${plan.popular ? 'btn-primary' : 'btn-secondary'} w-full justify-center`}>
                {plan.cta}
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div {...fade(0.4)} className="glass-card p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-2">Need a custom enterprise plan?</h3>
          <p className="text-slate-400 mb-6">Contact us for bulk licensing, custom integrations, and dedicated support.</p>
          <Link to="/contact" className="btn-primary inline-flex">Contact Sales <FiArrowRight /></Link>
        </motion.div>
      </div>
      <div className="mt-16"><Footer /></div>
    </div>
  );
}

export function AboutPage() {
  const team = [
    { name: 'Aryan Kapoor', role: 'CEO & Co-Founder', avatar: 'AK', bg: '#5865f2' },
    { name: 'Meera Joshi', role: 'CTO & Co-Founder', avatar: 'MJ', bg: '#00d4aa' },
    { name: 'Rohit Verma', role: 'Head of AI', avatar: 'RV', bg: '#8b5cf6' },
    { name: 'Priya Sharma', role: 'Head of Product', avatar: 'PS', bg: '#f59e0b' },
  ];

  return (
    <div className="bg-mesh grid-bg min-h-screen pt-24 pb-16">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div {...fade()} className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-4">
            Built for developers,{' '}
            <span style={{ background: 'linear-gradient(135deg, #7a90ff, #00d4aa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              by developers
            </span>
          </h1>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            We've all been there — nervous before an interview, unsure if we're prepared enough. 
            SmartHire AI exists to make that feeling go away.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {[
            { icon: '🎯', title: 'Our Mission', desc: 'Democratize interview preparation for every developer — regardless of background or resources.' },
            { icon: '🤖', title: 'Our Approach', desc: 'AI-driven practice that adapts to your level, tracks your progress, and gives actionable feedback.' },
            { icon: '🌏', title: 'Our Impact', desc: '10,000+ developers helped, 500+ placed in top tech companies across India and abroad.' },
          ].map((c, i) => (
            <motion.div key={i} {...fade(i * 0.1)} className="glass-card p-6 text-center">
              <div className="text-4xl mb-4">{c.icon}</div>
              <h3 className="font-bold text-white mb-2">{c.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{c.desc}</p>
            </motion.div>
          ))}
        </div>

        <motion.div {...fade(0.3)} className="mb-16">
          <h2 className="text-3xl font-bold text-white text-center mb-10">Meet the Team</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {team.map((t, i) => (
              <motion.div key={i} {...fade(i * 0.08)} className="glass-card p-6 text-center hover:border-white/15 transition-all" whileHover={{ y: -4 }}>
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-bold mx-auto mb-4"
                  style={{ background: `${t.bg}30`, border: `1px solid ${t.bg}40`, color: t.bg }}>
                  {t.avatar}
                </div>
                <p className="font-semibold text-white text-sm">{t.name}</p>
                <p className="text-slate-500 text-xs mt-1">{t.role}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div {...fade(0.4)} className="glass-card p-10 text-center"
          style={{ background: 'linear-gradient(135deg, rgba(88,101,242,0.1), rgba(0,212,170,0.05))', borderColor: 'rgba(88,101,242,0.2)' }}>
          <h2 className="text-3xl font-bold text-white mb-3">Join us on the mission</h2>
          <p className="text-slate-400 mb-6">Help thousands of developers crack their dream jobs.</p>
          <Link to="/register" className="btn-primary inline-flex">Get Started Free <FiArrowRight /></Link>
        </motion.div>
      </div>
      <div className="mt-16"><Footer /></div>
    </div>
  );
}

export function ContactPage() {
  return (
    <div className="bg-mesh grid-bg min-h-screen pt-24 pb-16">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div {...fade()} className="text-center mb-12">
          <h1 className="text-5xl font-bold text-white mb-4">Get in touch</h1>
          <p className="text-slate-400 text-lg">We'd love to hear from you. Drop us a message!</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div {...fade(0.1)} className="glass-card p-8">
            <h2 className="text-xl font-bold text-white mb-6">Send us a message</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">First Name</label>
                  <input className="input-field" placeholder="Om" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Last Name</label>
                  <input className="input-field" placeholder="Darade" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Email</label>
                <input type="email" className="input-field" placeholder="you@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Subject</label>
                <input className="input-field" placeholder="How can we help?" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-1.5">Message</label>
                <textarea rows={5} className="input-field resize-none" placeholder="Tell us more..." />
              </div>
              <button className="btn-primary w-full justify-center">Send Message</button>
            </div>
          </motion.div>

          <motion.div {...fade(0.2)} className="space-y-5">
            {[
              { icon: FiMail, label: 'Email Us', value: 'hello@smarthireai.in', desc: 'We reply within 24 hours' },
              { icon: FiPhone, label: 'Call Us', value: '+91 98765 43210', desc: 'Mon-Fri, 10AM–6PM IST' },
              { icon: FiMapPin, label: 'Office', value: 'Pune, Maharashtra, India', desc: 'By appointment only' },
            ].map(({ icon: Icon, label, value, desc }, i) => (
              <div key={i} className="glass-card p-6 flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(88,101,242,0.15)', border: '1px solid rgba(88,101,242,0.3)' }}>
                  <Icon size={18} style={{ color: '#7a90ff' }} />
                </div>
                <div>
                  <p className="text-slate-400 text-xs mb-0.5">{label}</p>
                  <p className="text-white font-semibold text-sm">{value}</p>
                  <p className="text-slate-500 text-xs mt-0.5">{desc}</p>
                </div>
              </div>
            ))}

            <div className="glass-card p-6">
              <h3 className="font-semibold text-white mb-3 text-sm">Frequently asked topics</h3>
              {['Billing & Subscriptions', 'Technical Issues', 'Feature Requests', 'Partnership Inquiries'].map(t => (
                <p key={t} className="text-slate-400 hover:text-white text-sm py-1.5 cursor-pointer transition-colors border-b border-white/5 last:border-0">
                  → {t}
                </p>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
      <div className="mt-16"><Footer /></div>
    </div>
  );
}

export function NotFoundPage() {
  return (
    <div className="min-h-screen bg-mesh grid-bg flex items-center justify-center text-center px-6">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
        <div className="text-8xl mb-6">🤖</div>
        <h1 className="text-8xl font-bold mb-4"
          style={{ background: 'linear-gradient(135deg, #7a90ff, #00d4aa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          404
        </h1>
        <h2 className="text-2xl font-bold text-white mb-3">Page not found</h2>
        <p className="text-slate-400 mb-8 max-w-md">
          Looks like this page went missing during an interview. Let's get you back to safety.
        </p>
        <div className="flex gap-3 justify-center">
          <Link to="/" className="btn-secondary">Go Home</Link>
          <Link to="/dashboard" className="btn-primary">Open Dashboard</Link>
        </div>
      </motion.div>
    </div>
  );
}
