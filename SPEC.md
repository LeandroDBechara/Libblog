# LibBlog - Estructura del proyecto

## Overview
Librería/cafetería con estilo cozy. Múltiples temas: light, dark, halloween, navidad.

## stack
- Next.js 14 (App Router)
- TypeScript
- CSS Modules o vanilla CSS con variables
- No tailwind ( mantenelo simple y con control total)

## Carpetas

```
libblog/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home - lista de libros
│   ├── globals.css        # CSS global + variables de tema
│   └── theme-provider.tsx # Context para temas
│
├── components/           # Componentes reutilizables
│   ├── ui/               # Componentes atómicos (Button, Card, etc.)
│   ├── layout/           # Header, Footer, etc.
│   └── books/             # Componentes específicos de libros
│
├── lib/                   # Utilidades, hooks, tipos
│   ├── hooks/
│   │   └── use-theme.ts  # Hook para manejar tema actual
│   ├── types/
│   │   └── index.ts     # Tipos de TypeScript
│   └── data/
│       └── books.ts     # Data dummy de libros
│
├── public/               # Assets estáticos
│   └── images/           # Imágenes de libros
│
├── .env.local            # Variables de entorno
├── package.json
├── tsconfig.json
└── next.config.js
```

## Sistema de temas

Los temas se manejan con CSS variables + ThemeProvider:

```css
/* app/globals.css */
[data-theme="light"] {
  --bg-primary: #faf9f6;
  --bg-secondary: #f0ede8;
  --text-primary: #2d2a26;
  --accent: #8b4513;
}

[data-theme="dark"] {
  --bg-primary: #1a1918;
  --bg-secondary: #252322;
  --text-primary: #f5f3ef;
  --accent: #d4a574;
}

/* y así para halloween, navidad, etc. */
```

## Página principal

- Header con navegación + selector de tema
- Hero section con mensaje de la librería
- Lista de libros (Grid de cards)
- Footer

## Siguiente paso

¿Confirmas esta estructura o le movemos algo? Una vez validado, creo los archivos base.