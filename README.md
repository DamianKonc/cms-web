# CMS – Web Frontend (Next.js) – Learning Project

## 📌 About the project

This repository contains the **frontend (web display layer)** of a custom CMS system.

The application is responsible for:
- rendering pages created in the CMS
- displaying dynamic content blocks (text, images, etc.)
- SEO-friendly rendering (SSR / SSG)
- multi-tenant routing (multiple users / sites)

The project is built with:

- Next.js (App Router)
- React
- TypeScript
- Tailwind CSS

This project is part of a **larger learning CMS ecosystem**:

cms-backend → Spring Boot API
cms-admin → Angular (CMS panel)
cms-web → Next.js (this repository)

yaml

🚧 **This is a learning / educational project**  
It is **NOT production-ready**.

---

## ⚠️ Important – Usage Restrictions

🚨 **THIS PROJECT IS FOR EDUCATIONAL PURPOSES ONLY**

- ❌ Not intended for production use
- ❌ Not security-hardened
- ❌ No SLA, guarantees, or support
- ❌ No responsibility for damages caused by misuse

If you plan to:
- use this code commercially
- deploy it as a public service
- integrate it into a production system
- redistribute it as part of another product

👉 **you must obtain explicit written permission from the author**.

---

## 🧠 Project Goals

This project exists to learn and experiment with:

- headless CMS architecture
- frontend-backend separation
- dynamic page rendering
- block-based content systems
- SEO-friendly frontend frameworks
- modern frontend tooling

---

## 📁 Project Structure

src/
├── app/
│ ├── [tenant]/
│ │ └── [slug]/
│ │ └── page.tsx # dynamic CMS pages
│ ├── layout.tsx
│ └── page.tsx # homepage
│
├── components/
│ └── blocks/
│ ├── TextBlock.tsx
│ ├── ImageBlock.tsx
│ └── index.tsx
│
├── types/
│ └── block.ts
│
├── lib/
│ └── api.ts # backend communication (planned)
│
└── styles/

pgsql

## 🧩 Content Blocks

Pages are rendered using **block-based JSON data** received from the backend.

### Example API response

{
  "tenant": "damian",
  "slug": "home",
  "title": "My page",
  "blocks": [
    {
      "type": "text",
      "content": "<h1>Hello</h1><p>This is my site</p>"
    },
    {
      "type": "image",
      "url": "https://example.com/image.jpg",
      "alt": "Example image"
    }
  ]
}

Each block is mapped to a dedicated React component.

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


