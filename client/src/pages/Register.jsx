import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-toastify';
import { Eye, EyeOff, Sparkles } from 'lucide-react';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }
    const success = await register(name, email, password);
    if (success) {
      navigate('/onboarding');
    }
  };

  return (
    <div className="section-shell flex min-h-screen items-center pt-28 pb-10 sm:pt-32 sm:pb-14">
      <div className="grid w-full gap-6 xl:grid-cols-[0.95fr_1.05fr]">
        <motion.div initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} className="glass-card p-6 sm:p-8">
          <p className="badge-soft">Create account</p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-[rgb(var(--text))]">
            Start your learning workspace
          </h1>
          <p className="mt-3 leading-7 text-[rgb(var(--muted))]">
            Join a premium AI learning platform designed to keep your roadmap, mentor, and projects in one place.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {['Personalized roadmaps', 'AI mentor chat', 'Project generation', 'Progress tracking'].map((item) => (
              <div key={item} className="rounded-2xl border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.34)] p-4 text-sm font-medium text-[rgb(var(--text))]">
                {item}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} className="glass-card p-6 sm:p-8">
          <div className="mb-8">
            <div className="flex items-center gap-3 text-indigo-500">
              <Sparkles className="h-5 w-5" />
              <span className="eyebrow">SkillYatra AI</span>
            </div>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[rgb(var(--text))]">Create your account</h2>
            <p className="mt-3 leading-7 text-[rgb(var(--muted))]">
              Create one secure account and start generating your learning roadmap.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-[rgb(var(--text))]">Name</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="input-premium" required />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-[rgb(var(--text))]">Email</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="input-premium" required />
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-[rgb(var(--text))]">Password</label>
              <div className="relative">
                <input type={showPassword ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} className="input-premium pr-12" required />
                <button
                  type="button"
                  onClick={() => setShowPassword((current) => !current)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-[rgb(var(--muted))] transition-colors hover:text-[rgb(var(--text))]"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            <div>
              <label className="mb-2 block text-sm font-medium text-[rgb(var(--text))]">Confirm Password</label>
              <div className="relative">
                <input type={showConfirmPassword ? 'text' : 'password'} value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="input-premium pr-12" required />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword((current) => !current)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-2 text-[rgb(var(--muted))] transition-colors hover:text-[rgb(var(--text))]"
                  aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                >
                  {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>
            <button type="submit" className="premium-button-primary w-full justify-center">Register</button>
          </form>

          <p className="mt-6 text-center text-sm text-[rgb(var(--muted))]">
            Already have an account? <Link to="/login" className="font-semibold text-indigo-500 hover:text-indigo-400">Login here</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Register;
