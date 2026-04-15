# Fullstack Monorepo: React Native + Strapi + Turborepo

En komplett webbaserad kunskapsbank med delad kod mellan webben och mobilappen.

## 📋 Struktur

```
my-monorepo/
├── apps/
│   ├── mobile/       # React Native (Expo) 📱
│   ├── web/          # Next.js web-app 🌐
│   └── strapi/       # Strapi backend 🗄️
├── packages/
│   ├── shared/       # Delad kod, typer, API-funktioner 🔗
│   ├── ui/           # Delad UI-komponenter
│   ├── eslint-config/
│   └── typescript-config/
└── turbo.json
```

## 🚀 Snabbstart

### 1. Installera dependencies
```bash
npm install
```

### 2. Starta alla projekt samtidigt
```bash
npm run dev
```

Detta startar:
- **Strapi Backend**: http://localhost:1337/admin
- **Web-app**: http://localhost:3000
- **Mobile**: Expo DevTools (localhost:8081)

## 📱 React Native App (Expo)

**Plats**: `apps/mobile/`

### Installera och starta
```bash
cd apps/mobile
npm install
npm start
```

**Funktioner**:
- Hämtar artiklar från Strapi-backend
- Använder delad typdefinition från `@shared/types`
- Läser artiklar på appens huvudsida

**Konfigurera API-URL**: Redigera `App.tsx` och ändra `API_URL` till din lokala IP (t.ex. `http://192.168.1.100:1337`)

## 🌐 Web-app (Next.js)

**Plats**: `apps/web/`

### Tillgängliga sidor
- `/` - Hem
- `/articles` - Artiklar från Strapi i ett grid-format

**Funktioner**:
- Grid-layout för artiklar
- Använder samma typer som mobilappen
- Server-side och client-side rendering möjligt

## 🗄️ Backend (Strapi)

**Plats**: `apps/strapi/`

### Installation
```bash
cd apps/strapi
npm install
npm run develop
```

### Admin-panel
- URL: http://localhost:1337/admin
- Skapa en användare och logga in
- Gå till "Articles" för att skapa artiklar

### API-endpoints
- `GET /api/articles` - Hämta alla artiklar
- `GET /api/articles/:id` - Hämta en artikel
- `POST /api/articles` - Skapa artikel
- `PUT /api/articles/:id` - Uppdatera artikel
- `DELETE /api/articles/:id` - Radera artikel

## 🔗 Delad kod (`@shared/types`)

**Plats**: `packages/shared/`

### Exempel: Importera från delad kod

```typescript
// I React Native eller Next.js
import { Article, fetchArticles } from '@shared/types';

const articles = await fetchArticles('http://localhost:1337');
```

### Vad är delat
- **Types**: `Article`, `ArticlesResponse`
- **API-funktioner**: `fetchArticles()`, `fetchArticleBySlug()`
- **Konstanter**: `STRAPI_API_URL`

## 📦 Turborepo Commands

```bash
# Starta alla projekt
npm run dev

# Bygga alla projekt
npm run build

# Lint all
npm run lint

# Typecheck
npm run check-types

# Format alla filer
npm run format
```

## 🔧 Configureringstips

### Ändra Strapi CORS
Redigera `apps/strapi/config/middlewares.js` och lägg till din appserver-URL:

```javascript
origin: [
  'http://localhost:3000',
  'http://localhost:8081',
  'http://192.168.1.100:*',
  '*'
]
```

### Ändra Strapi Database
Strapi använder SQLite som standard (`better-sqlite3`). För att byta to PostgreSQL, uppdatera:
1. `apps/strapi/config/database.js`
2. `.env`-filen

## 📚 Lär dig mer

- [Turborepo Docs](https://turborepo.com/docs)
- [Next.js Docs](https://nextjs.org/docs)
- [React Native Docs](https://reactnative.dev/docs)
- [Strapi Documentation](https://docs.strapi.io)
- [Expo Docs](https://docs.expo.dev)

## 🎯 Nästa steg

1. **Lägg till fler API-endpoints** - Expandera Strapi med egna content types
2. **Dela UI-komponenter** - Flytta React-komponenter till `packages/ui`
3. **Add Authentication** - Implementera login med JWT
4. **Database** - Byt från SQLite till PostgreSQL för produktion
5. **Deploy** - Deployera till Vercel (web), EAS (mobile), Heroku/Render (Strapi)

## 📝 Skapa första artikeln

1. Gå till http://localhost:1337/admin
2. Navigera till "Articles"
3. Klicka "Create new entry"
4. Fyll i:
   - **Title**: Din artikel titel
   - **Content**: Artikelns innehål
   - **Excerpt**: En kort sammanfattning
   - **Author**: Författare namn
5. Klicka "Save"
6. Gå tillbaka och klicka "Publish" för att publicera

Snart bör artikeln visas på både webben (`/articles`) och mobilappen!

---

**Tips**: Du kan använda samma monorepo-struktur för att dela hooks, utilities, och komponenter mellan alla appar. Använd `packages/shared` för all delad logik!

```sh
npx turbo dev --filter=web
npm exec turbo dev --filter=web
npm exec turbo dev --filter=web
```

### Remote Caching

> [!TIP]
> Vercel Remote Cache is free for all plans. Get started today at [vercel.com](https://vercel.com/signup?utm_source=remote-cache-sdk&utm_campaign=free_remote_cache).

Turborepo can use a technique known as [Remote Caching](https://turborepo.dev/docs/core-concepts/remote-caching) to share cache artifacts across machines, enabling you to share build caches with your team and CI/CD pipelines.

By default, Turborepo will cache locally. To enable Remote Caching you will need an account with Vercel. If you don't have an account you can [create one](https://vercel.com/signup?utm_source=turborepo-examples), then enter the following commands:

With [global `turbo`](https://turborepo.dev/docs/getting-started/installation#global-installation) installed (recommended):

```sh
cd my-turborepo
turbo login
```

Without global `turbo`, use your package manager:

```sh
cd my-turborepo
npx turbo login
npm exec turbo login
npm exec turbo login
```

This will authenticate the Turborepo CLI with your [Vercel account](https://vercel.com/docs/concepts/personal-accounts/overview).

Next, you can link your Turborepo to your Remote Cache by running the following command from the root of your Turborepo:

With [global `turbo`](https://turborepo.dev/docs/getting-started/installation#global-installation) installed:

```sh
turbo link
```

Without global `turbo`:

```sh
npx turbo link
npm exec turbo link
npm exec turbo link
```

## Useful Links

Learn more about the power of Turborepo:

- [Tasks](https://turborepo.dev/docs/crafting-your-repository/running-tasks)
- [Caching](https://turborepo.dev/docs/crafting-your-repository/caching)
- [Remote Caching](https://turborepo.dev/docs/core-concepts/remote-caching)
- [Filtering](https://turborepo.dev/docs/crafting-your-repository/running-tasks#using-filters)
- [Configuration Options](https://turborepo.dev/docs/reference/configuration)
- [CLI Usage](https://turborepo.dev/docs/reference/command-line-reference)
