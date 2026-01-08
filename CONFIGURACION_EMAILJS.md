# 📧 Guía Rápida: Configurar EmailJS para el Formulario

## ⚠️ El formulario necesita configuración antes de funcionar

Sigue estos pasos para que el formulario de "Solicitar Cotización" envíe emails a `dmflex.ar@gmail.com`:

## 🚨 ERROR COMÚN: "Request had insufficient authentication scopes"

**Si te sale este error al intentar conectar Gmail, NO USES Gmail API. En su lugar:**

👉 **Usá el método SMTP** (ver Paso 2 más abajo). Es más fácil, más confiable y no tiene problemas de permisos.

**Pasos rápidos:**
1. En EmailJS, seleccioná **"SMTP"** (NO "Gmail")
2. Configurá con `smtp.gmail.com` puerto `587`
3. Usá una **Contraseña de Aplicación** de Gmail (no tu contraseña normal)
4. Listo, sin problemas de permisos ✅

## Paso 1: Crear cuenta en EmailJS (GRATIS)

1. Ve a https://www.emailjs.com/
2. Haz clic en "Sign Up" (es gratis hasta 200 emails/mes)
3. Crea tu cuenta con tu email

## Paso 2: Conectar tu Email

### ⚠️ Si te sale error "insufficient authentication scopes" con Gmail:

**SOLUCIÓN RECOMENDADA: Usar SMTP (más fácil y confiable)**

1. En el dashboard de EmailJS, ve a **"Email Services"**
2. Haz clic en **"Add New Service"**
3. Selecciona **"SMTP"** (NO Gmail API)
4. Completa los datos:

   **Para Gmail:**
   - **Host:** `smtp.gmail.com`
   - **Port:** `587`
   - **Username:** Tu email completo (ej: `dmflex.ar@gmail.com`)
   - **Password:** **NO tu contraseña normal**. Necesitás una "Contraseña de aplicación":
     
     **Cómo obtener la Contraseña de Aplicación de Gmail:**
     1. Ve a tu cuenta de Google: https://myaccount.google.com/
     2. Ve a **"Seguridad"** → **"Verificación en 2 pasos"** (debe estar activada)
     3. Busca **"Contraseñas de aplicaciones"** (al final de la página)
     4. Selecciona "Correo" y "Otro (nombre personalizado)"
     5. Escribí "EmailJS" y generá la contraseña
     6. **Copia esa contraseña de 16 caracteres** (no la contraseña de tu cuenta)
   
   - **Secure:** `TLS` (o `STARTTLS`)

5. Haz clic en **"Create Service"**
6. **Copia el Service ID** (algo como: `service_xxxxx`)

---

### Alternativa: Usar Outlook/Office 365 (más fácil)

Si preferís evitar Gmail:

1. Selecciona **"Outlook"** en lugar de Gmail
2. Autoriza con tu cuenta de Microsoft
3. Es más directo y no requiere contraseñas de aplicación

---

### Si querés seguir con Gmail API (método original):

Si aún querés usar Gmail API y te sale el error de permisos:

1. Ve a https://myaccount.google.com/permissions
2. Revocá el acceso de EmailJS si existe
3. Volvé a EmailJS e intentá conectar Gmail nuevamente
4. Asegurate de aceptar TODOS los permisos que solicita
5. Si sigue fallando, usá el método SMTP de arriba (más confiable)

## Paso 3: Crear Template de Email

1. Ve a **"Email Templates"** en el menú
2. Haz clic en **"Create New Template"**
3. Configura el template así:

   **To Email:** `dmflex.ar@gmail.com` (o el email donde querés recibir las cotizaciones)
   
   **Subject:** `Nueva Solicitud de Cotización - {{from_name}}`
   
   **Content (cuerpo del email):**
   ```
   Nueva solicitud de cotización recibida:
   
   Nombre/Empresa: {{from_name}}
   Email: {{from_email}}
   Teléfono: {{phone}}
   
   Mensaje:
   {{message}}
   
   ---
   Responder a: {{reply_to}}
   ```

4. **Copia el Template ID** (algo como: `template_xxxxx`)

## Paso 4: Obtener tu Public Key

1. Ve a **"Account"** → **"General"** en el menú de EmailJS
2. Busca **"Public Key"** (también llamado "User ID")
3. **Copia la Public Key** (algo como: `xxxxxxxxxxxxx`)

## Paso 5: Crear archivo .env

1. En la raíz del proyecto, crea un archivo llamado `.env` (sin extensión)
2. Agrega estas líneas (reemplazá con TUS valores):

```env
VITE_EMAILJS_SERVICE_ID=service_xxxxx
VITE_EMAILJS_TEMPLATE_ID=template_xxxxx
VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxx
```

**Ejemplo real:**
```env
VITE_EMAILJS_SERVICE_ID=service_gmail123
VITE_EMAILJS_TEMPLATE_ID=template_abc456
VITE_EMAILJS_PUBLIC_KEY=user_abcdefghijklmnop
```

## Paso 6: Reiniciar el servidor

1. Detené el servidor (Ctrl + C en la terminal)
2. Volvé a ejecutar: `npm run dev`
3. Probá el formulario nuevamente

## ✅ Verificación

Si todo está bien configurado:
- El formulario debería enviar el email correctamente
- Recibirás un email en `dmflex.ar@gmail.com` cada vez que alguien complete el formulario
- Verás el mensaje de éxito "¡Recibido!"

## 🐛 Solución de Problemas

### Error "insufficient authentication scopes" con Gmail
- **Solución:** Usá el método SMTP en lugar de Gmail API (ver Paso 2 arriba)
- Es más confiable y no tiene problemas de permisos

### Error al crear servicio SMTP
- **Verificá que la contraseña de aplicación sea correcta** (16 caracteres, sin espacios)
- **Asegurate de tener la verificación en 2 pasos activada** en Gmail
- **Probá con otro puerto:** 465 con SSL en lugar de 587 con TLS

### El formulario no envía emails
1. **Verificá que el archivo `.env` esté en la raíz del proyecto** (mismo nivel que `package.json`)
2. **Verificá que las variables empiecen con `VITE_`** (requerido por Vite)
3. **Revisá la consola del navegador** para ver el error específico
4. **Asegurate de haber reiniciado el servidor** después de crear/modificar el `.env`
5. **Verificá que el template tenga las variables correctas:** `{{from_name}}`, `{{from_email}}`, `{{phone}}`, `{{message}}`

## 📞 Alternativa Rápida

Si no querés configurar EmailJS ahora, los usuarios pueden:
- Contactar directamente por WhatsApp: https://wa.me/5491169420902
- Enviar email a: dmflex.ar@gmail.com

---

**¿Necesitás ayuda?** Revisá la documentación oficial: https://www.emailjs.com/docs/

