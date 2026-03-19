# Encárgalo Mobile

## Stack

- React Native + Expo SDK 51 + TypeScript (strict mode)
- Package manager: npm — NUNCA usar bun ni yarn

## Comandos

- `npx expo start` → servidor Expo
- `npx expo start --android` → abrir en Android
- `npx expo run:ios` → abrir en iOS
- `npm install <paquete>` → instalar dependencia
- `npm install --save-dev <paquete>` → instalar dev dependency

## Librerías core

- React Native Paper → UI components (primary: #fc6b2b)
- NativeWind v4 → estilos con clases Tailwind
- Zustand → estado global
- Axios → llamadas HTTP (instancia en src/lib/axios.ts)
- React Native Reanimated 3 → animaciones de componentes
- React Native Gesture Handler → gestos
- @gorhom/bottom-sheet → drawers y modales desde abajo
- expo-secure-store → persistencia encriptada (reemplaza localStorage + CryptoJS)
- react-native-maps → mapas y selección de dirección
- lottie-react-native → animaciones Lottie
- WebSocket nativo → tiempo real

## Navegación — Expo Router

- Todas las rutas viven en la carpeta app/
- Grupos de rutas: (auth)/ para login/registro, (app)/ para el resto
- Rutas siempre desde constants/routes.ts — nunca strings literales
- Para navegar: import { router } from 'expo-router'
  router.push(ROUTES.HOME)
  router.replace(ROUTES.HOME)  ← equivalente a replace:true en web
- Las transiciones entre pantallas son nativas automáticas
  NO recrear animaciones de página con Reanimated — Expo Router las maneja

## Animaciones

- Transiciones de pantalla: Expo Router automático — no tocar
- Animaciones de componentes: React Native Reanimated 3
- Drawers / bottom sheets: @gorhom/bottom-sheet — siempre
  NO usar Modal de React Native para contenido que sube desde abajo
- Gestos: React Native Gesture Handler

## Estructura

app/                  → rutas Expo Router
  (auth)/             → pantallas sin autenticación
  (app)/              → pantallas principales
features/             → módulos por dominio
  [feature]/
  ├── components/     → componentes exclusivos del módulo
  ├── hooks/          → hooks exclusivos del módulo
  ├── services/       → llamadas API del módulo
  ├── store/          → estado Zustand del módulo
  ├── types/          → tipos e interfaces del módulo
  └── utils/          → utilidades del módulo
components/           → componentes reutilizables globales
store/                → stores Zustand globales
services/             → servicios globales
lib/                  → configuración axios, websocket
constants/            → rutas, keys, tema
utils/                → utilidades puras

## Convenciones

### Componentes
- PascalCase para nombres de archivos y componentes
- Un componente por archivo
- Props siempre tipadas con interface encima del componente
- Nunca usar View como wrapper si hay un componente semántico

### Zustand
- Un store por feature o dominio
- Tipado completo
- Siempre con selector:
  const cart = useCartStore((s) => s.cart)
- Persistencia con expo-secure-store, nunca AsyncStorage directo

### Axios
- Configuración en lib/axios.ts
- Nunca en componentes — siempre a través de services/
- Siempre tipado con genéricos: axios.get<MyType>(url)
- Siempre withCredentials: true

### Servicios
- Siempre async/await, nunca .then()
- Errores tipados como AxiosError

### TypeScript
- Sin any, sin @ts-ignore
- Interfaces para objetos, type para uniones
- Tipos compartidos en types/

## Git workflow — obligatorio

1. Crear branch antes de tocar cualquier archivo:
   - feat/nombre-corto
   - fix/nombre-corto
   - refactor/nombre-corto
   - chore/nombre-corto
2. Commit por cada bloque de cambios relacionados
3. Nunca trabajar directo en main

## Lo que Claude NO debe hacer

- Usar bun ni yarn — solo npm con Expo
- Usar any o ts-ignore
- Usar Modal de React Native para bottom sheets — usar @gorhom/bottom-sheet
- Crear animaciones de transición de pantalla — Expo Router las maneja
- Llamar axios directamente desde un componente
- Poner lógica de negocio en componentes
- Usar AsyncStorage directamente — siempre expo-secure-store
- Usar strings literales de rutas — siempre constants/routes.ts

## Archivos y carpetas que Claude NUNCA debe eliminar

- app/ y todo su contenido
- features/ y todo su contenido
- components/ y todo su contenido
- CLAUDE.md