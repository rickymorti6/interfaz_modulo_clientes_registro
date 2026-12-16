import React, { useState } from 'react';
import {
  UserPlus,
  Mail,
  Phone,
  User,
  CheckCircle,
  AlertCircle,
  Dog,
  Heart,
  PawPrint,
  ServerCrash
} from 'lucide-react';
import './index.css';

/**
 * @fileoverview Módulo Front-end para el registro y validación de clientes.
 * @project Colitas Conectadas - Sistema de Gestión Veterinaria
 * @evidence GA7-220501096-AA4-EV03 (Componente front-end del proyecto formativo)
 * @author Luis Ricardo Estrada Restrepo - Ficha ADSO 3336047
 */

/** URL base del endpoint REST en el servidor Back-end (Java - puerto 8080). */
const API_CLIENTES_URL = 'http://localhost:8080/api/clientes/registrar';

/** Estado inicial vacío para los campos del formulario de registro. */
const INITIAL_FORM_DATA = {
  nombres: '',
  apellidos: '',
  telefono: '',
  correo: ''
};

/** Configuración declarativa de los campos del formulario (estándar UPPER_SNAKE_CASE). */
const FORM_FIELDS = [
  { id: 'nombres', label: 'Nombres', icon: User, placeholder: 'Luis Ricardo' },
  { id: 'apellidos', label: 'Apellidos', icon: User, placeholder: 'Estrada Restrepo' },
  { id: 'telefono', label: 'Teléfono', icon: Phone, placeholder: '3137671234' },
  { id: 'correo', label: 'Correo Electrónico', icon: Mail, placeholder: 'luis@ejemplo.com' }
];

/**
 * Componente principal que renderiza la interfaz de registro de clientes,
 * ejecuta validaciones en tiempo real y envía los datos mediante Fetch API al Back-end.
 *
 * @component
 * @returns {JSX.Element} Interfaz gráfica del módulo de registro de clientes.
 */
export default function App() {
  // Estados principales del componente (estándar camelCase)
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  /**
   * Valida las reglas de negocio de cada campo antes de enviar la petición HTTP.
   *
   * @returns {Object<string, string>} Objeto con los mensajes de error detectados por campo.
   */
  const validateForm = () => {
    const validationErrors = {};

    if (!formData.nombres.trim()) {
      validationErrors.nombres = 'El nombre es obligatorio';
    }
    if (!formData.apellidos.trim()) {
      validationErrors.apellidos = 'El apellido es obligatorio';
    }

    if (!formData.telefono.trim()) {
      validationErrors.telefono = 'El teléfono es obligatorio';
    } else if (!/^\d{10}$/.test(formData.telefono)) {
      validationErrors.telefono = 'Debe tener exactamente 10 números';
    }

    if (!formData.correo.trim()) {
      validationErrors.correo = 'El correo electrónico es obligatorio';
    } else if (!/\S+@\S+\.\S+/.test(formData.correo)) {
      validationErrors.correo = 'Formato de correo no válido';
    }

    return validationErrors;
  };

  /**
   * Gestiona el envío asíncrono del formulario hacia la API REST del Back-end
   * para persistir el cliente en la base de datos MySQL.
   *
   * @async
   * @param {React.FormEvent<HTMLFormElement>} event - Evento de envío del formulario.
   * @returns {Promise<void>}
   */
  const handleSubmit = async (event) => {
    event.preventDefault();
    setServerError('');

    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsLoading(true);

    try {
      // Petición HTTP POST en formato JSON hacia el controlador REST en el puerto 8080
      const response = await fetch(API_CLIENTES_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        setIsSubmitted(true);
        setErrors({});
        setFormData(INITIAL_FORM_DATA);
      } else {
        setServerError('El servidor rechazó el registro. Verifica los datos o el estado de la base de datos.');
      }
    } catch (error) {
      console.error('Error de conexión con el servidor Back-end:', error);
      setServerError('No se pudo conectar con el servidor en el puerto 8080. Verifica que el Back-end esté activo.');
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Actualiza dinámicamente el estado del formulario al escribir y limpia el error del campo activo.
   *
   * @param {React.ChangeEvent<HTMLInputElement>} event - Evento de cambio en el input.
   */
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));

    if (errors[name]) {
      setErrors((prevErrors) => ({ ...prevErrors, [name]: '' }));
    }
    if (serverError) {
      setServerError('');
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 font-sans text-slate-900">
      <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-200">

        {/* Encabezado de identidad visual veterinaria */}
        <div className="bg-teal-700 p-10 text-white text-center relative overflow-hidden">
          <div className="absolute -top-3.75 -right-3.75 opacity-10 rotate-12">
            <Dog size={120} />
          </div>
          <div className="absolute -bottom-2.5 -left-2.5 opacity-10 -rotate-12">
            <PawPrint size={80} />
          </div>

          <div className="flex justify-center mb-4 relative z-10">
            <div className="bg-white/20 p-4 rounded-full backdrop-blur-md border border-white/30 shadow-inner">
              <UserPlus size={42} strokeWidth={2.5} />
            </div>
          </div>

          <h1 className="text-3xl font-black italic tracking-tighter relative z-10 flex items-center justify-center gap-2">
            Colitas Conectadas <Heart size={20} fill="white" className="animate-pulse" />
          </h1>
          <p className="text-teal-100 text-[10px] mt-1 uppercase font-bold tracking-[0.3em] relative z-10">
            Módulo de Registro de Clientes
          </p>
        </div>

        {/* Cuerpo principal: Pantalla de confirmación o formulario controlado */}
        <div className="p-10">
          {isSubmitted ? (
            <div className="text-center py-6 animate-in fade-in zoom-in duration-500">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full mb-6 border-4 border-white shadow-md">
                <CheckCircle size={54} className="text-green-600" />
              </div>
              <h2 className="text-2xl font-black text-slate-800 mb-2">¡Validación Exitosa!</h2>
              <p className="text-slate-500 text-sm mb-8 leading-relaxed px-4">
                El cliente ha sido verificado y guardado correctamente en la base de datos MySQL.
              </p>
              <button
                type="button"
                onClick={() => setIsSubmitted(false)}
                className="w-full bg-teal-700 hover:bg-teal-800 text-white font-black py-4 rounded-2xl transition-all shadow-lg active:scale-95"
              >
                Registrar Nuevo Cliente
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {/* Alerta visual en caso de fallo de conexión con el servidor */}
              {serverError && (
                <div className="p-3.5 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-start gap-2.5">
                  <ServerCrash size={18} className="shrink-0 mt-0.5 text-red-600" />
                  <span>{serverError}</span>
                </div>
              )}

              {FORM_FIELDS.map((field) => {
                const FieldIcon = field.icon;
                return (
                  <div key={field.id}>
                    <label
                      htmlFor={field.id}
                      className="flex items-center gap-2 text-[10px] font-black text-slate-400 mb-1.5 uppercase tracking-widest"
                    >
                      <FieldIcon size={14} /> {field.label}
                    </label>
                    <input
                      id={field.id}
                      type={field.id === 'correo' ? 'email' : 'text'}
                      name={field.id}
                      value={formData[field.id]}
                      onChange={handleChange}
                      className={`w-full px-5 py-3.5 rounded-2xl border-2 transition-all outline-none text-sm ${
                        errors[field.id]
                          ? 'border-red-200 bg-red-50 focus:border-red-500'
                          : 'border-slate-100 bg-slate-50 focus:border-teal-500 focus:bg-white shadow-sm'
                      }`}
                      placeholder={field.placeholder}
                    />
                    {errors[field.id] && (
                      <p className="text-red-500 text-[10px] mt-1.5 font-bold flex items-center gap-1.5 animate-bounce">
                        <AlertCircle size={10} strokeWidth={3} /> {errors[field.id]}
                      </p>
                    )}
                  </div>
                );
              })}

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-teal-700 hover:bg-teal-800 disabled:bg-slate-400 text-white font-black py-4 rounded-2xl shadow-xl transition-all uppercase tracking-[0.2em] text-xs mt-4 active:scale-[0.98] border-b-4 border-teal-900"
              >
                {isLoading ? 'Guardando en Base de Datos...' : 'Validar y Registrar'}
              </button>
            </form>
          )}
        </div>

        {/* Pie de página institucional */}
        <div className="bg-slate-50 p-6 text-center border-t border-slate-100">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] italic flex items-center justify-center gap-2">
            ADSO 3336047 <span className="w-1.5 h-1.5 bg-teal-600 rounded-full animate-pulse"></span> Luis Estrada Restrepo
          </p>
        </div>
      </div>
    </div>
  );
}