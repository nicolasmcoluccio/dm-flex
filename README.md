# DM FLEX Argentina - Soluciones Logísticas

Aplicación web desarrollada con React, TypeScript y Vite para DM FLEX Argentina, una empresa de soluciones logísticas.

## 🚀 Tecnologías Utilizadas

- **React 19** - Biblioteca de JavaScript para construir interfaces de usuario
- **TypeScript** - Superset de JavaScript con tipado estático
- **Vite** - Herramienta de construcción rápida para desarrollo frontend
- **Tailwind CSS** - Framework de CSS utility-first
- **Lucide React** - Iconos modernos y ligeros

## 📋 Prerrequisitos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** (versión 18 o superior)
- **npm** (viene incluido con Node.js) o **yarn**

Puedes verificar si los tienes instalados ejecutando:

```bash
node --version
npm --version
```

## 🔧 Instalación

1. **Clona o descarga el repositorio** (si aún no lo tienes)

2. **Navega al directorio del proyecto:**
   ```bash
   cd dm-flex-argentina
   ```

3. **Instala las dependencias:**
   ```bash
   npm install
   ```

   Esto instalará todas las dependencias necesarias listadas en `package.json`.

4. **Configura el formulario de contacto (EmailJS):**
   
   El formulario de "Solicitar Cotización" envía emails usando EmailJS. Para configurarlo:
   
   a. **Crea una cuenta gratuita en EmailJS:**
      - Ve a https://www.emailjs.com/
      - Regístrate (es gratis hasta 200 emails/mes)
   
   b. **Configura un servicio de email:**
      - En el dashboard, ve a "Email Services"
      - Conecta tu proveedor de email (Gmail, Outlook, etc.)
      - Copia el **Service ID**
   
   c. **Crea un template de email:**
      - Ve a "Email Templates" y crea uno nuevo
      - Usa estas variables en el template:
        - `{{from_name}}` - Nombre del cliente
        - `{{from_email}}` - Email del cliente
        - `{{phone}}` - Teléfono del cliente
        - `{{message}}` - Mensaje del cliente
      - Configura el "To Email" como: `dmflex.ar@gmail.com` (o el email que prefieras)
      - Copia el **Template ID**
   
   d. **Obtén tu Public Key:**
      - Ve a "Account" → "General"
      - Copia tu **Public Key** (User ID)
   
   e. **Crea el archivo `.env` en la raíz del proyecto:**
      ```bash
      # Copia el archivo de ejemplo
      cp .env.example .env
      ```
   
   f. **Edita el archivo `.env` con tus credenciales:**
      ```
      VITE_EMAILJS_SERVICE_ID=tu_service_id_aqui
      VITE_EMAILJS_TEMPLATE_ID=tu_template_id_aqui
      VITE_EMAILJS_PUBLIC_KEY=tu_public_key_aqui
      ```
   
   ⚠️ **Importante:** El archivo `.env` no debe subirse a Git (ya está en `.gitignore` si existe).

## ▶️ Ejecutar la Aplicación

### Modo Desarrollo

Para ejecutar la aplicación en modo desarrollo con hot-reload:

```bash
npm run dev
```

La aplicación estará disponible en:
- **URL local:** http://localhost:3000
- **URL de red:** http://0.0.0.0:3000 (accesible desde otros dispositivos en tu red local)

El servidor de desarrollo se recargará automáticamente cuando hagas cambios en el código.

### Modo Producción

Para construir la aplicación para producción:

```bash
npm run build
```

Esto generará una carpeta `dist` con los archivos optimizados listos para desplegar.

Para previsualizar la versión de producción localmente:

```bash
npm run preview
```

## 📁 Estructura del Proyecto

```
dm-flex-argentina/
├── components/          # Componentes React
│   ├── About.tsx       # Sección "Quiénes somos"
│   ├── Contact.tsx     # Formulario de contacto
│   ├── Coverage.tsx    # Cobertura de servicios
│   ├── Footer.tsx      # Pie de página
│   ├── Hero.tsx        # Sección principal
│   ├── Navbar.tsx      # Barra de navegación
│   └── Services.tsx    # Servicios ofrecidos
├── App.tsx             # Componente principal
├── index.tsx           # Punto de entrada
├── index.html          # HTML base
├── mati.png            # Imagen de Mati
├── desiree.png         # Imagen de Desiree
├── vite.config.ts      # Configuración de Vite
├── tsconfig.json       # Configuración de TypeScript
└── package.json        # Dependencias y scripts
```

## 🛠️ Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run preview` - Previsualiza la versión de producción

## 📝 Notas Importantes

- Las imágenes (`mati.png` y `desiree.png`) están en la raíz del proyecto y se importan directamente en los componentes.
- La aplicación utiliza Tailwind CSS a través de CDN (configurado en `index.html`).
- El puerto por defecto es 3000, pero puedes cambiarlo en `vite.config.ts` si es necesario.
- **Formulario de contacto:** El formulario de "Solicitar Cotización" envía emails a través de EmailJS. Asegúrate de configurar las variables de entorno antes de usar la aplicación en producción.

## 🐛 Solución de Problemas

### El puerto 3000 está ocupado

Si el puerto 3000 ya está en uso, puedes:
1. Cambiar el puerto en `vite.config.ts`
2. O detener el proceso que está usando ese puerto

### Las imágenes no se ven

Asegúrate de que los archivos `mati.png` y `desiree.png` estén en la raíz del proyecto. Las imágenes se importan como módulos en los componentes.

### Error al instalar dependencias

Si encuentras errores al instalar:
1. Elimina la carpeta `node_modules` y el archivo `package-lock.json`
2. Ejecuta `npm install` nuevamente

### El formulario no envía emails

Si el formulario no funciona:
1. Verifica que hayas creado el archivo `.env` con las credenciales correctas de EmailJS
2. Asegúrate de que las variables de entorno empiecen con `VITE_` (requerido por Vite)
3. Reinicia el servidor de desarrollo después de crear/modificar el archivo `.env`
4. Verifica en la consola del navegador si hay errores
5. Revisa que el template de EmailJS tenga las variables correctas: `{{from_name}}`, `{{from_email}}`, `{{phone}}`, `{{message}}`

## 📞 Contacto

Para más información sobre DM FLEX Argentina, visita la aplicación o contacta a través del botón de WhatsApp integrado.

---

**Desarrollado con ❤️ para DM FLEX Argentina**
