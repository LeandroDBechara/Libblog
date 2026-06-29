// LibBlog - Tipos del proyecto

/** Themes disponibles */
export type ThemeName = 'light' | 'dark' | 'halloween' | 'christmas';

// Exportar tipos de música

/** Libro del catalogo */
export interface Book {
  id: string;
  title: string;
  author: string;
  cover: string; // URL o path
  price: number;
  description?: string;
  genre?: string;
  year?: number;
  isFeatured?: boolean;
  publisher?: string; // Editorial del libro
}

/** Datos del theme actual */
export interface ThemeData {
  name: ThemeName;
  label: string;
  icon: string;
}