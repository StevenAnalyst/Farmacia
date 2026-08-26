import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useDashboard } from '../hooks/useDashboard';
import DashboardCards from '../components/DashboardCards';
import ProductChart from '../components/ProductChart';
import RecentSales from '../components/RecentSales';
import { ShoppingCart, PackagePlus, RefreshCcw, FileBarChart, Sparkles } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

const quickActions = [
  { icon: ShoppingCart, label: 'Nueva Venta', path: '/ventas', className: 'from-cyan-400 to-blue-500' },
  { icon: PackagePlus, label: 'Agregar Producto', path: '/productos', className: 'from-emerald-400 to-teal-300' },
  { icon: RefreshCcw, label: 'Actualizar Stock', path: '/productos', className: 'from-amber-400 to-orange-400' },
  { icon: FileBarChart, label: 'Ver Reportes', path: '/reportes', className: 'from-violet-500 to-fuchsia-500' },
];

const Dashboard = () => {
  const { stats, loading, error } = useDashboard();
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="spinner spinner-lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-rose-400 py-8">
        Error al cargar el dashboard
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div initial="hidden" animate="show" variants={fadeUp} className="mb-8 flex items-center gap-3">
        <div>
          <h1 className="page-title flex items-center gap-2">
            Dashboard
            <Sparkles className="h-6 w-6 text-violet-400 animate-pulse" />
          </h1>
          <p className="text-slate-400 mt-1">Resumen general de la farmacia</p>
        </div>
      </motion.div>

      {/* Cards */}
      <DashboardCards data={stats} />

      {/* Charts & Tables */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="card p-6"
        >
          <h2 className="text-xl font-display font-bold mb-4 text-white">Productos más vendidos</h2>
          <ProductChart data={stats.productosTop || []} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="card p-6"
        >
          <h2 className="text-xl font-display font-bold mb-4 text-white">Ventas Recientes</h2>
          <RecentSales />
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="card p-6 mt-8"
      >
        <h2 className="text-xl font-display font-bold mb-4 text-white">Acciones Rápidas</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {quickActions.map((action) => (
            <motion.button
              key={action.label}
              onClick={() => navigate(action.path)}
              whileHover={{ y: -4, scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className={`relative overflow-hidden bg-gradient-to-br ${action.className} text-white p-4 rounded-xl shadow-soft hover:shadow-glow-lg transition-shadow flex flex-col items-center justify-center gap-2 font-medium text-sm`}
            >
              <action.icon size={22} />
              {action.label}
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
