# 🚀 React Native App | Online template

A modern React Native development setup with Expo, GlueStack UI, React Query, and comprehensive scaffolding tools for rapid feature development.

---

## 📋 Table of Contents

- [Project Overview](#-project-overview)
- [Quick Start](#-quick-start)
- [Project Structure](#-project-structure)
- [File Naming Conventions](#-file-naming-conventions)
- [Scaffolding with Plop](#-scaffolding-with-plop)
- [GlueStack UI Theme Configuration](#-gluestack-ui-theme-configuration)
- [API Configuration](#-api-configuration)
- [Development Commands](#-development-commands)

---

## 🎯 Project Overview

This is a scalable React Native application built with:

- **Expo** - Universal React framework for native development
- **Expo Router** - File-based routing system
- **GlueStack UI** - Accessible, customizable component library
- **React Query** - Server state management
- **Axios** - HTTP client with interceptors
- **React Hook Form** - Form state management
- **Zod** - Schema validation
- **Zustand** - Lightweight state management
- **Tailwind CSS** - Utility-first styling
- **NativeWind** - Tailwind CSS for React Native

---

## 🏃 Quick Start

### Prerequisites

```bash
# Node.js 18+ and npm/yarn/pnpm/bun
node --version
npm --version
```

### Installation

```bash
# Install dependencies
npm install
# or
bun install
```

### Run Development Server

```bash
# Start Expo development server
npm run dev

# Or run specific platform
npm run ios      # iOS simulator
npm run android  # Android emulator
npm run web      # Web browser
```

### Code Quality

```bash
# Check linting and formatting issues
npm run lint

# Fix linting and formatting issues
npm run format
```

---

## 🗂️ Project Structure

```
.
├── 📁 app/                              # Expo Router pages (file-based routing)
│   ├── _layout.tsx                     # Root layout wrapper
│   ├── index.tsx                       # Home page (/)
│   └── 📁 home/                        # Feature routes
│       └── index.tsx
│
├── 📁 src/                              # Application source code
│   ├── 📁 components/                  # Reusable UI components
│   │   └── 📁 ui/
│   │       ├── 📁 button/              # Button component
│   │       └── 📁 gluestack-ui-provider/  # Theme provider setup
│   │
│   ├── 📁 config/                      # Configuration files
│   │   ├── axios-client.config.ts      # HTTP client setup
│   │   └── env.ts                      # Environment variables
│   │
│   ├── 📁 constants/                   # Application constants
│   │   └── any-constants.ts
│   │
│   ├── 📁 features/                    # Feature modules (organized by domain)
│   │   └── 📁 home/
│   │       ├── home.screen.tsx         # Main screen component
│   │       ├── home.schema.ts          # Zod validation schema
│   │       └── 📁 hooks/
│   │           └── useHome.hook.tsx    # Feature-specific custom hooks
│   │
│   ├── 📁 hooks/                       # Global custom hooks
│   │   ├── useDebounce.hook.ts
│   │   ├── useFormMutationHook.hook.tsx
│   │   ├── useInfiniteScrollPagination.hook.ts
│   │   ├── useInView.hook.ts
│   │   └── useThrottle.hook.ts
│   │
│   ├── 📁 layout/                      # Global layout components
│   │   └── global.layout.tsx
│   │
│   ├── 📁 lib/                         # Utility functions & helpers
│   │   └── utils.ts
│   │
│   ├── 📁 services/                    # API service layer (Business logic)
│   │   ├── auth.service.ts
│   │   ├── home.service.ts
│   │   ├── index.ts                    # Service exports
│   │   └── 📁 shared/
│   │       └── utils.service.ts        # Shared utilities
│   │
│   ├── 📁 types/                       # TypeScript type definitions
│   │   ├── auth.type.ts
│   │   ├── home.type.ts
│   │   └── 📁 shared/
│   │       ├── base-entity.type.ts
│   │       └── infinite-scroll-pagination.type.ts
│   │
├── 📁 store/                            # Global Zustand store
│   └── bear.store.ts
│
├── 📁 plop-templates/                   # Code generation templates
│   ├── hook.hbs
│   ├── route-screen.hbs
│   ├── schema.hbs
│   ├── screen.hbs
│   ├── service.hbs
│   └── type.hbs
│
├── plopfile.js                          # Plop configuration
├── tailwind.config.js                   # Tailwind CSS configuration
├── nativewind-env.d.ts                  # NativeWind types
├── tsconfig.json                        # TypeScript configuration
├── babel.config.js                      # Babel configuration
├── metro.config.js                      # Metro bundler configuration
├── eslint.config.js                     # ESLint configuration
├── prettier.config.js                   # Prettier configuration
└── package.json                         # Project dependencies
```

---

## 📝 File Naming Conventions

Our project uses **consistent file naming patterns** to instantly recognize what each file does:

### `.screen.tsx`
**Purpose**: Main screen component for a feature/route

```
✅ features/home/home.screen.tsx          # Renders the Home UI
✅ features/profile/profile.screen.tsx
```

**What's inside:**
- Component JSX/TSX rendering
- Integration with hooks and services
- Layout and navigation logic

### `.hook.ts` / `.hook.tsx`
**Purpose**: Custom React hooks for feature logic

```
✅ features/home/hooks/useHome.hook.tsx   # Home feature logic
✅ hooks/useFormMutationHook.hook.tsx     # Global reusable hook
```

**What's inside:**
- React Query mutations/queries
- State management with custom logic
- Side effects and lifecycle management

**Example:**
```typescript
// features/home/hooks/useHome.hook.tsx
export const useHome = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['home'],
    queryFn: HomeService.getHomeData,
  });
  
  return { data, isLoading };
};
```

### `.service.ts`
**Purpose**: API calls and business logic (service layer)

```
✅ services/home.service.ts              # Home API endpoints
✅ services/auth.service.ts              # Authentication logic
```

**What's inside:**
- HTTP requests using Axios
- API endpoint definitions
- Data transformation
- Business logic before UI consumption

**Example:**
```typescript
// services/home.service.ts
export const HomeService = {
  async getHomeData() {
    const { data } = await httpClient.get('/home');
    return data;
  },
}
```

### `.schema.ts`
**Purpose**: Zod validation schemas

```
✅ features/home/home.schema.ts          # Home form validation
```

**What's inside:**
- Zod schema definitions
- Form validation rules
- Type inference from schemas

**Example:**
```typescript
// features/home/home.schema.ts
export const HomeFormSchema = z.object({
  title: z.string().min(1, 'Title required'),
  description: z.string(),
});

export type HomeFormSchemaType = z.infer<typeof HomeFormSchema>;
```

### `.type.ts`
**Purpose**: TypeScript type definitions and interfaces

```
✅ types/home.type.ts                    # Home domain types
✅ types/shared/base-entity.type.ts      # Shared types
```

**What's inside:**
- Type definitions
- Interfaces
- Enums

### File Naming Summary

| Pattern | Location | Purpose | Example |
|---------|----------|---------|---------|
| `.screen.tsx` | `features/[feature]/` | Main feature component | `home.screen.tsx` |
| `.hook.ts` | `features/[feature]/hooks/` or `hooks/` | Custom logic hooks | `useHome.hook.tsx` |
| `.service.ts` | `services/` | API & business logic | `home.service.ts` |
| `.schema.ts` | `features/[feature]/` | Zod validation | `home.schema.ts` |
| `.type.ts` | `types/` | TypeScript definitions | `home.type.ts` |
| `.store.ts` | `store/` | Zustand state | `bear.store.ts` |
| `.layout.tsx` | `layout/` | Layout wrappers | `global.layout.tsx` |

---

## 🛠️ Scaffolding with Plop

Generate new features/routes quickly with **Plop**, our code generator tool. This ensures consistency and saves time!

### Generate a New Route

```bash
npm run plop route
```

You'll be prompted:

```
? Route name (kebab-case): user-profile
```

This will generate:

```
✅ app/user-profile/index.tsx                    # Route file
✅ src/services/user-profile.service.ts          # API service
✅ src/features/user-profile/user-profile.schema.ts    # Validation
✅ src/types/user-profile.type.ts                # Types
✅ src/features/user-profile/hooks/useUserProfile.hook.tsx  # Hook
✅ src/features/user-profile/user-profile.screen.tsx   # Screen component
```

### File Templates

All templates are located in **`plop-templates/`** and can be customized:

- `route-screen.hbs` - Route entry point
- `screen.hbs` - Screen component template
- `service.hbs` - Service layer template
- `schema.hbs` - Validation schema template
- `hook.hbs` - Custom hook template
- `type.hbs` - Type definitions template

---

## 🎨 GlueStack UI Theme Configuration

GlueStack UI comes with pre-configured themes. Customize colors and styling here:

### Theme Configuration

**Location**: [src/components/ui/gluestack-ui-provider/config.ts](src/components/ui/gluestack-ui-provider/config.ts)

### Color System

The theme uses a **semantic color system** with lightness scales (0-950):

```typescript
// src/components/ui/gluestack-ui-provider/config.ts
export const config = {
  light: vars({
    // Primary colors (main brand color)
    '--color-primary-0': '179 179 179',    // Lightest
    '--color-primary-500': '51 51 51',     // Base
    '--color-primary-950': '8 8 8',        // Darkest
    
    // Secondary colors (neutral/background)
    '--color-secondary-0': '253 253 253',
    '--color-secondary-500': '217 217 219',
    
    // Tertiary colors (accent/highlights)
    '--color-tertiary-0': '255 250 245',
    '--color-tertiary-500': '231 129 40',
    
    // Error colors (alerts/validation)
    '--color-error-0': '254 233 233',
    '--color-error-500': '...', // Error red
  }),
};
```

### Edit Theme Colors

1. **Open** [src/components/ui/gluestack-ui-provider/config.ts](src/components/ui/gluestack-ui-provider/config.ts)

2. **Modify color values** (RGB format):
   ```typescript
   '--color-primary-500': '51 51 51',  // Change primary color
   ```

3. **Colors use RGB format** (no #, no commas):
   - `'51 51 51'` = RGB(51, 51, 51) = #333333
   - Use a color picker tool to convert HEX → RGB

3. **Find your RGB values**:
   - Use [this converter](https://www.rapidtables.com/convert/color/hex-to-rgb.html)
   - Or use a color picker in your browser

4. **Color scales explanation**:
   - `0` = Lightest variant (almost white)
   - `50` = Very light
   - `100-400` = Light to medium
   - `500` = Base/main color
   - `600-700` = Darker variants
   - `800-950` = Very dark to near black

### Using Theme in Components

```typescript
// Use theme colors in your components
import { Button, Text, View } from '@gluestack-ui/core';

export function MyComponent() {
  return (
    <Button bgColor="$primary500">
      <Text color="$secondary0">Click me</Text>
    </Button>
  );
}
```

### Example: Change Primary Color to Blue

```typescript
// Before: Gray
'--color-primary-500': '51 51 51',

// After: Blue
'--color-primary-500': '59 130 246',  // RGB for #3B82F6
```

Then use: `<Button bgColor="$primary500">` → Blue button! 🎨

---

## 🔗 API Configuration

Your project is pre-configured with **Axios** and **React Query** for seamless API integration.

### Axios Configuration

**Location**: [src/config/axios-client.config.ts](src/config/axios-client.config.ts)

**Features:**
- ✅ Base URL auto-configured from env variables
- ✅ Request/Response interceptors
- ✅ FormData handling for file uploads
- ✅ Debug logging in development
- ✅ Token management support (uncomment auth logic)
- ✅ Timeout: 10 seconds

**Setup:**

```typescript
// src/config/env.ts
export const NEXT_PUBLIC_API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000/api';
```

**Using Axios:**

```typescript
import { httpClient } from '@/config/axios-client.config';

// GET request
const { data } = await httpClient.get('/users');

// POST with data
const { data } = await httpClient.post('/users', { name: 'John' });

// POST with file upload
const formData = new FormData();
formData.append('file', file);
const { data } = await httpClient.post('/upload', formData);
```

### React Query Configuration

**Features:**
- ✅ Automatic caching and background refetching
- ✅ Optimistic updates support
- ✅ Infinite scroll pagination helpers
- ✅ Devtools integration

**Using React Query:**

```typescript
import { useQuery, useMutation } from '@tanstack/react-query';

// Fetch data with automatic caching
const { data, isLoading, error } = useQuery({
  queryKey: ['users'],
  queryFn: () => httpClient.get('/users'),
});

// Mutate (POST/PUT/DELETE)
const { mutate } = useMutation({
  mutationFn: (newUser) => httpClient.post('/users', newUser),
  onSuccess: () => {
    // Refetch or show toast
    queryClient.invalidateQueries({ queryKey: ['users'] });
  },
});

mutate({ name: 'Jane' });
```

### Hook Pattern with React Query

**Location**: [src/hooks/useFormMutationHook.hook.tsx](src/hooks/useFormMutationHook.hook.tsx)

This hook combines **React Hook Form** + **React Query** + **Zod**:

```typescript
// features/home/hooks/useHome.hook.tsx
import { useFormMutationHook } from '@/hooks/useFormMutationHook.hook';
import { HomeFormSchema } from '../home.schema';
import { HomeService } from '@/services/home.service';

export const useHome = () => {
  return useFormMutationHook({
    schema: HomeFormSchema,
    mutationFn: HomeService.createHome,
    onSuccess: () => console.log('Success! 🎉'),
  });
};
```

---

## 📱 Development Commands

### Development

```bash
# Start development server (Expo)
npm run dev

# Run on iOS simulator
npm run ios

# Run on Android emulator
npm run android

# Run on web browser
npm run web
```

### Code Quality

```bash
# Check linting and formatting
npm run lint

# Fix linting and formatting issues
npm run format
```

### Build

```bash
# Prebuild for native platforms
npm run prebuild
```

---

## 🚀 Development Workflow

### 1. Create New Feature

```bash
npm run plop route
# Answer prompt: my-new-feature
```

### 2. Edit Service

```typescript
// src/services/my-new-feature.service.ts
export const MyNewFeatureService = {
  async fetchData() {
    const { data } = await httpClient.get('/my-new-feature');
    return data;
  },
}
```

### 3. Create Hook

```typescript
// src/features/my-new-feature/hooks/useMyNewFeature.hook.tsx
export const useMyNewFeature = () => {
  const { data, isLoading } = useQuery({
    queryKey: ['myNewFeature'],
    queryFn: MyNewFeatureService.fetchData,
  });
  return { data, isLoading };
};
```

### 4. Build Screen

```typescript
// src/features/my-new-feature/my-new-feature.screen.tsx
import { useMyNewFeature } from './hooks/useMyNewFeature.hook';

export default function MyNewFeatureScreen() {
  const { data, isLoading } = useMyNewFeature();
  
  return (
    <View>
      {isLoading ? <Text>Loading...</Text> : <Text>{data?.title}</Text>}
    </View>
  );
}
```

### 5. Format & Commit

```bash
npm run format
git add .
git commit -m "feat: add my-new-feature"
```

---

## 🎓 Key Concepts

### Separation of Concerns

- **`.screen.tsx`** - UI/Presentation Logic
- **`.hook.tsx`** - Component Logic & Data Fetching
- **`.service.ts`** - API Calls & Business Logic
- **`.schema.ts`** - Validation Rules
- **`.type.ts`** - Type Definitions

### Data Flow

```
API (httpClient)
    ↓
Service Layer (.service.ts)
    ↓
Custom Hook (.hook.tsx)
    ↓
React Query (caching, refetch)
    ↓
Component/Screen (.screen.tsx)
    ↓
UI Render 🎨
```

---

## 📚 Useful Hooks

Pre-built hooks for common patterns:

| Hook | Purpose | Usage |
|------|---------|-------|
| `useDebounce` | Debounce values | Search input delays |
| `useThrottle` | Throttle callbacks | Scroll event handlers |
| `useInfiniteScrollPagination` | Infinite scroll | Load more items |
| `useInView` | Detect visible elements | Lazy loading |
| `useFormMutationHook` | Form + Mutation | Form submissions |

---

## 💡 Tips & Best Practices

✅ **DO:**
- Use Plop to generate scaffolding
- Keep services focused on API logic
- Use React Query for server state
- Use Zustand for client state
- Validate with Zod schemas
- Keep components small and focused

❌ **DON'T:**
- Call HTTP directly in components
- Mix business logic with UI logic
- Store server data in Zustand
- Skip TypeScript types

---

## 🆘 Troubleshooting

### Expo won't start?

```bash
# Clear cache and reinstall
rm -rf node_modules
npm install
npm run dev
```

### Types not recognized?

```bash
# Restart TypeScript server in VS Code
Cmd/Ctrl + Shift + P → "Restart TS Server"
```

### API calls failing?

1. Check `src/config/env.ts` - is `EXPO_PUBLIC_API_URL` set?
2. Enable debug mode in `axios-client.config.ts` - see request logs
3. Check React Query devtools for cache state

---

## 📖 Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Query Docs](https://tanstack.com/query/latest)
- [GlueStack UI Components](https://gluestack.io/)
- [Zod Validation](https://zod.dev/)
- [Zustand Store](https://github.com/pmndrs/zustand)

---

## 🤝 Contributing

1. Create a new feature using Plop: `npm run plop route`
2. Follow file naming conventions
3. Keep components and logic separated
4. Run `npm run format` before committing
5. Create meaningful commit messages

---

Happy coding! 🎉
