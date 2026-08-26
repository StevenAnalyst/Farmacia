import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import toast from 'react-hot-toast';
import { motion } from 'framer-motion';
import { authService } from '../authService';
import { Pill, User, Mail, Lock, Eye, EyeOff, ArrowRight, ShieldCheck } from 'lucide-react';

const schema = yup.object({
  nombre: yup.string().required('Nombre requerido').min(3, 'Mínimo 3 caracteres'),
  email: yup.string().email('Email inválido').required('Email requerido'),
  password: yup.string().min(6, 'Mínimo 6 caracteres').required('Contraseña requerida'),
  confirmPassword: yup.string()
    .oneOf([yup.ref('password'), null], 'Las contraseñas no coinciden')
    .required('Confirmar contraseña'),
});

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.07, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

const Register = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await authService.register({
        nombre: data.nombre,
        email: data.email,
        password: data.password,
      });
      toast.success('Registro exitoso, ahora inicia sesión');
      navigate('/login');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Error al registrar');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden py-12 px-4 sm:px-6 lg:px-8">
      {/* Fondo animado */}
      <div className="bg-blobs">
        <div className="blob top-[-15%] right-[-5%] h-[420px] w-[420px] bg-violet-600 animate-blob" />
        <div className="blob bottom-[-10%] left-[-10%] h-[380px] w-[380px] bg-cyan-400 animate-blob" style={{ animationDelay: '2s' }} />
        <div className="blob top-[30%] left-[30%] h-[360px] w-[360px] bg-fuchsia-500 animate-blob" style={{ animationDelay: '4s' }} />
      </div>

      <motion.div
        initial="hidden"
        animate="show"
        variants={container}
        className="relative max-w-md w-full"
      >
        <motion.div
          variants={item}
          className="glass relative rounded-3xl shadow-glow-violet p-8 sm:p-10 overflow-hidden"
        >
          <div className="scan-overlay" />
          <div className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-primary-400/10" />
          <motion.div variants={item} className="relative text-center">
            <div className="flex justify-center">
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="bg-gradient-brand p-4 rounded-2xl shadow-glow-violet"
              >
                <Pill className="h-9 w-9 text-ink-950" />
              </motion.div>
            </div>
            <h2 className="mt-5 text-3xl font-display font-extrabold tracking-widest text-white">
              CREAR <span className="bg-clip-text text-transparent bg-gradient-brand">CUENTA</span>
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Regístrate para comenzar a gestionar tu farmacia
            </p>
          </motion.div>

          <form className="mt-8 space-y-4" onSubmit={handleSubmit(onSubmit)}>
            <motion.div variants={item}>
              <label htmlFor="nombre" className="input-label">
                Nombre Completo
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  {...register('nombre')}
                  id="nombre"
                  type="text"
                  placeholder="Juan Pérez"
                  className="input-field pl-11"
                />
              </div>
              {errors.nombre && (
                <p className="mt-1.5 text-sm text-rose-400 animate-shake">{errors.nombre.message}</p>
              )}
            </motion.div>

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
              <label htmlFor="confirmPassword" className="input-label">
                Confirmar Contraseña
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  {...register('confirmPassword')}
                  id="confirmPassword"
                  type={showConfirm ? 'text' : 'password'}
                  placeholder="••••••••"
                  className="input-field pl-11 pr-11"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm((v) => !v)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary-600 transition-colors"
                  tabIndex={-1}
                >
                  {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="mt-1.5 text-sm text-rose-400 animate-shake">{errors.confirmPassword.message}</p>
              )}
            </motion.div>

            <motion.div variants={item} className="pt-2">
              <motion.button
                type="submit"
                disabled={loading}
                whileTap={{ scale: 0.97 }}
                className="btn-primary btn-shine w-full py-3 text-base"
              >
                {loading ? 'Registrando...' : (
                  <>
                    Registrarse
                    <ArrowRight size={18} />
                  </>
                )}
              </motion.button>
            </motion.div>

            <motion.div variants={item} className="text-center">
              <p className="text-sm text-slate-500">
                ¿Ya tienes cuenta?{' '}
                <Link to="/login" className="font-semibold text-primary-600 hover:text-primary-700 transition-colors">
                  Inicia sesión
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
          Tus datos están protegidos
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Register;
