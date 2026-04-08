# Encárgalo Mobile

Aplicación móvil de Encárgalo construida con React Native y Expo. Permite a los usuarios explorar tiendas cercanas, gestionar direcciones y realizar pedidos.

---

## Stack

| Tecnología | Versión |
|---|---|
| Expo SDK | 51 |
| React Native | 0.74 |
| TypeScript | strict mode |
| React Native Paper | 5.x |
| NativeWind | v4 |
| Zustand | estado global |
| Axios | HTTP |
| Reanimated | 3.x |
| Expo Router | v3 |

---

## Requisitos previos

- Node.js 18+
- npm
- Expo Go (dispositivo físico) o Android/iOS Emulator

---

## Instalación

```bash
git clone git@github.com:Runbex789/encargalo.app.mobile.git
cd encargalo.app.mobile
npm install
```

### Variables de entorno

Copia el archivo de ejemplo y completa los valores:

```bash
cp .env.example .env
```

| Variable | Descripción |
|---|---|
| `EXPO_PUBLIC_API_URL` | URL base de la API backend |
| `EXPO_PUBLIC_GOOGLE_MAPS_API_KEY` | API Key de Google Maps |

---

## Comandos

```bash
# Iniciar servidor Expo
npx expo start

# Abrir en Android
npx expo start --android

# Abrir en iOS
npx expo run:ios
```

---

## Estructura del proyecto

```
app/                    → Rutas (Expo Router)
  (auth)/               → Pantallas sin autenticación
  (app)/                → Pantallas principales
features/               → Módulos por dominio
  address/              → Gestión de direcciones
  auth/                 → Autenticación
  home/                 → Home y tiendas cercanas
  app/                  → Componentes globales de la app
components/             → Componentes reutilizables globales
store/                  → Stores Zustand globales
services/               → Servicios globales
lib/                    → Configuración Axios / WebSocket
constants/              → Rutas, keys, tema
utils/                  → Utilidades puras
```

---

## Navegación

La navegación está gestionada completamente por **Expo Router**. Las rutas siempre se referencian desde `constants/routes.ts`, nunca con strings literales.

```ts
import { router } from 'expo-router';
import { ROUTES } from '@/constants/routes';

router.push(ROUTES.HOME);
```

---

## Convenciones

- **Componentes**: PascalCase, un componente por archivo, props tipadas con `interface`
- **Stores**: un store por dominio, siempre con selector
- **Servicios**: `async/await`, tipados con genéricos, nunca llamar Axios desde un componente
- **Estilos**: NativeWind v4 (Tailwind) + `StyleSheet` de React Native
- **Animaciones de componentes**: React Native Reanimated 3
- **Drawers / Bottom sheets**: `@gorhom/bottom-sheet`
- **Persistencia**: `expo-secure-store`, nunca `AsyncStorage` directamente

---

## Git workflow

```
master    → producción
develop   → integración
feat/*    → nuevas funcionalidades
fix/*     → correcciones
refactor/ → refactorizaciones
chore/    → tareas de mantenimiento
```

---

## Licencia

Privado — todos los derechos reservados.
