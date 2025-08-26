# 🏠 Terrazas - Landing Page

Una landing page moderna y responsiva para una empresa de diseño y construcción de terrazas, construida con Next.js 14, TypeScript y Tailwind CSS.

## ✨ Características

- 🎨 **Diseño Moderno**: Interfaz limpia y profesional con gradientes y sombras
- 📱 **Totalmente Responsiva**: Optimizada para todos los dispositivos
- 🚀 **Performance**: Construida con Next.js 14 y App Router
- 🎭 **Animaciones**: Transiciones suaves con Framer Motion
- 🎯 **SEO Optimizado**: Metadatos y estructura semántica
- ♿ **Accesible**: Cumple con estándares de accesibilidad web
- 🔧 **Fácil de Personalizar**: Componentes modulares y configurables

## 🛠️ Tecnologías Utilizadas

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS
- **Animaciones**: Framer Motion
- **Iconos**: Heroicons (SVG inline)
- **Fuentes**: Inter (Google Fonts)
- **Build Tool**: Next.js (Webpack/Vite)

## 📁 Estructura del Proyecto

```
terrazas/
├── src/
│   ├── app/                 # App Router de Next.js
│   │   ├── layout.tsx      # Layout principal
│   │   ├── page.tsx        # Página principal
│   │   └── globals.css     # Estilos globales
│   ├── components/         # Componentes React
│   │   ├── Header.tsx      # Navegación principal
│   │   ├── Hero.tsx        # Sección hero
│   │   ├── Features.tsx    # Servicios
│   │   ├── About.tsx       # Sobre nosotros
│   │   ├── Contact.tsx     # Formulario de contacto
│   │   └── Footer.tsx      # Pie de página
│   └── lib/               # Utilidades y helpers
│       └── utils.ts       # Funciones auxiliares
├── public/                # Archivos estáticos
│   └── images/           # Imágenes del proyecto
├── package.json          # Dependencias y scripts
├── tailwind.config.js    # Configuración de Tailwind
├── tsconfig.json         # Configuración de TypeScript
└── README.md            # Este archivo
```

## 🚀 Instalación

### Prerrequisitos

- Node.js 18.17 o superior
- npm, yarn o pnpm

### Pasos de Instalación

1. **Clona el repositorio**
   ```bash
   git clone <tu-repositorio>
   cd terrazas
   ```

2. **Instala las dependencias**
   ```bash
   npm install
   # o
   yarn install
   # o
   pnpm install
   ```

3. **Ejecuta el servidor de desarrollo**
   ```bash
   npm run dev
   # o
   yarn dev
   # o
   pnpm dev
   ```

4. **Abre tu navegador**
   - Ve a [http://localhost:3000](http://localhost:3000)
   - ¡Tu landing page debería estar funcionando!

## 📝 Scripts Disponibles

- `npm run dev` - Servidor de desarrollo
- `npm run build` - Construir para producción
- `npm run start` - Servidor de producción
- `npm run lint` - Ejecutar ESLint

## 🎨 Personalización

### Colores

Los colores principales se pueden modificar en `tailwind.config.js`:

```javascript
colors: {
  primary: {
    50: '#f0f9ff',   // Azul claro
    500: '#0ea5e9',  // Azul principal
    900: '#0c4a6e',  // Azul oscuro
  },
  secondary: {
    // Colores secundarios...
  }
}
```

### Contenido

- **Textos**: Modifica los textos en cada componente
- **Imágenes**: Reemplaza las imágenes en `public/images/`
- **Información de contacto**: Actualiza en `Contact.tsx`
- **Servicios**: Personaliza en `Features.tsx`

### Componentes

Cada componente es independiente y se puede modificar fácilmente:

- `Header.tsx` - Navegación y logo
- `Hero.tsx` - Mensaje principal y CTA
- `Features.tsx` - Servicios ofrecidos
- `About.tsx` - Información de la empresa
- `Contact.tsx` - Formulario de contacto
- `Footer.tsx` - Enlaces y información adicional

## 🌐 Despliegue

### Vercel (Recomendado)

1. Conecta tu repositorio a Vercel
2. Vercel detectará automáticamente que es un proyecto Next.js
3. Se desplegará automáticamente en cada push

### Netlify

1. Conecta tu repositorio a Netlify
2. Configura el build command: `npm run build`
3. Configura el publish directory: `.next`

### Otros Servicios

- **AWS Amplify**: Soporte nativo para Next.js
- **DigitalOcean App Platform**: Despliegue simple
- **Heroku**: Con buildpack de Node.js

## 📱 Responsive Design

La landing page está optimizada para:

- 📱 **Mobile**: 320px - 768px
- 💻 **Tablet**: 768px - 1024px
- 🖥️ **Desktop**: 1024px+

## 🔧 Configuración Avanzada

### Variables de Entorno

Crea un archivo `.env.local` para configuraciones:

```env
NEXT_PUBLIC_SITE_URL=https://tudominio.com
NEXT_PUBLIC_CONTACT_EMAIL=info@tudominio.com
NEXT_PUBLIC_PHONE=+525512345678
```

### Analytics

Para agregar Google Analytics:

1. Instala: `npm install @vercel/analytics`
2. Importa en `layout.tsx`:
   ```tsx
   import { Analytics } from '@vercel/analytics/react'
   ```

### SEO

Los metadatos se configuran en `layout.tsx`:

```tsx
export const metadata: Metadata = {
  title: 'Tu Título',
  description: 'Tu descripción',
  keywords: ['palabra1', 'palabra2'],
}
```

## 🐛 Solución de Problemas

### Error: "Module not found"

```bash
npm install
# o elimina node_modules y reinstala
rm -rf node_modules package-lock.json
npm install
```

### Error: "Port already in use"

```bash
# Cambia el puerto
npm run dev -- -p 3001
```

### Error: "TypeScript compilation failed"

```bash
# Verifica la configuración
npx tsc --noEmit
```

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver `LICENSE` para más detalles.

## 📞 Soporte

Si tienes preguntas o necesitas ayuda:

- 📧 Email: info@terrazas.com
- 📱 WhatsApp: +52 (55) 1234-5678
- 🌐 Website: [terrazas.com](https://terrazas.com)

## 🙏 Agradecimientos

- [Next.js](https://nextjs.org/) - Framework React
- [Tailwind CSS](https://tailwindcss.com/) - Framework CSS
- [Framer Motion](https://www.framer.com/motion/) - Animaciones
- [Heroicons](https://heroicons.com/) - Iconos SVG

---

**¡Gracias por usar nuestra landing page! 🎉**
