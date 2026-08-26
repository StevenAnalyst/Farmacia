import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../auth/context/AuthContext';
import { authService } from '../../auth/authService';
import { User, Mail, Calendar, Shield, Sparkles } from 'lucide-react';
import toast from 'react-hot-toast';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] },
  }),
};

const Perfil = () => {
  const { usuario } = useAuth();
  const [perfil, setPerfil] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPerfil = async () => {
      try {
        const data = await authService.getPerfil();
        setPerfil(data);
      } catch (error) {
        toast.error('Error al cargar perfil');
      } finally {
        setLoading(false);
      }
    };
    fetchPerfil();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="spinner spinner-lg" />
      </div>
    );
  }

  const initials = (perfil?.nombre || '?')
    .split(' ')
    .map((n) => n[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const infoItems = [
    { icon: User, label: 'Nombre', value: perfil?.nombre },
    { icon: Mail, label: 'Email', value: perfil?.email },
    {
      icon: Shield,
      label: 'Rol',
      value: (
        <span className={`badge ${perfil?.rol === 'admin' ? 'badge-info' : 'badge-success'}`}>
          {perfil?.rol === 'admin' ? 'Administrador' : 'Usuario'}
        </span>
      ),
    },
    {
      icon: Calendar,
      label: 'Miembro desde',
      value: perfil?.created_at
        ? new Date(perfil.created_at).toLocaleDateString('es-ES', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })
        : 'N/A',
    },
  ];

  const stats = [
    { label: 'Rol', value: perfil?.rol === 'admin' ? 'Administrador' : 'Usuario', className: 'from-cyan-400/10 to-cyan-400/5 text-cyan-300' },
    { label: 'ID de Usuario', value: `#${perfil?.id}`, className: 'from-emerald-400/10 to-emerald-400/5 text-emerald-300' },
    { label: 'Estado', value: 'Activo', className: 'from-violet-400/10 to-violet-400/5 text-violet-300' },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <motion.div
        initial="hidden"
        animate="show"
        custom={0}
        variants={fadeUp}
        className="card"
      >
        <div className="relative bg-gradient-brand px-6 py-10 overflow-hidden">
          <div className="bg-blobs">
            <div className="blob top-[-40%] left-[10%] h-64 w-64 bg-white opacity-20" />
            <div className="blob bottom-[-50%] right-[5%] h-64 w-64 bg-cyan-300 opacity-20" style={{ animationDelay: '2s' }} />
          </div>
          <div className="scan-overlay" />
          <div className="relative flex items-center">
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="h-20 w-20 rounded-2xl bg-ink-950/80 shadow-glow flex items-center justify-center text-2xl font-display font-extrabold text-primary-600 ring-4 ring-white/20"
            >
              {initials}
            </motion.div>
            <div className="ml-5">
              <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-ink-950 flex items-center gap-2">
                {perfil?.nombre}
                <Sparkles className="h-5 w-5 text-ink-950/70" />
              </h1>
              <p className="text-ink-950/70 font-semibold">Mi Perfil</p>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {infoItems.map((info, i) => (
              <motion.div
                key={info.label}
                initial="hidden"
                animate="show"
                custom={i + 1}
                variants={fadeUp}
                className="flex items-center space-x-3 p-3 rounded-xl hover:bg-white/5 transition-colors"
              >
                <div className="flex-shrink-0 h-10 w-10 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center">
                  <info.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm text-slate-400">{info.label}</p>
                  <p className="font-semibold text-white">{info.value}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="border-t border-white/10 pt-6">
            <h3 className="text-lg font-display font-bold text-white mb-4">Estadísticas</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial="hidden"
                  animate="show"
                  custom={i + 5}
                  variants={fadeUp}
                  whileHover={{ y: -4 }}
                  className={`bg-gradient-to-br ${s.className} p-4 rounded-xl border border-white/10`}
                >
                  <p className="text-sm opacity-80">{s.label}</p>
                  <p className="text-lg font-display font-bold mt-0.5">{s.value}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Perfil;
