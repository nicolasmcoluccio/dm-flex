
import React, { useState } from 'react';
import { Mail, Phone, Send, CheckCircle, Loader2, MapPin } from 'lucide-react';
import emailjs from '@emailjs/browser';

// Configuración de EmailJS - Reemplaza estos valores con los tuyos
// Puedes obtenerlos en https://www.emailjs.com/
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID';
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY';
const EMAIL_DESTINO = 'dmflex.ar@gmail.com'; // Email donde recibirás las cotizaciones

const WHATSAPP_URL = 'https://wa.me/5491169420902';

type FormData = { name: string; email: string; phone: string; message: string };

// Arma el link de WhatsApp con lo que la persona ya completó en el formulario
function buildWhatsAppUrl(form: FormData) {
  const details = [
    ['Nombre o empresa', form.name],
    ['Celular', form.phone],
    ['Email', form.email],
    ['Paquetes por día / consulta', form.message],
  ]
    .filter(([, value]) => value.trim())
    .map(([label, value]) => `${label}: ${value.trim()}`);

  if (details.length === 0) return WHATSAPP_URL;

  // Un dato por renglón. Se usa CRLF porque algunas versiones de WhatsApp ignoran el salto simple
  const text = ['¡Hola! Vengo de la web y quiero pedir una cotización.', ...details]
    .join('\n')
    .replace(/\r?\n/g, '\r\n');
  return `${WHATSAPP_URL}?text=${encodeURIComponent(text)}`;
}

export default function Contact() {
  const [formState, setFormState] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const whatsAppUrl = buildWhatsAppUrl(formState);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setErrorMessage('');

    // Validar que las credenciales estén configuradas
    if (EMAILJS_PUBLIC_KEY === 'YOUR_PUBLIC_KEY' || 
        EMAILJS_SERVICE_ID === 'YOUR_SERVICE_ID' || 
        EMAILJS_TEMPLATE_ID === 'YOUR_TEMPLATE_ID') {
      setStatus('error');
      setErrorMessage('El formulario no está configurado correctamente. Por favor, contactanos directamente por WhatsApp o email.');
      return;
    }

    try {
      // Inicializar EmailJS con la clave pública
      emailjs.init(EMAILJS_PUBLIC_KEY);

      // Preparar los parámetros del template
      const templateParams = {
        from_name: formState.name,
        from_email: formState.email,
        phone: formState.phone,
        message: formState.message,
        to_email: EMAIL_DESTINO,
        reply_to: formState.email,
      };

      // Enviar el email
      const response = await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams
      );

      if (response.status === 200) {
        setStatus('success');
        setFormState({ name: '', email: '', phone: '', message: '' });
      } else {
        throw new Error(`Error ${response.status}: ${response.text}`);
      }
    } catch (error) {
      console.error('Error al enviar el email:', error);
      setStatus('error');
      setErrorMessage('Hubo un error al enviar tu solicitud. Por favor, intentá nuevamente o contactanos directamente por WhatsApp.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-24 bg-slate-950 text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-orange-600/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4 tracking-tight">Potenciemos tu logística</h2>
          <p className="text-xl text-slate-400 font-light">
            Dejanos tus datos y nos pondremos en contacto para ofrecerte la mejor tarifa.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-8">
             <div className="bg-slate-900/50 p-8 rounded-3xl border border-slate-800 backdrop-blur-md">
                <h3 className="text-2xl font-bold mb-8 text-orange-500 flex items-center gap-2">
                   Vías de Comunicación
                </h3>
                
                <div className="space-y-8">
                  <a href="mailto:dmflex.ar@gmail.com" className="flex items-start group">
                    <div className="bg-slate-800 p-4 rounded-2xl group-hover:bg-orange-500/20 group-hover:text-orange-500 transition-all">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div className="ml-5">
                      <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">Email</p>
                      <p className="text-lg font-semibold text-slate-200">dmflex.ar@gmail.com</p>
                    </div>
                  </a>

                  <a href={whatsAppUrl} target="_blank" rel="noreferrer" className="flex items-start group">
                    <div className="bg-slate-800 p-4 rounded-2xl group-hover:bg-green-500/20 group-hover:text-green-500 transition-all">
                      <Phone className="w-6 h-6" />
                    </div>
                    <div className="ml-5">
                      <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">Atención Inmediata</p>
                      <p className="text-lg font-semibold text-slate-200">11 6942 0902</p>
                      <span className="text-xs text-green-500 font-medium">Lunes a sábado</span>
                    </div>
                  </a>

                  <div className="flex items-start group">
                    <div className="bg-slate-800 p-4 rounded-2xl">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div className="ml-5">
                      <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">Operación Central</p>
                      <p className="text-lg font-semibold text-slate-200">Zona Sur, CABA y más</p>
                    </div>
                  </div>
                </div>
             </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-8 md:p-10 shadow-2xl overflow-hidden relative">
              {status === 'success' ? (
                <div className="flex flex-col items-center justify-center text-center py-12">
                  <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6">
                     <CheckCircle className="w-12 h-12 text-green-600" />
                  </div>
                  <h3 className="text-3xl font-bold text-slate-900 mb-2">¡Recibido!</h3>
                  <p className="text-slate-500 text-lg mb-8 max-w-sm">Nos pondremos en contacto en menos de 24hs.</p>
                  <button onClick={() => setStatus('idle')} className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold">Enviar otro</button>
                </div>
              ) : status === 'error' ? (
                <div className="flex flex-col items-center justify-center text-center py-12">
                  <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mb-6">
                     <Mail className="w-12 h-12 text-red-600" />
                  </div>
                  <h3 className="text-3xl font-bold text-slate-900 mb-2">Error al enviar</h3>
                  <p className="text-slate-500 text-lg mb-4 max-w-sm">{errorMessage}</p>
                  <div className="flex gap-4">
                    <button onClick={() => setStatus('idle')} className="bg-slate-900 text-white px-8 py-3 rounded-xl font-bold">Intentar de nuevo</button>
                    <a href={whatsAppUrl} target="_blank" rel="noreferrer" className="bg-green-500 text-white px-8 py-3 rounded-xl font-bold">Contactar por WhatsApp</a>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="mb-8">
                    <h3 className="text-2xl font-bold text-slate-900">Solicitar Cotización</h3>
                    <p className="text-slate-500">Completá los datos para recibir tu presupuesto.</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input type="text" name="name" aria-label="Nombre o Empresa" autoComplete="name" required value={formState.name} onChange={handleChange} className="w-full px-5 py-4 rounded-xl border border-slate-200 bg-slate-50 text-slate-900" placeholder="Nombre o Empresa" />
                    <input type="tel" name="phone" aria-label="Celular" autoComplete="tel" required value={formState.phone} onChange={handleChange} className="w-full px-5 py-4 rounded-xl border border-slate-200 bg-slate-50 text-slate-900" placeholder="Celular" />
                  </div>
                  <input type="email" name="email" aria-label="Email" autoComplete="email" required value={formState.email} onChange={handleChange} className="w-full px-5 py-4 rounded-xl border border-slate-200 bg-slate-50 text-slate-900" placeholder="Email" />
                  <textarea name="message" aria-label="¿Cuántos paquetes enviás por día?" required rows={4} value={formState.message} onChange={handleChange} className="w-full px-5 py-4 rounded-xl border border-slate-200 bg-slate-50 text-slate-900" placeholder="¿Cuántos paquetes enviás por día?" />
                  <button type="submit" disabled={status === 'sending'} className="w-full bg-orange-600 text-white font-black py-5 rounded-2xl flex items-center justify-center gap-3">
                    {status === 'sending' ? <><Loader2 className="animate-spin" /> ENVIANDO...</> : 'ENVIAR SOLICITUD'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
