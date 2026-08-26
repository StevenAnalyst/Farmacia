import React from 'react';
import { Edit, Trash2, Package } from 'lucide-react';

const ProductTable = ({ productos, onEdit, onDelete }) => {
  if (productos.length === 0) {
    return (
      <div className="card p-10 text-center animate-fade-in-up">
        <div className="mx-auto h-16 w-16 rounded-2xl bg-primary-50 flex items-center justify-center">
          <Package className="h-8 w-8 text-primary-400" />
        </div>
        <h3 className="mt-4 text-sm font-semibold text-white">No hay productos</h3>
        <p className="mt-1 text-sm text-slate-400">
          Comienza agregando un nuevo producto.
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
            <th>Producto</th>
            <th>Categoría</th>
            <th>Precio</th>
            <th>Stock</th>
            <th>Vencimiento</th>
            <th className="text-right">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {productos.map((producto) => (
            <tr key={producto.id}>
              <td className="text-slate-500">
                #{producto.id}
              </td>
              <td>
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-10 w-10 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center shadow-soft">
                    <Package className="h-5 w-5 text-ink-950" />
                  </div>
                  <div className="ml-4">
                    <div className="text-sm font-semibold text-white">
                      {producto.nombre}
                    </div>
                    {producto.descripcion && (
                      <div className="text-sm text-slate-400 truncate max-w-xs">
                        {producto.descripcion}
                      </div>
                    )}
                  </div>
                </div>
              </td>
              <td className="text-slate-400">
                {producto.categoria_nombre || 'Sin categoría'}
              </td>
              <td className="font-bold text-primary-600">
                ${Number(producto.precio).toFixed(2)}
              </td>
              <td>
                <span className={`badge ${
                  producto.stock < 10
                    ? 'badge-danger'
                    : producto.stock < 20
                    ? 'badge-warning'
                    : 'badge-success'
                }`}>
                  {producto.stock} unidades
                </span>
              </td>
              <td className="text-slate-400">
                {producto.fecha_vencimiento
                  ? new Date(producto.fecha_vencimiento).toLocaleDateString('es-ES')
                  : 'N/A'}
              </td>
              <td className="text-right">
                <button
                  onClick={() => onEdit(producto)}
                  className="btn-icon mr-1"
                >
                  <Edit size={18} />
                </button>
                <button
                  onClick={() => onDelete(producto.id)}
                  className="btn-icon-danger"
                >
                  <Trash2 size={18} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductTable;
