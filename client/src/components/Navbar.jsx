import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  Bell,
  Bot,
  BookOpen,
  ChevronDown,
  CircleUserRound,
  FolderGit2,
  LayoutDashboard,
  LogOut,
  Menu,
  MoonStar,
  Rocket,
  SunMedium,
  Waypoints,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const dropdownRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lastScroll, setLastScroll] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY;
      setHidden(current > 120 && current > lastScroll);
      setLastScroll(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScroll]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = useMemo(() => [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/roadmap', label: 'Roadmap', icon: Waypoints },
    { to: '/resources', label: 'Resources', icon: BookOpen },
    { to: '/projects', label: 'Projects', icon: FolderGit2 },
    { to: '/chat', label: 'AI Mentor', icon: Bot },
  ], []);

  const guestItems = useMemo(() => [
    { to: '/about', label: 'About' },
    { to: '/login', label: 'Login' },
  ], []);

  const navLinkClass = ({ isActive }) => (
    `relative inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
      isActive
        ? 'bg-[rgb(var(--text))] text-[rgb(var(--bg))] shadow-sm'
        : 'text-[rgb(var(--muted))] hover:bg-[rgba(var(--text),0.07)] hover:text-[rgb(var(--text))]'
    }`
  );

  const mobileNavLinkClass = ({ isActive }) => (
    `flex items-center justify-between rounded-2xl border px-4 py-3 text-sm font-medium transition-all duration-300 ${
      isActive
        ? 'border-indigo-500/50 bg-indigo-500/15 text-[rgb(var(--text))]'
        : 'border-[rgb(var(--border))] bg-[rgba(var(--card),0.55)] text-[rgb(var(--muted))] hover:border-indigo-500/40 hover:text-[rgb(var(--text))]'
    }`
  );

  return (
    <nav
      className={`fixed inset-x-0 top-0 z-50 border-b border-[rgb(var(--border))] bg-[rgba(var(--bg),0.78)] shadow-sm shadow-slate-950/5 backdrop-blur-xl transition-transform duration-300 ${
        hidden ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <div className="section-shell">
        <div className="flex h-20 items-center justify-between gap-4">
          <Link to="/" className="group flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-500 via-sky-500 to-emerald-400 text-white shadow-lg shadow-indigo-500/20 transition-transform duration-300 group-hover:-translate-y-0.5">
              <Rocket className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold uppercase tracking-[0.22em] text-[rgb(var(--muted))] sm:text-sm">
                SkillYatra AI
              </p>
              <p className="truncate text-sm font-semibold text-[rgb(var(--text))] sm:text-base">
                AI Learning OS
              </p>
            </div>
          </Link>

          {user ? (
            <div className="hidden items-center gap-1 rounded-full border border-[rgb(var(--border))] bg-[rgba(var(--card),0.72)] p-1 shadow-sm backdrop-blur-xl lg:flex">
              {navItems.map(({ to, label, icon: Icon }) => (
                <NavLink key={to} to={to} className={navLinkClass}>
                  <Icon className="h-4 w-4" />
                  {label}
                  {location.pathname === to ? (
                    <span className="absolute inset-x-4 -bottom-1 h-0.5 rounded-full bg-indigo-500" />
                  ) : null}
                </NavLink>
              ))}
            </div>
          ) : (
            <div className="hidden items-center gap-2 lg:flex">
              {guestItems.map((item) => (
                <NavLink key={item.to} to={item.to} className={navLinkClass}>
                  {item.label}
                </NavLink>
              ))}
              <Link to="/register" className="premium-button-primary">
                Start free
              </Link>
            </div>
          )}

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[rgb(var(--border))] bg-[rgba(var(--card),0.82)] text-[rgb(var(--text))] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-500/50 hover:bg-indigo-500/10"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <SunMedium className="h-4 w-4" /> : <MoonStar className="h-4 w-4" />}
            </button>

            {user ? (
              <>
                <button
                  type="button"
                  className="hidden h-11 w-11 items-center justify-center rounded-xl border border-[rgb(var(--border))] bg-[rgba(var(--card),0.82)] text-[rgb(var(--text))] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-500/50 hover:bg-indigo-500/10 sm:inline-flex"
                  aria-label="Notifications"
                >
                  <Bell className="h-4 w-4" />
                </button>

                <div className="relative hidden sm:block" ref={dropdownRef}>
                  <button
                    type="button"
                    onClick={() => setOpen((current) => !current)}
                    className="flex items-center gap-3 rounded-2xl border border-[rgb(var(--border))] bg-[rgba(var(--card),0.82)] px-3 py-2 text-left shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-500/50 hover:bg-indigo-500/10"
                    aria-expanded={open}
                    aria-haspopup="menu"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-sky-500 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20">
                      {(user?.name || 'U').slice(0, 1).toUpperCase()}
                    </div>
                    <div className="hidden max-w-36 md:block">
                      <p className="truncate text-sm font-semibold text-[rgb(var(--text))]">{user?.name || 'User'}</p>
                      <p className="truncate text-xs text-[rgb(var(--muted))]">{user?.role || 'Learner'}</p>
                    </div>
                    <ChevronDown className={`h-4 w-4 text-[rgb(var(--muted))] transition-transform ${open ? 'rotate-180' : ''}`} />
                  </button>

                  {open ? (
                    <div className="absolute right-0 mt-3 w-72 overflow-hidden rounded-2xl border border-[rgb(var(--border))] bg-[rgba(var(--card),0.96)] p-2 shadow-2xl shadow-slate-950/20 backdrop-blur-xl">
                      <div className="rounded-xl border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.42)] p-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-sky-500 text-sm font-semibold text-white">
                            {(user?.name || 'U').slice(0, 1).toUpperCase()}
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-semibold text-[rgb(var(--text))]">{user?.name}</p>
                            <p className="truncate text-xs text-[rgb(var(--muted))]">{user?.email}</p>
                          </div>
                        </div>
                      </div>
                      <Link
                        to="/profile"
                        className="mt-2 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[rgb(var(--muted))] transition-colors hover:bg-indigo-500/10 hover:text-[rgb(var(--text))]"
                      >
                        <CircleUserRound className="h-4 w-4" />
                        Profile
                      </Link>
                      <Link
                        to="/dashboard"
                        className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-[rgb(var(--muted))] transition-colors hover:bg-indigo-500/10 hover:text-[rgb(var(--text))]"
                      >
                        <LayoutDashboard className="h-4 w-4" />
                        Dashboard
                      </Link>
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-rose-500 transition-colors hover:bg-rose-500/10"
                      >
                        <LogOut className="h-4 w-4" />
                        Logout
                      </button>
                    </div>
                  ) : null}
                </div>
              </>
            ) : null}

            <button
              type="button"
              onClick={() => setMobileOpen((current) => !current)}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[rgb(var(--border))] bg-[rgba(var(--card),0.82)] text-[rgb(var(--text))] shadow-sm transition-all duration-300 hover:border-indigo-500/50 hover:bg-indigo-500/10 lg:hidden"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileOpen ? (
          <div className="pb-4 lg:hidden">
            <div className="rounded-3xl border border-[rgb(var(--border))] bg-[rgba(var(--card),0.94)] p-3 shadow-2xl shadow-slate-950/10 backdrop-blur-xl">
              {user ? (
                <>
                  <div className="mb-3 flex items-center gap-3 rounded-2xl border border-[rgb(var(--border))] bg-[rgba(var(--bg),0.36)] p-3 sm:hidden">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-sky-500 text-sm font-semibold text-white">
                      {(user?.name || 'U').slice(0, 1).toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[rgb(var(--text))]">{user?.name || 'User'}</p>
                      <p className="truncate text-xs text-[rgb(var(--muted))]">{user?.email}</p>
                    </div>
                  </div>
                  <div className="grid gap-2">
                    {navItems.map(({ to, label, icon: Icon }) => (
                      <NavLink key={to} to={to} className={mobileNavLinkClass}>
                        <span className="flex items-center gap-3">
                          <Icon className="h-4 w-4" />
                          {label}
                        </span>
                        {location.pathname === to ? <span className="h-2 w-2 rounded-full bg-indigo-500" /> : null}
                      </NavLink>
                    ))}
                    <NavLink to="/profile" className={mobileNavLinkClass}>
                      <span className="flex items-center gap-3">
                        <CircleUserRound className="h-4 w-4" />
                        Profile
                      </span>
                      {location.pathname === '/profile' ? <span className="h-2 w-2 rounded-full bg-indigo-500" /> : null}
                    </NavLink>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex items-center gap-3 rounded-2xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-left text-sm font-medium text-rose-500 transition-all duration-300 hover:border-rose-500/40"
                    >
                      <LogOut className="h-4 w-4" />
                      Logout
                    </button>
                  </div>
                </>
              ) : (
                <div className="grid gap-2">
                  {guestItems.map((item) => (
                    <NavLink key={item.to} to={item.to} className={mobileNavLinkClass}>
                      {item.label}
                      {location.pathname === item.to ? <span className="h-2 w-2 rounded-full bg-indigo-500" /> : null}
                    </NavLink>
                  ))}
                  <Link to="/register" className="premium-button-primary w-full">
                    Start free
                  </Link>
                </div>
              )}
            </div>
          </div>
        ) : null}
      </div>
    </nav>
  );
};

export default Navbar;
