# Snabbhjälp - Kommande Tasks

En snabb referens för vanliga utvecklingsuppgifter.

## 🚀 Starta utveckling

```bash
# Fra root
npm run dev

# Bara en app
turbo dev --filter=web
turbo dev --filter=mobile
turbo dev --filter=strapi
```

## 📝 Skapa ny artikel via API

```javascript
// Använd Postman eller curl
curl -X POST http://localhost:1337/api/articles \
  -H "Content-Type: application/json" \
  -d {
    "data": {
      "title": "Min artikel",
      "content": "Innehåll här",
      "excerpt": "Sammanfattning",
      "author": "Namn"
    }
  }
```

## 🔄 Uppdatera shared types

1. Redigera filen i `packages/shared/src`
2. Uppdatera `packages/shared/src/index.ts` exports om nödvändigt
3. Kör `npm run build` från root
4. Import i appar automatiskt uppdateras

## 🎨 Lägg till ny UI-komponent

1. Skapa fil i `packages/ui/src/mycomponent.tsx`
2. Exportera från `packages/ui/src/index.ts`
3. Importera i web/mobile:
   ```typescript
   import { MyComponent } from '@repo/ui/mycomponent';
   ```

## 🔐 Konfigurera CORS för mobilen

Mobilen kan inte nå `localhost:1337` - den behöver IP-adressen:

1. Hitta din lokala IP: Windows: `ipconfig` | Mac/Linux: `ifconfig`
2. Uppdatera `apps/mobile/App.tsx`:
   ```typescript
   const API_URL = 'http://192.168.X.X:1337';  // Din IP
   ```
3. Se till att Strapi tillåter CORS:
   - Redigera `apps/strapi/config/middlewares.js`
   - Lägg till din IP till `origin` array

## 🛠️ Felsöka API-anrop

### Mobile hämtar inte data?

1. Verifiera IP-adressen i `App.tsx`
2. Testa från browser: `http://YOUR_IP:1337/api/articles`
3. Kontrollera Strapi servern kör
4. Se loggar in Strapi admin

### Web hämtar inte data?

1. Strapi måste köra på `localhost:1337`
2. Testa från browser: `http://localhost:1337/api/articles`
3. Kontrollera content-type är publicerad

## 📦 Build production

```bash
# Bygga allt
npm run build

# Bygg specifik app
turbo build --filter=web
turbo build --filter=strapi
turbo build --filter=mobile
```

## 🧹 Rensa cache

```bash
# Rensa turbo cache
turbo prune --scope=web

# Rensa node_modules
rm -rf node_modules
npm install

# Rensa Strapi
cd apps/strapi
rm -rf .tmp
npm run develop
```

## 📚 Linting & formatting

```bash
# Lint all
npm run lint

# Format all
npm run format

# TypeScript check
npm run check-types
```

## 📱 React Native specifika

```bash
# Starta Expo server
cd apps/mobile
npm start

# Clear Expo cache
npm start -- --clear

# Build för Android
eas build --platform android

# Build för iOS
eas build --platform ios
```

## 🌐 Web specifik

```bash
# Dev server
cd apps/web
npm run dev

# Production build
npm run build
npm run start

# Debug mode
npm run dev -- --debug
```

## 🗄️ Strapi specifik

```bash
# Tillter med plugins
cd apps/strapi
npm install @strapi/plugin-graphql

# Generate API dokumentation
npm run build

# Setup nya content-types
# Via admin UI: http://localhost:1337/admin
```

## 🔄 Vanliga workflow

### Arbeta på ny feature

```bash
# 1. Skapa branch
git checkout -b feature/min-feature

# 2. Starta dev
npm run dev

# 3. Gör ändringar i typ-definition
# packages/shared/src/types.ts

# 4. Build för att verifiera
npm run build

# 5. Commit och push
git add .
git commit -m "feat: my feature"
git push origin feature/min-feature
```

### Deployal

```bash
# Deploy web till Vercel
cd apps/web
vercel

# Deploy Strapi till Render/Heroku
# Se provider dokumentation

# Deploy mobile till EAS
cd apps/mobile
eas build
eas submit
```

## 🐛 Debugging

### VS Code

1. Lägg en breakpoint i ditt kod
2. Starta med debug mode
3. Använd Dev Tools i browser

### Strapi admin

1. Gå till http://localhost:1337/admin
2. Navigera till Content Manager
3. Visa publicerade/utkastade artiklar

### Expo DevTools

1. Kör `npm start` i mobile mapp
2. Öppna Expo Go-appen
3. Skanna QR-koden
4. Tryck 'd' för developer menu

## 📞 Support

- Turborepo: https://turborepo.dev
- Strapi: https://strapi.io
- Expo: https://expo.dev
- Next.js: https://nextjs.org
- React Native: https://reactnative.dev

---

**Tip**: Spara denna fil i bookmarks för snabb referens! 📌
