# Sneakers

One low-top shoe in six colors: see it from every side, fill a cart, order. In English and Arabic.

**Live:** https://sneakers-indol-seven.vercel.app

A demo project: no card is asked for, and nothing is charged or shipped.

## What it does

- **The product page:** four pictures with a large view, by mouse, finger or arrow key
- **The cart** opens from the header and is the same in every tab. Add a shoe and it flies in
- **Collections:** six colors, with lists for men and women
- **The checkout** stores an order once however often it is sent, at the database's own prices
- **My orders** for people with an account. Order as a guest, make an account afterwards, and the order comes along

## How it is built

- React 19, TypeScript, Vite+, Tailwind CSS 4, TanStack Query, React Hook Form, Zod
- Supabase: Postgres, Row Level Security, Auth. It loads only when someone orders or signs in
- One set of photos, recolored by hue into six shoes
- Works from right to left and left to right, with a keyboard, and with reduced motion

## Run it

```bash
pnpm install
cp .env.example .env   # your own Supabase URL and publishable key
pnpm dev
```

Apply `supabase/migrations` to a Supabase project and expose the `sneakers` schema in its API settings.

The product page is a [Frontend Mentor](https://www.frontendmentor.io) challenge. The other pages and the code are mine.
