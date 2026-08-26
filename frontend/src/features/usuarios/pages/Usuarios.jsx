import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useUsuarios } from '../hooks/useUsuarios';
import UsuarioTable from '../components/UsuarioTable';
import UsuarioForm from '../components/UsuarioForm';
import { Plus, RefreshCw, Shield, UsersRound } from 'lucide-react';
import { useAuth } from '../../auth/context/AuthContext';

const Usuarios = () => {
  const { usuario: currentUser } = useAuth();
  const { usuarios, loading, createUsuario, updateUsuario, deleteUsuario, fetchUsuarios } = useUsuarios();
  const [showForm, setShowForm] = useState(false);
  const [editingUsuario, setEditingUsuario] = useState(null);

  // Solo admin puede ver esta página
  if (currentUser?.rol !== 'admin') {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-amber-400/10 border-l-4 border-amber-400 p-4 rounded-xl shadow-soft backdrop-blur-xl"
        >
          <div className="flex items-center">
            <Shield className="h-6 w-6 text-amber-400 mr-3" />
            <p className="text-amber-300">
              No tienes permiso para ver esta página. Se requiere rol de administrador.
            </p>
          </div>
        </motion.div>
      </div>
    );
  }

  const handleEdit = (usuario) => {
    setEditingUsuario(usuario);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (id === currentUser.id) {
      alert('No puedes eliminar tu propio usuario');
      return;
    }
    if (window.confirm('¿Estás seguro de eliminar este usuario?')) {
      await deleteUsuario(id);
    }
  };

  const handleFormSubmit = async (data) => {
    if (editingUsuario) {
      await updateUsuario(editingUsuario.id, data);
    } else {
      await createUsuario(data);
    }
    setShowForm(false);
    setEditingUsuario(null);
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
            <UsersRound className="h-8 w-8 text-indigo-400" />
            Usuarios
          </h1>
          <p className="text-slate-400 mt-1">Gestiona los usuarios del sistema</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={fetchUsuarios}
            className="btn-secondary"
          >
            <RefreshCw size={20} />
            Actualizar
          </button>
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              setEditingUsuario(null);
              setShowForm(true);
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-white
              bg-gradient-to-r from-indigo-500 to-blue-600 shadow-soft transition-all duration-300 ease-out
              hover:shadow-glow-lg hover:-translate-y-0.5 active:translate-y-0"
          >
            <Plus size={20} />
            Nuevo Usuario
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
          <UsuarioTable
            usuarios={usuarios}
            currentUserId={currentUser?.id}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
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
              className="modal-content max-w-md"
            >
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-display font-bold text-white">
                    {editingUsuario ? 'Editar Usuario' : 'Nuevo Usuario'}
                  </h2>
                  <button
                    onClick={() => {
                      setShowForm(false);
                      setEditingUsuario(null);
                    }}
                    className="btn-icon"
                  >
                    ✕
                  </button>
                </div>
                <UsuarioForm
                  initialData={editingUsuario}
                  onSubmit={handleFormSubmit}
                  onCancel={() => {
                    setShowForm(false);
                    setEditingUsuario(null);
                  }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Usuarios;
