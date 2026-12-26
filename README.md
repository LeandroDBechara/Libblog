# LibBlog

Front end for a cozy bookstore and café, built with Next.js and plain CSS. Its centerpiece is a virtual bookshelf: click a spine and the book opens to show its details.

**Stack:** Next.js 14 (App Router) · React 18 · TypeScript · CSS Modules

## Features

- **Book catalog** with featured titles.
- **Interactive bookshelf:** the number of books per shelf adapts to the screen width, and each book opens in a modal designed as an open book.
- **Four themes:** light, dark, Halloween and Christmas. The choice is saved in the browser.
- **Embedded Spotify playlist** on the home page.

*The interface is in Spanish.*

## Technical highlights

- **No UI library.** Styling uses CSS Modules and custom properties, and each theme redefines the same set of variables.
- **Responsive layout logic.** A `ResizeObserver` measures the shelf and recalculates how many books fit.
- **Browser persistence.** The theme and the bookshelf are stored in `localStorage`.

## Project structure

```
app/              # Pages: home, /mi-biblioteca (bookshelf), /cafe
components/
├── books/        # Book cards
├── bookshelf/    # Shelf, spine and modal
├── layout/       # Header and footer
├── music/        # Spotify player
└── ui/           # Theme selector
lib/
├── data/         # Sample books
├── hooks/        # Theme provider
└── types/
```

## Getting started

```bash
git clone https://github.com/LeandroDBechara/Libblog.git
cd Libblog
npm install
npm run dev     # http://localhost:3000
```

## Status

In development. The catalog uses sample data, and the café page and the cart button are placeholders.

> **Known issue:** `components/music/spotify-player.tsx` still imports a hook that was removed (`use-spotify-player`), so the project does not compile until that import and its call are deleted.

## Author

**Leandro David Bechara** · Information Systems Engineer
[Portfolio](https://leandro-d-bechara.vercel.app) · [LinkedIn](https://www.linkedin.com/in/leandrodavidbechara) · [GitHub](https://github.com/LeandroDBechara)
