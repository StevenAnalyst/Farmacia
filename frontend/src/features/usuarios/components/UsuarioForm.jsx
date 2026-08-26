import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

const schema = yup.object({
  nombre: yup.string().required('Nombre requerido').min(3, 'Mínimo 3 caracteres'),
  email: yup.string().email('Email inválido').required('Email requerido'),
  password: yup.string()
    .when('isEdit', {
      is: false,
      then: schema => schema.required('Contraseña requerida').min(6, 'Mínimo 6 caracteres'),
      otherwise: schema => schema.nullable(),
    }),
  rol: yup.string().required('Rol requerido'),
});

const UsuarioForm = ({ initialData, onSubmit, onCancel }) => {
  const { register, handleSubmit, formState: { errors }, reset, setValue } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { ...initialData, isEdit: !!initialData }
  });

  useEffect(() => {
    if (initialData) {
      reset({ ...initialData, isEdit: true });
    } else {
      reset({ isEdit: false });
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
          Email *
        </label>
        <input
          {...register('email')}
          type="email"
          className="input-field"
        />
        {errors.email && (
          <p className="text-sm text-rose-400 mt-1.5">{errors.email.message}</p>
        )}
      </div>

      {!initialData && (
        <div>
          <label className="input-label">
            Contraseña *
          </label>
          <input
            {...register('password')}
            type="password"
            className="input-field"
          />
          {errors.password && (
            <p className="text-sm text-rose-400 mt-1.5">{errors.password.message}</p>
          )}
        </div>
      )}

      <div>
        <label className="input-label">
          Rol *
        </label>
        <select
          {...register('rol')}
          className="input-field"
        >
          <option value="usuario">Usuario</option>
          <option value="admin">Administrador</option>
        </select>
        {errors.rol && (
          <p className="text-sm text-rose-400 mt-1.5">{errors.rol.message}</p>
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
            bg-gradient-to-r from-indigo-500 to-blue-600 shadow-soft transition-all duration-300 ease-out
            hover:shadow-glow-lg hover:-translate-y-0.5 active:translate-y-0"
        >
          {initialData ? 'Actualizar' : 'Crear'}
        </button>
      </div>
    </form>
  );
};

export default UsuarioForm;