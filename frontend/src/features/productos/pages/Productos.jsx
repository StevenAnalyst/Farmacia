import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useProductos } from '../hooks/useProductos';
import ProductTable from '../components/ProductTable';
import ProductForm from '../components/ProductForm';
import { Plus, Search, RefreshCw, PackageSearch } from 'lucide-react';

const Productos = () => {
  const {
    productos,
    loading,
    createProducto,
    updateProducto,
    deleteProducto,
    fetchProductos
  } = useProductos();

  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  const handleEdit = (producto) => {
    setEditingProduct(producto);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este producto?')) {
      await deleteProducto(id);
    }
  };

  const handleFormSubmit = async (data) => {
    if (editingProduct) {
      await updateProducto(editingProduct.id, data);
    } else {
      await createProducto(data);
    }
    setShowForm(false);
    setEditingProduct(null);
  };

  const filteredProductos = productos.filter(producto =>
    producto.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    producto.descripcion?.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
            <PackageSearch className="h-8 w-8 text-primary-600" />
            Productos
          </h1>
          <p className="text-slate-400 mt-1">Gestiona el inventario de la farmacia</p>
        </div>
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={() => {
            setEditingProduct(null);
            setShowForm(true);
          }}
          className="btn-primary"
        >
          <Plus size={20} />
          Nuevo Producto
        </motion.button>
      </motion.div>

      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col sm:flex-row gap-4 mb-6"
      >
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 text-slate-400" size={20} />
          <input
            type="text"
            placeholder="Buscar productos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field pl-11"
          />
        </div>
        <button
          onClick={fetchProductos}
          className="btn-secondary"
        >
          <RefreshCw size={20} />
          Actualizar
        </button>
      </motion.div>

      {/* Product Table */}
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="spinner spinner-lg" />
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        >
          <ProductTable
            productos={filteredProductos}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </motion.div>
      )}

      {/* Product Form Modal */}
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
              className="modal-content max-w-2xl"
            >
              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-2xl font-display font-bold text-white">
                    {editingProduct ? 'Editar Producto' : 'Nuevo Producto'}
                  </h2>
                  <button
                    onClick={() => {
                      setShowForm(false);
                      setEditingProduct(null);
                    }}
                    className="btn-icon"
                  >
                    ✕
                  </button>
                </div>
                <ProductForm
                  initialData={editingProduct}
                  onSubmit={handleFormSubmit}
                  onCancel={() => {
                    setShowForm(false);
                    setEditingProduct(null);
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

export default Productos;
