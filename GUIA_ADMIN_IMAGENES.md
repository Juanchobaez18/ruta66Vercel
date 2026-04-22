# Guía del Administrador - Sistema de Imágenes de Motos

## ¿Cómo funciona el sistema de imágenes?

El panel de administración ahora te permite cargar imágenes directamente para cada motocicleta que publiques. El sistema es intuitivo y fácil de usar.

## Pasos para agregar una moto con imagen:

### 1. Accede al Panel de Administración
- Ve a: `pages/admin/login.html`
- Usuario: `ruta66@admin.com`
- Contraseña: `123456`

### 2. Agrega una Nueva Moto
- Haz clic en la pestaña "Motocicletas"
- Haz clic en el botón "+ Nueva Moto"

### 3. Completa los Datos
- **Marca**: Yamaha, Honda, Suzuki, etc.
- **Modelo**: FZ 150, CB 190R, etc.
- **CC**: Cilindrada (150, 190, 200, etc.)
- **Año**: Año del modelo
- **Precio**: Precio en pesos colombianos
- **Descripción**: Descripción detallada
- **Estado**: DISPONIBLE o VENDIDO

### 4. Carga la Imagen
- Haz clic en el botón "Subir Imagen"
- Selecciona el archivo de imagen desde tu computadora
- **Requisitos de la imagen**:
  - Formatos: JPG, PNG, WebP
  - Tamaño máximo: 2MB
  - Recomendado: 800x600 píxeles

### 5. Preview de la Imagen
- La imagen se mostrará inmediatamente en el área de preview
- Puedes cambiarla si no te gusta haciendo clic en "Cambiar Imagen"

### 6. Guarda la Moto
- Haz clic en "Guardar"
- La imagen se procesará automáticamente
- El sistema generará un nombre de archivo automático

## ¿Qué hace el sistema automáticamente?

### Nomenclatura de Archivos
El sistema nombra las imágenes automáticamente:
- Formato: `{id}_{marca}_{modelo}.jpg`
- Ejemplo: `6_yamaha_fz150.jpg`

### Almacenamiento
- Las imágenes se guardan en la carpeta: `images/motos/`
- Cada imagen tiene una ruta única en la base de datos

### Visualización
- Las imágenes aparecen automáticamente en el catálogo público
- Si una imagen no carga, muestra el emoji como respaldo
- Las imágenes optimizadas para web

## Editar una Moto Existente

### Para cambiar la imagen:
1. Ve a "Motocicletas" en el panel admin
2. Haz clic en "Editar" en la moto que quieres modificar
3. Haz clic en "Cambiar Imagen"
4. Selecciona la nueva imagen
5. Guarda los cambios

### La imagen anterior:
- Se reemplaza automáticamente
- No necesitas eliminar la imagen anterior manualmente

## Características del Sistema

### Validación Automática
- **Tamaño**: Máximo 2MB
- **Formato**: Solo imágenes (JPG, PNG, WebP)
- **Calidad**: Optimización automática

### Experiencia de Usuario
- **Preview instantáneo**: Ve la imagen antes de guardar
- **Drag & Drop**: Arrastra y suelta archivos (próximamente)
- **Feedback visual**: Indicadores de carga y éxito
- **Errores claros**: Mensajes específicos si algo falla

### Seguridad
- **Tipos de archivo**: Solo permite formatos de imagen
- **Tamaño límite**: Previene archivos demasiado grandes
- **Validación**: Verifica que el archivo sea realmente una imagen

## Solución de Problemas

### La imagen no se carga:
1. **Verifica el tamaño**: No debe superar 2MB
2. **Verifica el formato**: Debe ser JPG, PNG o WebP
3. **Intenta de nuevo**: A veces la conexión falla
4. **Recarga la página**: Si el problema persiste

### La imagen se ve borrosa:
1. **Usa imágenes de alta calidad**: Mínimo 800x600 píxeles
2. **Evita imágenes muy pequeñas**: Se pixelarán al agrandar
3. **Usa buen contraste**: Mejor visibilidad

### La imagen no aparece en el catálogo:
1. **Verifica que guardaste**: Asegúrate de hacer clic en "Guardar"
2. **Recarga el catálogo**: La imagen puede tardar en aparecer
3. **Revisa la consola**: Puede haber un error técnico

## Mejores Prácticas

### Para las mejores imágenes:
- **Resolución**: 800x600 píxeles o más
- **Calidad**: Alta pero optimizada para web
- **Fondo**: Neutral o blanco
- **Iluminación**: Buena y uniforme
- **Ángulos**: Muestra los mejores lados de la moto

### Organización:
- **Usa nombres consistentes**: El sistema lo hace automáticamente
- **Mantén proporciones**: 4:3 es ideal
- **Evita texto en las imágenes**: La descripción va en el campo de texto

### SEO y Accesibilidad:
- **Nombres descriptivos**: El sistema usa marca y modelo
- **Alt text**: Se genera automáticamente
- **Tamaño optimizado**: Mejora el tiempo de carga

## Soporte Técnico

Si tienes problemas:
1. **Revisa esta guía**: La mayoría de las soluciones están aquí
2. **Verifica la consola**: Presiona F12 para ver errores
3. **Contacta al desarrollador**: Si el problema persiste

## Actualizaciones Futuras

Próximamente el sistema incluirá:
- **Drag & Drop**: Arrastra imágenes directamente
- **Múltiples imágenes**: Galería por moto
- **Edición básica**: Recortar y rotar imágenes
- **Carga masiva**: Subir varias imágenes a la vez
- **Cloud Storage**: Almacenamiento en la nube

---

## Resumen Rápido

1. **Inicia sesión** en el panel admin
2. **Crea o edita** una moto
3. **Sube la imagen** (máx 2MB, JPG/PNG/WebP)
4. **Preview** la imagen
5. **Guarda** los cambios
6. **Listo**: La imagen aparece en el catálogo

¡Así de simple! El sistema maneja todo lo técnico por ti.
