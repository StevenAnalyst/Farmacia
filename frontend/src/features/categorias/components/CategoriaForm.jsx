import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

const schema = yup.object({
  nombre: yup.string().required('Nombre requerido').min(3, 'Mínimo 3 caracteres'),
  descripcion: yup.string(),
});

const CategoriaForm = ({ initialData, onSubmit, onCancel }) => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm({
    resolver: yupResolver(schema),
    defaultValues: initialData || {}
  });

  useEffect(() => {
    if (initialData) {
      reset(initialData);
    }
  }, [initialData, reset]);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="input-label">
          Nombre *
        </label>
        <input
          {...register('nombre')}
          type="text"
          className="input-field"
        />
        {errors.nombre && (
          <p className="text-sm text-rose-400 mt-1.5">{errors.nombre.message}</p>
        )}
      </div>

      <div>
        <label className="input-label">
          Descripción
        </label>
        <textarea
          {...register('descripcion')}
          rows="3"
          className="input-field"
        />
        {errors.descripcion && (
          <p className="text-sm text-rose-400 mt-1.5">{errors.descripcion.message}</p>
        )}
      </div>

      <div className="flex justify-end space-x-3 pt-4">
        <button
          type="button"
          onClick={onCancel}
          className="btn-secondary"
        >
          Cancelar
        </button>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-white
            bg-gradient-to-r from-violet-500 to-fuchsia-500 shadow-soft transition-all duration-300 ease-out
            hover:shadow-glow-violet hover:-translate-y-0.5 active:translate-y-0"
        >
          {initialData ? 'Actualizar' : 'Crear'}
        </button>
      </div>
    </form>
  );
};

export default CategoriaForm;