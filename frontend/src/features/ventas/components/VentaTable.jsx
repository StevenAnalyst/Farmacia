import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Eye, ShoppingCart, Calendar, User, CreditCard, DollarSign, Package, X } from 'lucide-react';
import { format } from 'date-fns';
import { es } from 'date-fns/locale';

const VentaTable = ({ ventas, getVentaDetalle }) => {
  const [selectedVenta, setSelectedVenta] = useState(null);
  const [loadingDetalle, setLoadingDetalle] = useState(false);

  const handleVerDetalle = async (venta) => {
    setLoadingDetalle(true);
    try {
      const ventaCompleta = await getVentaDetalle(venta.id);
      setSelectedVenta(ventaCompleta);
    } finally {
      setLoadingDetalle(false);
    }
  };

  if (ventas.length === 0) {
    return (
      <div className="card p-10 text-center animate-fade-in-up">
        <div className="mx-auto h-16 w-16 rounded-2xl bg-emerald-500/10 flex items-center justify-center">
          <ShoppingCart className="h-8 w-8 text-emerald-400" />
        </div>
        <h3 className="mt-4 text-sm font-semibold text-white">No hay ventas</h3>
        <p className="mt-1 text-sm text-slate-400">
          Comienza registrando una nueva venta.
        </p>
      </div>
    );
  }

  return (
    <div className="table-container">
      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Fecha</th>
            <th>Cliente</th>
            <th>Método de Pago</th>
            <th>Total</th>
            <th className="text-right">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {ventas.map((venta) => (
            <tr key={venta.id}>
              <td className="text-slate-500">
                #{venta.id}
              </td>
              <td className="text-slate-200">
                {format(new Date(venta.fecha), "d 'de' MMMM, yyyy HH:mm", { locale: es })}
              </td>
              <td className="text-slate-400">
                {venta.usuario_nombre || 'Usuario'}
              </td>
              <td>
                <span className={`badge ${
                  venta.metodo_pago === 'efectivo' ? 'badge-success' :
                  venta.metodo_pago === 'tarjeta' ? 'badge-info' :
                  'bg-violet-500/10 text-violet-300 ring-1 ring-inset ring-violet-400/30'
                }`}>
                  {venta.metodo_pago || 'N/A'}
                </span>
              </td>
              <td className="font-bold text-primary-600">
                ${Number(venta.total).toFixed(2)}
              </td>
              <td className="text-right">
                <button
                  onClick={() => handleVerDetalle(venta)}
                  disabled={loadingDetalle}
                  className="btn-icon disabled:opacity-50"
                >
                  {loadingDetalle ? (
                    <div className="animate-spin h-5 w-5 border-b-2 border-primary-600 rounded-full"></div>
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal para ver detalles */}
      <AnimatePresence>
        {selectedVenta && (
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
              className="bg-ink-900/95 backdrop-blur-2xl rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col border border-white/10"
              style={{ boxShadow: '0 25px 90px -20px rgba(0, 229, 255, 0.3), 0 0 0 1px rgba(255,255,255,0.04)' }}
            >
              {/* Header del Modal */}
              <div className="relative bg-gradient-brand px-8 py-6 flex justify-between items-center overflow-hidden">
                <div className="bg-blobs">
                  <div className="blob top-[-60%] left-[10%] h-56 w-56 bg-white opacity-10" />
                </div>
                <div className="scan-overlay" />
                <div className="relative flex items-center gap-3">
                  <div className="bg-ink-950/20 p-2 rounded-lg backdrop-blur-sm">
                    <ShoppingCart className="text-ink-950" size={24} />
                  </div>
                  <h2 className="text-2xl font-display font-bold text-ink-950">Detalle de Venta #{selectedVenta.id}</h2>
                </div>
                <button
                  onClick={() => setSelectedVenta(null)}
                  className="relative text-ink-950/70 hover:text-ink-950 transition p-2 hover:bg-ink-950/10 rounded-full"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Contenido del Modal */}
              <div className="flex-1 overflow-y-auto p-8">
                {/* Tarjetas de información */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                  <div className="bg-primary-500/[0.06] border border-primary-400/20 rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <Calendar className="text-primary-600" size={20} />
                      <p className="text-sm text-primary-600/90 font-medium">Fecha</p>
                    </div>
                    <p className="text-lg font-semibold text-white">
                      {format(new Date(selectedVenta.fecha), "d 'de' MMMM", { locale: es })}
                    </p>
                    <p className="text-sm text-slate-400">
                      {format(new Date(selectedVenta.fecha), "HH:mm", { locale: es })}
                    </p>
                  </div>

                  <div className="bg-emerald-400/[0.06] border border-emerald-400/20 rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <User className="text-emerald-400" size={20} />
                      <p className="text-sm text-emerald-300 font-medium">Usuario</p>
                    </div>
                    <p className="text-lg font-semibold text-white">{selectedVenta.usuario_nombre || 'Usuario'}</p>
                  </div>

                  <div className="bg-violet-400/[0.06] border border-violet-400/20 rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <CreditCard className="text-violet-400" size={20} />
                      <p className="text-sm text-violet-300 font-medium">Método de Pago</p>
                    </div>
                    <p className="text-lg font-semibold text-white capitalize">{selectedVenta.metodo_pago || 'N/A'}</p>
                  </div>

                  <div className="bg-amber-400/[0.06] border border-amber-400/20 rounded-xl p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <DollarSign className="text-amber-400" size={20} />
                      <p className="text-sm text-amber-300 font-medium">Total</p>
                    </div>
                    <p className="text-2xl font-bold text-emerald-400">${Number(selectedVenta.total).toFixed(2)}</p>
                  </div>
                </div>

                {/* Lista de Productos */}
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <Package className="text-slate-300" size={20} />
                    <h3 className="text-xl font-display font-bold text-white">Productos</h3>
                  </div>

                  <div className="bg-white/[0.02] rounded-xl border border-white/10 overflow-hidden">
                    <div className="grid grid-cols-12 gap-4 px-6 py-3 bg-white/[0.03] border-b border-white/10 text-xs font-semibold text-primary-600/80 uppercase tracking-wider">
                      <div className="col-span-6">Producto</div>
                      <div className="col-span-2 text-center">Cantidad</div>
                      <div className="col-span-2 text-right">Precio Unitario</div>
                      <div className="col-span-2 text-right">Subtotal</div>
                    </div>

                    {selectedVenta.detalles && selectedVenta.detalles.length > 0 ? (
                      <div className="divide-y divide-white/5">
                        {selectedVenta.detalles.map((detalle, index) => (
                          <div key={index} className="grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-primary-500/[0.05] transition">
                            <div className="col-span-6">
                              <p className="font-medium text-white">{detalle.producto_nombre || `Producto ${detalle.producto_id}`}</p>
                            </div>
                            <div className="col-span-2 text-center">
                              <span className="badge badge-info">
                                {Number(detalle.cantidad)}
                              </span>
                            </div>
                            <div className="col-span-2 text-right text-slate-400 font-medium">
                              ${Number(detalle.precio_unitario).toFixed(2)}
                            </div>
                            <div className="col-span-2 text-right font-bold text-white">
                              ${Number(detalle.subtotal).toFixed(2)}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="px-6 py-8 text-center">
                        <Package className="mx-auto h-12 w-12 text-slate-600 mb-3" />
                        <p className="text-slate-400">No hay detalles disponibles</p>
                      </div>
                    )}
                  </div>

                  {/* Total Final */}
                  {selectedVenta.detalles && selectedVenta.detalles.length > 0 && (
                    <div className="mt-6 flex justify-end">
                      <div className="bg-gradient-to-r from-emerald-400 to-teal-300 text-ink-950 px-8 py-4 rounded-xl shadow-glow-green">
                        <p className="text-sm text-ink-950/70 mb-1">Total</p>
                        <p className="text-3xl font-bold">${Number(selectedVenta.total).toFixed(2)}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default VentaTable;
