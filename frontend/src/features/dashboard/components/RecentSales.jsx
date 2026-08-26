import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Receipt } from 'lucide-react';
import api from '../../../api/axiosConfig';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

const RecentSales = () => {
  const [ventas, setVentas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVentas = async () => {
      try {
        const response = await api.get('/ventas?limit=5');
        setVentas(response.data.slice(0, 5));
      } catch (error) {
        console.error('Error al cargar ventas recientes:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchVentas();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center py-8">
        <div className="spinner" />
      </div>
    );
  }

  if (ventas.length === 0) {
    return <div className="text-slate-500 text-center py-8">No hay ventas recientes</div>;
  }

  return (
    <div className="overflow-hidden">
      <div className="flow-root">
        <ul className="-my-3 divide-y divide-white/5">
          {ventas.map((venta, i) => (
            <motion.li
              key={venta.id}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="py-3 px-2 -mx-2 rounded-xl hover:bg-primary-500/[0.06] transition-colors duration-200"
            >
              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0 h-10 w-10 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-300 flex items-center justify-center text-ink-950 shadow-soft">
                  <Receipt size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-white truncate">
                    Venta #{venta.id}
                  </p>
                  <p className="text-sm text-slate-400 truncate">
                    {venta.usuario_nombre || 'Usuario'}
                  </p>
                </div>
                <div className="flex flex-col items-end">
                  <p className="text-sm font-bold text-primary-600">
                    ${Number(venta.total).toFixed(2) || '0.00'}
                  </p>
                  <p className="text-xs text-slate-500">
                    {format(new Date(venta.fecha), "d 'de' MMMM, HH:mm", { locale: es })}
                  </p>
                </div>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default RecentSales;