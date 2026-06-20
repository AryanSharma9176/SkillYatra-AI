import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Eye, EyeOff, LayoutDashboard, Sparkles } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await login(email, password);
    if (success) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="section-shell flex min-h-screen items-center pt-28 pb-10 sm:pt-32 sm:pb-14">
      <div className="grid w-full gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <div className="glass-card hidden overflow-hidden p-8 xl:block">
          <div className="flex h-full flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 text-indigo-500">
                <Sparkles className="h-5 w-5" />
                <span className="eyebrow">SkillYatra AI</span>
              </div>
              <h1 className="mt-6 max-w-lg text-4xl font-semibold tracking-tight text-[rgb(var(--text))] xl:text-5xl">
                Learn faster with AI-powered roadmaps.
              </h1>
              <p className="mt-5 max-w-lg leading-7 text-[rgb(var(--muted))]">
                A premium learning workspace for roadmaps, mentor chat, project ideas, and progress tracking.
              </p>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-3 text-sm">
              {['Roadmaps', 'Mentor', 'Projects'].map((item) => (
                <div key={item} className="rounded-2xl border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.34)] p-4 text-center font-medium text-[rgb(var(--text))]">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="glass-card p-6 sm:p-8">
          <div className="mb-8">
            <p className="badge-soft">Welcome back</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[rgb(var(--text))]">
              Sign in to continue learning
            </h2>
            <p className="mt-3 leading-7 text-[rgb(var(--muted))]">
              Pick up where you left off and continue building momentum.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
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
            <button type="submit" className="premium-button-primary w-full justify-center">
              Login <LayoutDashboard className="h-4 w-4" />
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[rgb(var(--muted))]">
            Don&apos;t have an account? <Link to="/register" className="font-semibold text-indigo-500 hover:text-indigo-400">Create one</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
