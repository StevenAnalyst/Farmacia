import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useAuth } from '../../auth/context/AuthContext';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  LogOut,
  User,
  Menu,
  X,
  Pill,
  Tag
} from 'lucide-react';

const Navbar = () => {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  if (!usuario) return null;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { path: '/productos', icon: Pill, label: 'Productos' },
    { path: '/categorias', icon: Tag, label: 'Categorías' },
    { path: '/ventas', icon: ShoppingCart, label: 'Ventas' },
    ...(usuario.rol === 'admin' ? [{ path: '/usuarios', icon: Users, label: 'Usuarios' }] : []),
  ];

  const initials = (usuario.nombre || '?')
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  return (
    <nav
      className={`sticky top-0 z-40 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-ink-950/80 backdrop-blur-xl shadow-[0_10px_40px_-15px_rgba(0,229,255,0.25)] border-white/10'
          : 'bg-ink-950/40 backdrop-blur-md border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/dashboard" className="group flex items-center space-x-2.5">
              <span className="relative flex items-center justify-center h-9 w-9 rounded-xl bg-gradient-brand shadow-glow transition-transform duration-300 group-hover:scale-105 group-hover:rotate-6">
                <Package className="h-5 w-5 text-ink-950" />
                <span className="absolute -inset-px rounded-xl ring-1 ring-white/30" />
              </span>
              <span className="text-xl font-display font-extrabold tracking-widest bg-clip-text text-transparent bg-gradient-brand">
                FARMACIA<span className="text-white/90">APP</span>
              </span>
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative flex items-center space-x-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold tracking-wide transition-colors duration-200 ${
                    isActive ? 'text-primary-600' : 'text-slate-400 hover:text-primary-600'
                  }`}
                >
                  <item.icon size={17} />
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 -z-10 rounded-lg bg-primary-500/10 ring-1 ring-primary-400/40 shadow-[0_0_16px_-2px_rgba(0,229,255,0.5)]"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <Link
              to="/perfil"
              className="flex items-center space-x-2 text-slate-300 hover:text-primary-600 transition-colors group"
            >
              <span className="flex items-center justify-center h-8 w-8 rounded-full bg-gradient-brand text-ink-950 text-xs font-bold shadow-glow ring-2 ring-white/20 group-hover:ring-primary-400/60 transition-all">
                {initials || <User size={14} />}
              </span>
              <span className="text-sm font-medium">{usuario.nombre}</span>
            </Link>
            <button
              onClick={handleLogout}
              className="flex items-center space-x-1.5 text-rose-400 hover:text-white hover:bg-rose-500/90 hover:shadow-glow-pink px-3 py-1.5 rounded-lg transition-all duration-200"
            >
              <LogOut size={16} />
              <span className="text-sm font-medium">Salir</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-slate-300 hover:text-primary-600 p-2 rounded-lg hover:bg-white/5 transition-colors"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden bg-ink-950/95 backdrop-blur-xl border-t border-white/10 overflow-hidden"
          >
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navItems.map((item, i) => {
                const isActive = location.pathname === item.path;
                return (
                  <motion.div
                    key={item.path}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <Link
                      to={item.path}
                      className={`flex items-center space-x-2 px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                        isActive ? 'bg-primary-500/10 text-primary-600 ring-1 ring-primary-400/30' : 'text-slate-300 hover:bg-white/5 hover:text-primary-600'
                      }`}
                    >
                      <item.icon size={20} />
                      <span>{item.label}</span>
                    </Link>
                  </motion.div>
                );
              })}
              <Link
                to="/perfil"
                className="flex items-center space-x-2 text-slate-300 hover:bg-white/5 hover:text-primary-600 px-3 py-2.5 rounded-lg text-base font-medium transition-colors"
              >
                <User size={20} />
                <span>Perfil</span>
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-2 text-rose-400 hover:bg-rose-500/10 px-3 py-2.5 rounded-lg text-base font-medium w-full transition-colors"
              >
                <LogOut size={20} />
                <span>Salir</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
