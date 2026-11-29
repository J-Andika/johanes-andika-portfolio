# johanesandika.dev — portfolio

Single static page. Vite + TypeScript, no runtime framework.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/
```

## Edit the content

Everything lives in `index.html` — hero, featured project, project cards, stats, footer.
Colours and type scale are CSS custom properties at the top of `src/style.css`.

## CV

`Download CV` stays hidden until a real PDF exists at `public/cv.pdf`
(`src/main.ts` does a HEAD request and reveals the button on 200). Drop the file in, rebuild, push.

## Deploy

Vercel → Framework preset **Vite** → build `npm run build` → output `dist`.
