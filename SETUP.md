# Installation & Setup Guide

## 📋 Förutsättningar

Innan du börjar, se till att du har:
- Node.js v18+ installerat
- npm v10+
- iOS Simulator eller Android Emulator (för React Native testing)

## 🎯 Installation

### Steg 1: Installera alla dependencies

```bash
npm install
```

Detta tar ca 3-5 minuter. Det kommer att installera beroenden för alla appar och packages.

### Steg 2: Starta Strapi

I en ny terminalfönster:
```bash
cd apps/strapi
npm install
npm run develop
```

Vänta tills du ser: `⭐ Server is running on [localhost:1337](http://localhost:1337)`

Gå till http://localhost:1337/admin och skapa en administratörkonto.

### Steg 3: Starta alla projekt från root

```bash
npm run dev
```

Detta starta parallellt:
- Strapi (port 1337)
- Web-app (port 3000)
- Docs-app (port 3001)
- Mobile (Expo dev server)

## ✅ Verifiera installation

### Strapi
- [ ] http://localhost:1337/admin - Du kan logga in
- [ ] Gå till "Articles" - Du ser content type

### Web-appen
- [ ] http://localhost:3000 - Startsidan laddar
- [ ] http://localhost:3000/articles - Du ser en tom lista

### Mobile (Expo)
- [ ] `npx expo start` från `apps/mobile`
- [ ] Öppna Expo Go appen och skanna QR-koden

## 📝 Skapa test-data

1. Gå till http://localhost:1337/admin
2. Klicka "Articles" i sidebar
3. Klicka "+ Create new entry"
4. Fyll i:
   - **Title**: "Min första artikel"
   - **Content**: "Hej världen! Detta är min första artikel i kunskapsbanken."
   - **Excerpt**: "En kort sammanfattning"
   - **Author**: "Din namn"
5. Klicka "Save"
6. Klicka "Publish"

Nu bör artikeln dyka upp:
- På http://localhost:3000/articles
- I React Native-appen

## 🔧 Felsökning

### "Cannot find module '@shared/types'"
```bash
npm install
npm run build --filter=@shared/types
```

### Strapi startar inte
```bash
cd apps/strapi
rm -rf .tmp node_modules package-lock.json
npm install
npm run develop
```

### Expo connection error
Uppdatera `API_URL` i [apps/mobile/App.tsx](apps/mobile/App.tsx) till din lokala IP:
```typescript
const API_URL = 'http://YOUR_IP:1337';
```

## 📦 Repository struktur förklaring

```
my-monorepo/
├── apps/
│   ├── mobile/          # React Native-app med Expo
│   ├── web/             # Next.js web-app
│   ├── strapi/          # Strapi CMS backend
│   └── docs/            # Dokumentation (Next.js)
├── packages/
│   ├── shared/          # Delade typer & API-helpers
│   ├── ui/              # Delade React-komponenter
│   ├── eslint-config/   # ESLint regler
│   └── typescript-config/ # TypeScript konfigurationer
├── package.json         # Root package.json
├── turbo.json           # Turborepo konfiguration
└── README.md            # Denna fil
```

## 🚀 Nästa steg

1. **Lägg till autentisering** - Implementera JWT login i Strapi
2. **Lägg till fler content types** - Skapa Categories, Tags, etc.
3. **Implementera search** - Lägg till Elasticsearch eller Meilisearch
4. **UI-komponenter** - Flytta React-komponenter till `packages/ui`
5. **Testing** - Lägg till Vitest eller Jest

## 💡 Tips & Tricks

### Kör bara en app
```bash
turbo dev --filter=web
turbo dev --filter=mobile
turbo dev --filter=strapi
```

### Bygg allt
```bash
npm run build
```

### Formatera all kod
```bash
npm run format
```

### Typecheck
```bash
npm run check-types
```

### Lint
```bash
npm run lint
```

## 📚 Läsning

- [Turborepo Documentation](https://turborepo.dev)
- [Strapi Tutorials](https://strapi.io/tutorials)
- [React Native Guide](https://reactnative.dev)
- [Next.js Learning](https://nextjs.org/learn)

---

**Lycka till med ditt projekt! 🎉**
