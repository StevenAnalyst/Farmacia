import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useVentas } from '../hooks/useVentas';
import VentaForm from '../components/VentaForm';
import VentaTable from '../components/VentaTable';
import { Plus, RefreshCw, Receipt } from 'lucide-react';

const Ventas = () => {
  const { ventas, loading, fetchVentas, createVenta, getVentaDetalle } = useVentas();
  const [showForm, setShowForm] = useState(false);

  const handleCreateVenta = async (data) => {
    await createVenta(data);
    setShowForm(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4"
      >
        <div>
          <h1 className="page-title flex items-center gap-2">
            <Receipt className="h-8 w-8 text-emerald-400" />
            Ventas
          </h1>
          <p className="text-slate-400 mt-1">Registro de ventas realizadas</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={fetchVentas}
            className="btn-secondary"
          >
            <RefreshCw size={20} />
            Actualizar
          </button>
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={() => setShowForm(true)}
            className="btn-success"
          >
            <Plus size={20} />
            Nueva Venta
          </motion.button>
        </div>
      </motion.div>

      {loading ? (
        <div className="flex justify-center py-12">
          <div className="spinner spinner-lg" />
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <VentaTable ventas={ventas} getVentaDetalle={getVentaDetalle} />
        </motion.div>
      )}

      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="modal-overlay"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="modal-content max-w-4xl"
            >
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-display font-bold text-white">Nueva Venta</h2>
                  <button
                    onClick={() => setShowForm(false)}
                    className="btn-icon"
                  >
                    ✕
                  </button>
                </div>
                <VentaForm
                  onSubmit={handleCreateVenta}
                  onCancel={() => setShowForm(false)}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Ventas;
