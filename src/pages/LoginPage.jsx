import { Link } from 'react-router-dom';
import { FiZap, FiMail, FiLock, FiEye, FiEyeOff, FiGithub } from 'react-icons/fi';
import { FcGoogle } from 'react-icons/fc';
import { useState } from 'react';
import { motion } from 'framer-motion';

export default function LoginPage() {
  const [showPass, setShowPass] = useState(false);

  return (
    <div className="min-h-screen bg-mesh grid-bg flex items-center justify-center px-4 py-12">
      <div className="absolute top-1/3 left-1/4 w-72 h-72 rounded-full opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #5865f2, transparent 70%)', filter: 'blur(60px)' }} />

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
          <h1 className="text-3xl font-bold text-white mb-2">Welcome back</h1>
          <p className="text-slate-400 text-sm">Sign in to continue your interview prep</p>
        </div>

        <div className="glass-card p-8">
          {/* Social logins */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <button className="btn-secondary justify-center py-3 text-sm">
              <FcGoogle size={18} /> Google
            </button>
            <button className="btn-secondary justify-center py-3 text-sm">
              <FiGithub size={18} /> GitHub
            </button>
          </div>
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-slate-500 text-xs">or continue with email</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          <div className="space-y-4">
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
                <input type={showPass ? 'text' : 'password'} placeholder="••••••••" className="input-field pl-11 pr-11" />
                <button onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white transition-colors">
                  {showPass ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                </button>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 rounded" style={{ accentColor: '#5865f2' }} />
                <span className="text-slate-400 text-sm">Remember me</span>
              </label>
              <Link to="/forgot-password" className="text-primary-400 text-sm hover:text-primary-300 transition-colors">
                Forgot password?
              </Link>
            </div>
            <Link to="/dashboard" className="btn-primary w-full justify-center py-3 mt-2 block text-center">
              Sign In
            </Link>
          </div>
        </div>

        <p className="text-center text-slate-400 text-sm mt-6">
          Don't have an account?{' '}
          <Link to="/register" className="text-primary-400 hover:text-primary-300 font-medium transition-colors">Create one free</Link>
        </p>
      </motion.div>
    </div>
  );
}
