import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useCategorias } from '../hooks/useCategorias';
import CategoriaTable from '../components/CategoriaTable';
import CategoriaForm from '../components/CategoriaForm';
import { Plus, RefreshCw, Tags } from 'lucide-react';

const Categorias = () => {
  const { categorias, loading, createCategoria, updateCategoria, deleteCategoria, fetchCategorias } = useCategorias();
  const [showForm, setShowForm] = useState(false);
  const [editingCategoria, setEditingCategoria] = useState(null);

  const handleEdit = (categoria) => {
    setEditingCategoria(categoria);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar esta categoría?')) {
      await deleteCategoria(id);
    }
  };

  const handleFormSubmit = async (data) => {
    if (editingCategoria) {
      await updateCategoria(editingCategoria.id, data);
    } else {
      await createCategoria(data);
    }
    setShowForm(false);
    setEditingCategoria(null);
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
            <Tags className="h-8 w-8 text-violet-400" />
            Categorías
          </h1>
          <p className="text-slate-400 mt-1">Gestiona las categorías de productos</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={fetchCategorias}
            className="btn-secondary"
          >
            <RefreshCw size={20} />
            Actualizar
          </button>
          <motion.button
            whileTap={{ scale: 0.96 }}
            onClick={() => {
              setEditingCategoria(null);
              setShowForm(true);
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-white
              bg-gradient-to-r from-violet-500 to-fuchsia-500 shadow-soft transition-all duration-300 ease-out
              hover:shadow-glow-violet hover:-translate-y-0.5 active:translate-y-0"
          >
            <Plus size={20} />
            Nueva Categoría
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
          <CategoriaTable
            categorias={categorias}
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
                    {editingCategoria ? 'Editar Categoría' : 'Nueva Categoría'}
                  </h2>
                  <button
                    onClick={() => {
                      setShowForm(false);
                      setEditingCategoria(null);
                    }}
                    className="btn-icon"
                  >
                    ✕
                  </button>
                </div>
                <CategoriaForm
                  initialData={editingCategoria}
                  onSubmit={handleFormSubmit}
                  onCancel={() => {
                    setShowForm(false);
                    setEditingCategoria(null);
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

export default Categorias;
