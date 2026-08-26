import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Package, Users, DollarSign, ShoppingCart, TrendingUp, TrendingDown } from 'lucide-react';

const easeOutExpo = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

const CountUp = ({ value, formatter = (n) => n, duration = 1200 }) => {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let start = null;
    let frame;
    const target = Number(value) || 0;

    const step = (timestamp) => {
      if (start === null) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      setDisplay(target * easeOutExpo(progress));
      if (progress < 1) frame = requestAnimationFrame(step);
    };

    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [value, duration]);

  return <>{formatter(display)}</>;
};

const containerVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
};

const DashboardCards = ({ data }) => {
  const cards = [
    {
      icon: Package,
      label: 'Total Productos',
      value: data.totalProductos || 0,
      formatter: (n) => Math.round(n).toLocaleString('es-ES'),
      iconClass: 'stat-icon-blue',
      change: '+12%',
      trend: 'up',
    },
    {
      icon: Users,
      label: 'Usuarios',
      value: data.totalUsuarios || 0,
      formatter: (n) => Math.round(n).toLocaleString('es-ES'),
      iconClass: 'stat-icon-green',
      change: '+5%',
      trend: 'up',
    },
    {
      icon: DollarSign,
      label: 'Ventas Hoy',
      value: data.ventasHoy || 0,
      formatter: (n) => `$${n.toFixed(2)}`,
      iconClass: 'stat-icon-yellow',
      change: '+8%',
      trend: 'up',
    },
    {
      icon: ShoppingCart,
      label: 'Total Ventas',
      value: data.totalVentas || 0,
      formatter: (n) => Math.round(n).toLocaleString('es-ES'),
      iconClass: 'stat-icon-purple',
      change: '-3%',
      trend: 'down',
    },
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
    >
      {cards.map((card, index) => (
        <motion.div
          key={index}
          variants={cardVariants}
          whileHover={{ y: -6 }}
          className="stat-card group"
        >
          <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-gradient-brand opacity-[0.06] group-hover:opacity-[0.12] transition-opacity duration-300" />
          <div className="relative flex items-center justify-between">
            <div>
              <p className="text-slate-400 text-sm font-medium tracking-wide">{card.label}</p>
              <p className="text-2xl font-display font-extrabold text-white mt-2 tabular-nums">
                <CountUp value={card.value} formatter={card.formatter} />
              </p>
              <div className="flex items-center mt-2">
                {card.trend === 'up' ? (
                  <TrendingUp className="text-emerald-400" size={16} />
                ) : (
                  <TrendingDown className="text-rose-400" size={16} />
                )}
                <span className={`text-sm font-semibold ml-1 ${
                  card.trend === 'up' ? 'text-emerald-400' : 'text-rose-400'
                }`}>
                  {card.change}
                </span>
                <span className="text-slate-500 text-sm ml-1">vs mes anterior</span>
              </div>
            </div>
            <div className={`stat-icon ${card.iconClass} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6`}>
              <card.icon size={24} />
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default DashboardCards;
