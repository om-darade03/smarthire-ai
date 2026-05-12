import { Link } from 'react-router-dom';
import { FiZap, FiMail, FiLock, FiUser, FiEye, FiEyeOff, FiGithub } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';
import { useState } from 'react';
import { motion } from 'framer-motion';

export function RegisterPage() {
  const [showPass, setShowPass] = useState(false);

  return (
    <div className="min-h-screen bg-mesh grid-bg flex items-center justify-center px-4 py-12">
      <div className="absolute top-1/3 right-1/4 w-72 h-72 rounded-full opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #00d4aa, transparent 70%)', filter: 'blur(60px)' }} />

      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
        className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #5865f2, #00d4aa)' }}>
              <FiZap className="text-white" />
            </div>
            <span className="font-bold text-lg">
              <span style={{ background: 'linear-gradient(135deg,#7a90ff,#00d4aa)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent' }}>SmartHire</span>
              <span className="text-white ml-1">AI</span>
            </span>
          </Link>
          <h1 className="text-3xl font-bold text-white mb-2">Create your account</h1>
          <p className="text-slate-400 text-sm">Start your free interview prep journey</p>
        </div>

        <div className="glass-card p-8">
          <div className="grid grid-cols-2 gap-3 mb-6">
            <button className="btn-secondary justify-center py-3 text-sm"><FcGoogle size={18} /> Google</button>
            <button className="btn-secondary justify-center py-3 text-sm"><FiGithub size={18} /> GitHub</button>
          </div>
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-slate-500 text-xs">or continue with email</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Full Name</label>
              <div className="relative">
                <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 text-sm" />
                <input type="text" placeholder="Om Darade" className="input-field pl-11" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
              <div className="relative">
                <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 text-sm" />
                <input type="email" placeholder="you@example.com" className="input-field pl-11" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
              <div className="relative">
                <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 text-sm" />
                <input type={showPass ? 'text' : 'password'} placeholder="Min. 8 characters" className="input-field pl-11 pr-11" />
                <button onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors">
                  {showPass ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                </button>
              </div>
            </div>
            <label className="flex items-start gap-2 cursor-pointer">
              <input type="checkbox" className="w-4 h-4 rounded mt-0.5" style={{ accentColor: '#5865f2' }} />
              <span className="text-slate-400 text-sm">I agree to the <Link to="/" className="text-primary-400">Terms of Service</Link> and <Link to="/" className="text-primary-400">Privacy Policy</Link></span>
            </label>
            <Link to="/dashboard" className="btn-primary w-full justify-center py-3 block text-center">
              Create Account Free
            </Link>
          </div>
        </div>

        <p className="text-center text-slate-400 text-sm mt-6">
          Already have an account?{' '}
          <Link to="/login" className="text-primary-400 hover:text-primary-300 font-medium transition-colors">Sign in</Link>
        </p>
      </motion.div>
    </div>
  );
}

export function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);

  return (
    <div className="min-h-screen bg-mesh grid-bg flex items-center justify-center px-4">
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #5865f2, #00d4aa)' }}>
              <FiZap className="text-white" />
            </div>
          </Link>
          <h1 className="text-3xl font-bold text-white mb-2">Reset password</h1>
          <p className="text-slate-400 text-sm">Enter your email to receive reset instructions</p>
        </div>
        <div className="glass-card p-8">
          {!sent ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
                <div className="relative">
                  <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 text-sm" />
                  <input type="email" placeholder="you@example.com" className="input-field pl-11" />
                </div>
              </div>
              <button onClick={() => setSent(true)} className="btn-primary w-full justify-center py-3">
                Send Reset Link
              </button>
            </div>
          ) : (
            <div className="text-center py-4">
              <div className="text-5xl mb-4">📬</div>
              <h3 className="text-white font-semibold mb-2">Check your email</h3>
              <p className="text-slate-400 text-sm">We've sent a password reset link to your email address.</p>
            </div>
          )}
        </div>
        <p className="text-center text-slate-400 text-sm mt-6">
          <Link to="/login" className="text-primary-400 hover:text-primary-300 font-medium">← Back to Sign In</Link>
        </p>
      </motion.div>
    </div>
  );
}
