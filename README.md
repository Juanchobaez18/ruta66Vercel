# Ruta 66 Motos - Frontend HTML/CSS/JS

Sitio web completamente funcional para Ruta 66 Motos. **Sin backend requerido** - todo funciona con datos almacenados localmente en el navegador.

## 📋 Características

✅ **Sitio público completamente funcional**
- Home con estadísticas animadas
- Catálogo de motocicletas con filtros
- Catálogo de repuestos por categoría
- Lista de servicios
- Página de contacto con formulario
- Integración directa con WhatsApp

✅ **Panel administrativo**
- Login seguro
- Dashboard con estadísticas
- CRUD completo de motocicletas
- CRUD completo de repuestos
- CRUD completo de servicios
- Datos persistentes (guardados en localStorage)

✅ **Totalmente responsive**
- Funciona perfectamente en desktop, tablet y móvil

## 📂 Estructura de Archivos

```
ruta66-frontend/
├── index.html                 ← Home
├── css/
│   └── styles.css            ← Todos los estilos
├── js/
│   ├── data.js              ← Base de datos local
│   ├── main.js              ← Home page
│   ├── motos.js             ← Catálogo motos
│   ├── repuestos.js         ← Catálogo repuestos
│   ├── servicios.js         ← Catálogo servicios
│   ├── contacto.js          ← Formulario contacto
│   ├── admin-auth.js        ← Login admin
│   └── admin-dashboard.js   ← Dashboard admin
└── pages/
    ├── motos.html
    ├── repuestos.html
    ├── servicios.html
    ├── contacto.html
    └── admin/
        ├── login.html
        └── dashboard.html
```

## 🚀 Cómo Usar

### Opción 1: Abrir localmente
1. Descarga/descomprime la carpeta
2. Abre `index.html` en tu navegador
3. ¡Listo!

### Opción 2: Desplegar en Vercel

1. **Crear cuenta en Vercel:** https://vercel.com
2. **Conectar tu repositorio git:** 
   - Crea un repo en GitHub
   - Sube esta carpeta
3. **Importar en Vercel:**
   - Ve a https://vercel.com/new
   - Selecciona tu repo
   - Click en "Deploy"
4. **¡Listo!** Tu sitio estará en línea al instante

### Opción 3: Vercel CLI
```bash
npm i -g vercel
vercel login
vercel
```

## 🔑 Credenciales Admin

```
Email: ruta66@admin.com
Contraseña: 123456
```

## 💾 Datos Persistentes

Los datos se guardan automáticamente en `localStorage` del navegador. **No se pierden** cuando cierras el navegador.

Para limpiar los datos:
- Abre la consola (F12)
- Ejecuta: `localStorage.removeItem('ruta66_datos')`

## 📝 Editar Datos

### Cambiar WhatsApp
Busca `573001234567` en todos los archivos y reemplázalo con tu número:
```
https://wa.me/573001234567
```

### Cambiar credenciales admin
En `js/data.js`:
```javascript
admin: {
    email: 'tu-email@example.com',
    password: 'tu-password'
}
```

### Cambiar datos iniciales
En `js/data.js` está el objeto `datos` con todas las motos, repuestos y servicios.

## 🎨 Personalización

### Colores principales
En `css/styles.css`, sección `:root`:
```css
--primary: #e01f1f;    /* Rojo */
--secondary: #0a0a0a;  /* Negro */
--accent: #c9a84c;     /* Oro */
```

### Cambiar nombre de la empresa
Busca "Ruta 66 Motos" en los archivos HTML y reemplázalo.

## 🌐 Desplegar en Otros Servicios

### Netlify
```bash
npm i -g netlify-cli
netlify deploy
```

### GitHub Pages
1. Sube a un repo en GitHub
2. Ve a Settings → Pages
3. Selecciona "Deploy from branch"
4. Rama: `main`, Carpeta: `/ (root)`

## 📱 URLs Importantes

- **Home:** `/index.html`
- **Motos:** `/pages/motos.html`
- **Repuestos:** `/pages/repuestos.html`
- **Servicios:** `/pages/servicios.html`
- **Contacto:** `/pages/contacto.html`
- **Admin Login:** `/pages/admin/login.html`
- **Admin Panel:** `/pages/admin/dashboard.html` (requiere login)

## ✨ Características Avanzadas

- **Filtros y búsqueda en tiempo real**
- **Animaciones suaves**
- **Modales para editar datos**
- **Tablas responsivas en admin**
- **Sistema de sesiones con tokens**
- **Validación de formularios**

## 🐛 Solucionar Problemas

**"No se guardan los datos"**
- Abre F12 → Consola
- Verifica que localStorage esté habilitado
- No uses navegación privada/incógnito

**"El WhatsApp no abre"**
- Verifica que el número tenga el código país (+57 para Colombia)
- Prueba desde un navegador diferente

**"Admin no funciona"**
- Abre F12 → Network
- Verifica que no hay errores de JavaScript
- Limpia el localStorage y login nuevamente

## 📞 Contacto

Cambiar información de contacto en:
- `pages/contacto.html` - Sección "Información de Contacto"
- `js/data.js` - Credenciales

## 📄 Licencia

Este proyecto es de Ruta 66 Motos. Úsalo libremente para tu negocio.

---

**¡Listo para desplegar en Vercel!** 🚀
