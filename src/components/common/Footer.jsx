import { Link } from 'react-router-dom';
import { FiZap, FiTwitter, FiLinkedin, FiGithub, FiMail } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-dark-800/50">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: 'linear-gradient(135deg, #5865f2, #00d4aa)' }}>
                <FiZap className="text-white text-sm" />
              </div>
              <span className="font-bold text-lg">
                <span style={{ background: 'linear-gradient(135deg,#7a90ff,#00d4aa)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>SmartHire</span>
                <span className="text-white ml-1">AI</span>
              </span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              AI-powered interview preparation platform helping developers land their dream jobs.
            </p>
            <div className="flex gap-3 mt-6">
              {[FiTwitter, FiLinkedin, FiGithub, FiMail].map((Icon, i) => (
                <button key={i} className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/10 transition-all duration-200">
                  <Icon size={15} />
                </button>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-white text-sm mb-4">Product</h4>
            <div className="space-y-2">
              {['Features', 'Pricing', 'Analytics', 'Resume Analyzer', 'Mock Interviews'].map(l => (
                <Link key={l} to="/" className="block text-slate-400 hover:text-white text-sm transition-colors">{l}</Link>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-white text-sm mb-4">Company</h4>
            <div className="space-y-2">
              {['About', 'Contact', 'Privacy Policy', 'Terms of Service', 'Blog'].map(l => (
                <Link key={l} to={`/${l.toLowerCase().replace(' ', '-')}`} className="block text-slate-400 hover:text-white text-sm transition-colors">{l}</Link>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-white/5 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm">© 2025 SmartHire AI. All rights reserved.</p>
          <p className="text-slate-600 text-xs">Built with ❤️ for developers</p>
        </div>
      </div>
    </footer>
  );
}
