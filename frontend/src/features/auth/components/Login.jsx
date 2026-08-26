import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { authService } from '../authService';
import { useAuth } from '../context/AuthContext';
import { Pill, Mail, Lock, Eye, EyeOff, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

const schema = yup.object({
  email: yup.string().email('Email inválido').required('Email requerido'),
  password: yup.string().min(6, 'Mínimo 6 caracteres').required('Contraseña requerida'),
});

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      const response = await authService.login(data.email, data.password);
      login(response.usuario, response.token);
      toast.success('¡Bienvenido!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Error al iniciar sesión');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden py-12 px-4 sm:px-6 lg:px-8">
      {/* Fondo animado */}
      <div className="bg-blobs">
        <div className="blob top-[-10%] left-[-5%] h-[420px] w-[420px] bg-cyan-400 animate-blob" />
        <div className="blob top-[10%] right-[-10%] h-[380px] w-[380px] bg-fuchsia-500 animate-blob" style={{ animationDelay: '2s' }} />
        <div className="blob bottom-[-15%] left-[20%] h-[420px] w-[420px] bg-violet-600 animate-blob" style={{ animationDelay: '4s' }} />
      </div>

      <motion.div
        initial="hidden"
        animate="show"
        variants={container}
        className="relative max-w-md w-full"
      >
        <motion.div
          variants={item}
          className="glass relative rounded-3xl shadow-glow-lg p-8 sm:p-10 overflow-hidden"
        >
          <div className="scan-overlay" />
          <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-primary-400/10" />
          <motion.div variants={item} className="relative text-center">
            <div className="flex justify-center">
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="relative bg-gradient-brand p-4 rounded-2xl shadow-glow"
              >
                <Pill className="h-9 w-9 text-ink-950" />
                <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-5 w-5 bg-cyan-400 items-center justify-center">
                    <Sparkles className="h-3 w-3 text-ink-950" />
                  </span>
                </span>
              </motion.div>
            </div>
            <h2 className="mt-5 text-3xl font-display font-extrabold tracking-widest text-white">
              FARMACIA<span className="bg-clip-text text-transparent bg-gradient-brand">APP</span>
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Inicia sesión para administrar tu farmacia
            </p>
          </motion.div>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit(onSubmit)}>
            <motion.div variants={item}>
              <label htmlFor="email" className="input-label">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  {...register('email')}
                  id="email"
                  type="email"
                  placeholder="ejemplo@correo.com"
                  className="input-field pl-11"
                />
              </div>
              {errors.email && (
                <p className="mt-1.5 text-sm text-rose-400 animate-shake">{errors.email.message}</p>
              )}
            </motion.div>

            <motion.div variants={item}>
              <label htmlFor="password" className="input-label">
                Contraseña
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  {...register('password')}
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  className="input-field pl-11 pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary-600 transition-colors"
                  tabIndex={-1}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1.5 text-sm text-rose-400 animate-shake">{errors.password.message}</p>
              )}
            </motion.div>

            <motion.div variants={item}>
              <motion.button
                type="submit"
                disabled={loading}
                whileTap={{ scale: 0.97 }}
                className="btn-primary btn-shine w-full py-3 text-base"
              >
                {loading ? (
                  <span className="flex items-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-ink-950" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Cargando...
                  </span>
                ) : (
                  <>
                    Iniciar Sesión
                    <ArrowRight size={18} />
                  </>
                )}
              </motion.button>
            </motion.div>

            <motion.div variants={item} className="text-center">
              <p className="text-sm text-slate-500">
                ¿No tienes cuenta?{' '}
                <Link to="/register" className="font-semibold text-primary-600 hover:text-primary-700 transition-colors">
                  Regístrate aquí
                </Link>
              </p>
            </motion.div>
          </form>
        </motion.div>

        <motion.div
          variants={item}
          className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-400"
        >
          <ShieldCheck size={14} className="text-emerald-400" />
          Conexión segura y datos encriptados
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Login;
