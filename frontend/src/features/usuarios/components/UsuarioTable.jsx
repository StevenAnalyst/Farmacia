import React from 'react';
import { Edit, Trash2, User, Shield } from 'lucide-react';

const UsuarioTable = ({ usuarios, currentUserId, onEdit, onDelete }) => {
  if (usuarios.length === 0) {
    return (
      <div className="card p-10 text-center animate-fade-in-up">
        <div className="mx-auto h-16 w-16 rounded-2xl bg-indigo-500/10 flex items-center justify-center">
          <User className="h-8 w-8 text-indigo-400" />
        </div>
        <h3 className="mt-4 text-sm font-semibold text-white">No hay usuarios</h3>
        <p className="mt-1 text-sm text-slate-400">
          Comienza agregando un nuevo usuario.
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
            <th>Usuario</th>
            <th>Email</th>
            <th>Rol</th>
            <th>Registrado</th>
            <th className="text-right">Acciones</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map((usuario) => (
            <tr key={usuario.id}>
              <td className="text-slate-500">
                #{usuario.id}
              </td>
              <td>
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-10 w-10 bg-gradient-to-br from-indigo-400 to-blue-500 rounded-xl flex items-center justify-center shadow-soft">
                    {usuario.rol === 'admin' ? (
                      <Shield className="h-5 w-5 text-ink-950" />
                    ) : (
                      <User className="h-5 w-5 text-ink-950" />
                    )}
                  </div>
                  <div className="ml-3">
                    <div className="text-sm font-semibold text-white flex items-center">
                      {usuario.nombre}
                      {usuario.id === currentUserId && (
                        <span className="ml-2 badge badge-info">
                          Tú
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </td>
              <td className="text-slate-400">
                {usuario.email}
              </td>
              <td>
                <span className={`badge ${usuario.rol === 'admin' ? 'badge-info' : 'bg-white/10 text-slate-300 ring-1 ring-inset ring-white/10'}`}>
                  {usuario.rol === 'admin' ? 'Administrador' : 'Usuario'}
                </span>
              </td>
              <td className="text-slate-400">
                {new Date(usuario.created_at).toLocaleDateString('es-ES')}
              </td>
              <td className="text-right">
                <button
                  onClick={() => onEdit(usuario)}
                  className="btn-icon mr-1"
                  disabled={usuario.id === currentUserId}
                >
                  <Edit size={18} />
                </button>
                <button
                  onClick={() => onDelete(usuario.id)}
                  className="btn-icon-danger"
                  disabled={usuario.id === currentUserId}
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

export default UsuarioTable;
