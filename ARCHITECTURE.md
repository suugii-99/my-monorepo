# Delad kod & Arkitektur

## Hur Turborepo fungerar

Turborepo är en build-system som låter oss:
1. Köra alla appar från samma rot
2. Bygga beroenden i rätt ordning
3. Cacha builds för snabbare kompilering
4. Dela kod mellan appar

## 📦 Packages/Shared

Mappen `packages/shared` innehåller TypeScript-kod som både mobil och web kan importera.

### Filstruktur

```
packages/shared/
├── src/
│   ├── index.ts          # Export-fil
│   ├── types.ts          # TypeScript interfaces
│   └── api.ts            # API-hjälpfunktioner
├── package.json          # Denna package definition
└── tsconfig.json         # TypeScript config
```

### Vad är delat?

#### Types (`types.ts`)
```typescript
export interface Article {
  id: number;
  documentId: string;
  title: string;
  content: string;
  excerpt?: string;
  author?: string;
  // ...
}
```

Både mobilappen OCH web-appen kan importera denna typ:

```typescript
// I apps/mobile/App.tsx
import type { Article } from '@shared/types';

// I apps/web/app/articles/page.tsx  
import type { Article } from '@shared/types';
```

#### API-funktioner (`api.ts`)

```typescript
export async function fetchArticles(apiUrl: string = 'http://localhost:1337') {
  const response = await fetch(`${apiUrl}/api/articles?populate=*`);
  return await response.json();
}
```

Detta används i båda appar:

```typescript
// Mobile: apps/mobile/App.tsx
const data = await fetchArticles(API_URL);

// Web: apps/web/app/articles/page.tsx
const data = await fetchArticles('http://localhost:1337');
```

## 🏗️ Namngivning & Conventions

### Monorepo naming

Olika name-prefixar för olika ändamål:
- `@repo/*` - Befintliga packages (ui, eslint-config)
- `@shared/*` - Nya delade packages

Exempel från `package.json` i appar:

```json
{
  "dependencies": {
    "@repo/ui": "*",
    "@shared/types": "*",
    "next": "16.2.0"
  }
}
```

Asterisken `*` betyder "vilken version som helst från denna monorepo".

## 🔄 Hur det hela funkar tillsammans

### Scenario: Läsa artiklar

1. **Strapi** (`apps/strapi`) - Backend
   - Lagrar artiklar i database
   - Exponerar `/api/articles` endpoint

2. **@shared/types** (`packages/shared`)
   - Definierar vad en `Article` är
   - Exporterar `fetchArticles` funktion

3. **Mobile** (`apps/mobile`)
   ```typescript
   import { Article, fetchArticles } from '@shared/types';
   
   useEffect(() => {
     const data = await fetchArticles('http://192.168.1.100:1337');
     setArticles(data.data);
   }, []);
   ```

4. **Web** (`apps/web`)
   ```typescript
   import { Article } from '@shared/types';
   
   useEffect(() => {
     const response = await fetch('http://localhost:1337/api/articles');
     const data = await response.json();
     setArticles(data.data);
   }, []);
   ```

## 📊 Dependency Graph

```
@shared/types
    ↓
    ├─→ mobile (apps/mobile)
    └─→ web (apps/web)

strapi (apps/strapi)
    ↓
API Data → mobile & web
```

## 🛠️ Lägga till ny shared kod

### Steg 1: Lägg till i `packages/shared/src`

```typescript
// packages/shared/src/hooks.ts
export function useArticles(apiUrl: string) {
  const [articles, setArticles] = useState([]);
  
  useEffect(() => {
    fetchArticles(apiUrl).then(setArticles);
  }, []);
  
  return articles;
}
```

### Steg 2: Exportera från index

```typescript
// packages/shared/src/index.ts
export * from './types';
export * from './api';
export * from './hooks';  // NY EXPORT
```

### Steg 3: Importera i appar

```typescript
// I mobile eller web
import { useArticles } from '@shared/types';

const articles = useArticles('http://localhost:1337');
```

### Steg 4: Bygga

```bash
turbo run build --filter=@shared/types
```

## 🎯 Best practices

### ✅ DO

- Placera typtdefinitioner i `@shared/types`
- Placera återanvändbar login i `@shared/types`
- Källa från `.env` för API-URL:er
- Versionshantera allt i Git

### ❌ DON'T

- Svalna React/React Native-specifika komponenter från shared
- Lagra hemliggeter eller API-nycklar i shared
- Skapa cirkulära beroenden mellan packages

## 📁 Filöversikt

```
packages/shared/
├── src/
│   ├── index.ts
│   │   └─ Re-exporterar allt från andra filer
│   ├── types.ts
│   │   ├─ Article interface
│   │   ├─ ArticlesResponse interface
│   │   └─ STRAPI_API_URL constant
│   └── api.ts
│       ├─ fetchArticles()
│       └─ fetchArticleBySlug()
├── package.json
│   └─ name: "@shared/types"
└── tsconfig.json
    └─ Extends ../../packages/typescript-config/base.json
```

## 🔗 Länkade resurser

- [Turborepo monorepos](https://turborepo.dev/docs/core-concepts/monorepos)
- [WorkSpaces in npm](https://docs.npmjs.com/cli/v7/using-npm/workspaces)
- [Strapi API Documentation](https://docs.strapi.io/dev-docs/api/rest)

---

Genom att dela typ-definitioner och API-funktioner kan vi bygga robust kod på tvärs av plattformer! 🚀
