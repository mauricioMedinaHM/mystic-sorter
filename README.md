# 🔮 The Mystic Sorter

Una herramienta de selección aleatoria de equipos con estética **Medieval/Arcana Oscura**, construida con Next.js, Tailwind CSS, Framer Motion y componentes de Magic UI.

![The Mystic Sorter](https://img.shields.io/badge/Next.js-16.1.6-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38bdf8?style=for-the-badge&logo=tailwind-css)

## ✨ Características

### 🎨 Estética Medieval Oscura
- **Fondo:** Negro profundo (#050505) con partículas mágicas flotantes
- **Tipografía:** Fuentes Google Fonts (Cinzel y Uncial Antiqua)
- **Efectos:** Bordes brillantes, glow neón, animaciones místicas

### 🏰 Sistema de Casas
4 casas con paletas de colores únicas:

1. **Casa del Fuego** (Valor) - Rojo intenso y Dorado
2. **Casa del Agua** (Astucia) - Azul profundo y Plata
3. **Casa de la Tierra** (Lealtad) - Amarillo Ocre y Negro
4. **Casa del Aire** (Sabiduría) - Verde Esmeralda y Bronce

### 🎯 Funcionalidades

- ✅ **Configuración Completa:** Edita nombres de casas y agrega participantes
- ✅ **Persistencia:** Todo se guarda automáticamente en localStorage
- ✅ **Animación Card Stacking:** Efecto de barajar cartas mágicas (NO es una ruleta)
- ✅ **Selección Aleatoria:** Distribución justa con límites de 5-6 participantes por casa
- ✅ **Gestión Dinámica:** Agrega/elimina participantes en cualquier momento
- ✅ **Reveal Espectacular:** Carta ganadora con efectos de brillo y Border Beam

## 🚀 Instalación y Uso

### Requisitos Previos
- Node.js 18+ 
- npm o pnpm

### Instalación

```bash
# Clonar o navegar al directorio
cd mystic-sorter

# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev
```

La aplicación estará disponible en: **http://localhost:3000**

### Build para Producción

```bash
npm run build
npm start
```

## 📖 Cómo Usar

### 1️⃣ Fase de Configuración

1. **Editar Nombres de Casas:**
   - Haz clic en cualquier casa para editar su nombre
   - Presiona Enter o "Guardar" para confirmar

2. **Agregar Participantes:**
   - Escribe el nombre en el campo de texto
   - Presiona Enter o haz clic en "Agregar"
   - Repite para todos los participantes

3. **Comenzar:**
   - Haz clic en "Comenzar Selección"

### 2️⃣ Fase de Selección

1. **Invocar Destino:**
   - Haz clic en el botón "⚡ Invocar Destino ⚡"
   - Las cartas de las 4 casas se barajarán mágicamente
   - Después de 3 segundos, se revelará la casa ganadora

2. **Resultado:**
   - La carta ganadora brillará con su color característico
   - Se mostrará el nombre del participante seleccionado
   - El participante se agregará automáticamente a la casa

3. **Continuar:**
   - Repite hasta que todos los participantes estén asignados
   - Las casas se bloquean automáticamente al llegar a 6 miembros

### 3️⃣ Gestión

- **Volver a Configuración:** Haz clic en el enlace superior
- **Eliminar de Casa:** Haz clic en la ✕ junto al nombre
- **Reiniciar Todo:** Botón "Reiniciar Todo" (requiere confirmación)

## 🎭 Componentes Técnicos

### Componentes de Magic UI Utilizados

- **Particles:** Fondo con partículas mágicas flotantes
- **Shimmer Button:** Botón principal con efecto de brillo
- **Magic Card:** Contenedores de casas con hover interactivo
- **Border Beam:** Efecto de borde animado en la carta ganadora

### Animaciones con Framer Motion

- **Card Stacking:** Animación de barajar cartas
- **Reveal Animation:** Aparición dramática de la carta ganadora
- **Transitions:** Transiciones suaves entre estados

### Persistencia de Datos

Todos los datos se guardan automáticamente en `localStorage`:
- Nombres de las casas
- Lista de participantes sin asignar
- Participantes ya asignados a cada casa

## 🛠️ Tecnologías

- **Framework:** Next.js 16.1.6 (App Router)
- **Lenguaje:** TypeScript
- **Estilos:** Tailwind CSS v4
- **Animaciones:** Framer Motion
- **Componentes UI:** Magic UI (custom implementation)
- **Fuentes:** Google Fonts (Cinzel, Uncial Antiqua)

## 📁 Estructura del Proyecto

```
mystic-sorter/
├── app/
│   ├── globals.css          # Estilos globales y tema
│   ├── layout.tsx            # Layout principal
│   └── page.tsx              # Página principal
├── components/
│   ├── mystic-sorter.tsx     # Componente principal
│   └── ui/                   # Componentes de Magic UI
│       ├── particles.tsx
│       ├── shimmer-button.tsx
│       ├── magic-card.tsx
│       └── border-beam.tsx
├── lib/
│   └── utils.ts              # Utilidades (cn helper)
└── package.json
```

## 🎨 Personalización

### Cambiar Colores de las Casas

Edita el array `DEFAULT_HOUSES` en `components/mystic-sorter.tsx`:

```typescript
const DEFAULT_HOUSES: House[] = [
  {
    id: 1,
    name: "Tu Casa",
    color: "#TU_COLOR_PRIMARIO",
    secondaryColor: "#TU_COLOR_SECUNDARIO",
    participants: [],
  },
  // ... más casas
];
```

### Ajustar Límites de Participantes

Modifica las constantes en `components/mystic-sorter.tsx`:

```typescript
const MAX_PARTICIPANTS = 6;  // Máximo por casa
const MIN_PARTICIPANTS = 5;  // Mínimo por casa
```

### Cambiar Duración de Animaciones

En la función `invokeDestiny()`:

```typescript
await new Promise((resolve) => setTimeout(resolve, 3000)); // Duración del shuffle
await new Promise((resolve) => setTimeout(resolve, 3000)); // Duración del reveal
```

## 🐛 Solución de Problemas

### Las fuentes no se cargan
- Verifica tu conexión a internet (Google Fonts requiere conexión)
- Revisa que el `@import` esté en la primera línea de `globals.css`

### Los datos no se guardan
- Verifica que localStorage esté habilitado en tu navegador
- Abre las DevTools → Application → Local Storage

### La animación no se reproduce
- Asegúrate de que Framer Motion esté instalado: `npm install framer-motion`
- Verifica la consola del navegador para errores

## 📝 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 🙏 Créditos

- **Componentes UI:** Inspirados en [Magic UI](https://magicui.design/)
- **Fuentes:** [Google Fonts](https://fonts.google.com/)
- **Framework:** [Next.js](https://nextjs.org/)

---

**Creado con ⚡ magia y 🔥 pasión**
