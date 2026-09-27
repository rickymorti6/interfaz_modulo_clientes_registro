import React, { useState } from 'react';
import { UserPlus, Mail, Phone, User, CheckCircle, AlertCircle, Dog, Heart, PawPrint } from 'lucide-react';
import './index.css';

/**
 * Project: Colitas Conectadas 🐾
 * Module: Client Registration and Data Validation (GA7-220501096-AA2-EV02)
 * Apprentice: Luis Ricardo Estrada Restrepo
 * Aesthetic: Professional Veterinary
 */

export default function App() {
  const [formData, setFormData] = useState({
    nombres: '',
    apellidos: '',
    telefono: '',
    correo: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Technical validation for ADSO requirements
  const validateForm = () => {
    let newErrors = {};
    if (!formData.nombres.trim()) newErrors.nombres = "El nombre es obligatorio";
    if (!formData.apellidos.trim()) newErrors.apellidos = "El apellido es obligatorio";
    
    if (!formData.telefono.trim()) {
      newErrors.telefono = "El teléfono es obligatorio";
    } else if (!/^\d{10}$/.test(formData.telefono)) {
      newErrors.telefono = "Debe tener exactamente 10 números";
    }

    if (!formData.correo.trim()) {
      newErrors.correo = "El correo electrónico es obligatorio";
    } else if (!/\S+@\S+\.\S+/.test(formData.correo)) {
      newErrors.correo = "Formato de correo no válido";
    }
    return newErrors;
  };

  // Función actualizada con Fetch para conectar al Backend
  const handleSubmit = async (e) => {
    e.preventDefault();
    const valErrors = validateForm();
    
    if (Object.keys(valErrors).length === 0) {
      try {
        // Petición HTTP al servidor Java en el puerto 8080
        const response = await fetch('http://localhost:8080/api/clientes/registrar', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData)
        });

        if (response.ok) {
          setIsSubmitted(true);
          setErrors({});
          // Limpiamos el formulario para el siguiente registro
          setFormData({ nombres: '', apellidos: '', telefono: '', correo: '' });
        } else {
          alert("Hubo un error al guardar en la base de datos.");
        }
      } catch (error) {
        console.error("Error de conexión con el backend:", error);
        alert("No se pudo conectar con el servidor Java. Verifica que esté encendido.");
      }
    } else {
      setErrors(valErrors);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 font-sans text-slate-900">
      <div className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-200">
        
        {/* Visual Identity Banner with Veterinary Aesthetic */}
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

        <div className="p-10">
          {isSubmitted ? (
            <div className="text-center py-6 animate-in fade-in zoom-in duration-500">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full mb-6 border-4 border-white shadow-md">
                <CheckCircle size={54} className="text-green-600" />
              </div>
              <h2 className="text-2xl font-black text-slate-800 mb-2">¡Validación Exitosa!</h2>
              <p className="text-slate-500 text-sm mb-8 leading-relaxed px-4">
                El cliente ha sido verificado y guardado correctamente en la base de datos.
              </p>
              <button 
                onClick={() => setIsSubmitted(false)}
                className="w-full bg-teal-700 hover:bg-teal-800 text-white font-black py-4 rounded-2xl transition-all shadow-lg active:scale-95"
              >
                Registrar Nuevo Cliente
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {[
                { id: 'nombres', label: 'Nombres', icon: <User size={14}/>, placeholder: 'Luis Ricardo' },
                { id: 'apellidos', label: 'Apellidos', icon: <User size={14}/>, placeholder: 'Estrada Restrepo' },
                { id: 'telefono', label: 'Teléfono', icon: <Phone size={14}/>, placeholder: '313767XXXX' },
                { id: 'correo', label: 'Correo Electrónico', icon: <Mail size={14}/>, placeholder: 'luis@ejemplo.com' }
              ].map((field) => (
                <div key={field.id}>
                  <label className="flex items-center gap-2 text-[10px] font-black text-slate-400 mb-1.5 uppercase tracking-widest ">
                    {field.icon} {field.label}
                  </label>
                  <input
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
                      <AlertCircle size={10} strokeWidth={3}/> {errors[field.id]}
                    </p>
                  )}
                </div>
              ))}

              <button 
                type="submit" 
                className="w-full bg-teal-700 hover:bg-teal-800 text-white font-black py-4 rounded-2xl shadow-xl transition-all uppercase tracking-[0.2em] text-xs mt-4 active:scale-[0.98] border-b-4 border-teal-900"
              >
                Validar y Registrar
              </button>
            </form>
          )}
        </div>

        <div className="bg-slate-50 p-6 text-center border-t border-slate-100">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] italic flex items-center justify-center gap-2">
            ADSO <span className="w-1.5 h-1.5 bg-teal-600 rounded-full animate-pulse"></span> Luis Estrada Restrepo
          </p>
        </div>
      </div>
    </div>
  );
}
