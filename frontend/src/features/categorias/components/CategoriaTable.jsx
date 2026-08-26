import React from 'react';
import { Edit, Trash2, Tag } from 'lucide-react';

const CategoriaTable = ({ categorias, onEdit, onDelete }) => {
  if (categorias.length === 0) {
    return (
      <div className="card p-10 text-center animate-fade-in-up">
        <div className="mx-auto h-16 w-16 rounded-2xl bg-violet-500/10 flex items-center justify-center">
          <Tag className="h-8 w-8 text-violet-400" />
        </div>
        <h3 className="mt-4 text-sm font-semibold text-white">No hay categorías</h3>
        <p className="mt-1 text-sm text-slate-400">
          Comienza agregando una nueva categoría.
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
            <th>Nombre</th>
            <th>Descripción</th>
            <th>Productos</th>
            <th>Creada</th>
            <th className="text-right">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {categorias.map((categoria) => (
            <tr key={categoria.id}>
              <td className="text-slate-500">
                #{categoria.id}
              </td>
              <td>
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-9 w-9 bg-gradient-to-br from-violet-500 to-fuchsia-500 rounded-xl flex items-center justify-center shadow-soft">
                    <Tag className="h-4 w-4 text-white" />
                  </div>
                  <div className="ml-3">
                    <div className="text-sm font-semibold text-white">
                      {categoria.nombre}
                    </div>
                  </div>
                </div>
              </td>
              <td className="text-slate-400 max-w-xs truncate whitespace-normal">
                {categoria.descripcion || '-'}
              </td>
              <td className="text-slate-400">
                {categoria.total_productos || 0}
              </td>
              <td className="text-slate-400">
                {new Date(categoria.created_at).toLocaleDateString('es-ES')}
              </td>
              <td className="text-right">
                <button
                  onClick={() => onEdit(categoria)}
                  className="btn-icon mr-1"
                >
                  <Edit size={18} />
                </button>
                <button
                  onClick={() => onDelete(categoria.id)}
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

export default CategoriaTable;
