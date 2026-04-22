# Cómo Cargar Imágenes de Motos - Ruta 66 Motos

## Pasos para agregar imágenes de motocicletas:

### 1. Prepara tus imágenes
- **Formato**: JPG, PNG o WebP
- **Tamaño recomendado**: 800x600 píxeles (proporción 4:3)
- **Peso máximo**: 500KB por imagen
- **Calidad**: Alta pero optimizada para web

### 2. Nombra las imágenes correctamente
Usa el formato: `{id}_{marca}_{modelo}.jpg`

Ejemplos:
- `1_yamaha_fz150.jpg`
- `2_honda_cb190r.jpg`
- `3_suzuki_gn125.jpg`

### 3. Coloca las imágenes en la carpeta correcta
- Crea la carpeta: `images/motos/`
- Coloca todas las imágenes ahí

### 4. Actualiza los datos en `js/data.js`
Cada moto debe tener una propiedad `imagen`:

```javascript
{
  id: 1,
  marca: 'Yamaha',
  modelo: 'FZ 150',
  // ... otros datos
  imagen: 'images/motos/1_yamaha_fz150.jpg'
}
```

### 5. El sistema mostrará automáticamente
- Si la imagen existe y carga correctamente, se mostrará
- Si hay un error al cargar la imagen, mostrará el emoji como respaldo
- Las imágenes se cargan de forma lazy (perezosa) para mejor rendimiento

## Características implementadas:

### Visual mejorado:
- Imágenes con bordes redondeados
- Altura fija de 200px
- `object-fit: cover` para mantener proporción
- Etiqueta `alt` para accesibilidad
- Carga lazy para mejor rendimiento

### Fallback automático:
- Si una imagen no carga, muestra el emoji automáticamente
- No rompe el diseño si falta una imagen

### Indicadores de estado:
- Las motos vendidas muestran una etiqueta roja "Vendido"
- El diseño se adapta automáticamente

## Herramientas recomendadas para optimizar imágenes:

### Gratis:
- [TinyPNG](https://tinypng.com/) - Compresión sin pérdida de calidad
- [Squoosh](https://squoosh.app/) - Herramienta de Google
- [Canva](https://www.canva.com/) - Para redimensionar y editar

### De pago:
- Adobe Photoshop
- GIMP (gratuito)

## Tips adicionales:

1. **Consistencia**: Usa el mismo estilo de fotos para todas las motos
2. **Fondo**: Fotos con fondo neutro se ven mejor
3. **Iluminación**: Buena iluminación hace que las motos se vean más atractivas
4. **Ángulos**: Muestra los mejores ángulos de cada moto
5. **Resolución**: No uses imágenes demasiado grandes, afectan el rendimiento

## Ejemplo completo:

```javascript
// En js/data.js
{
  id: 6,
  marca: 'Kawasaki',
  modelo: 'Ninja 400',
  cc: 400,
  anio: 2024,
  precio: 15000000,
  descripcion: 'Deportiva de alto rendimiento con tecnología ABS.',
  estado: 'DISPONIBLE',
  emoji: ' superbike',
  imagen: 'images/motos/6_kawasaki_ninja400.jpg'
}
```

## Si no tienes imágenes:

El sistema funcionará perfectamente solo con emojis. Las imágenes son una mejora visual opcional.
