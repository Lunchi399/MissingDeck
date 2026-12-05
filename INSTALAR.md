# Instalación de TCG Trade

## 1. Dependencias (dentro del proyecto Expo)
```bash
npx expo install @react-navigation/native @react-navigation/native-stack @react-navigation/bottom-tabs react-native-screens react-native-safe-area-context
npx expo install @expo/vector-icons @react-native-async-storage/async-storage
npx expo install @supabase/supabase-js expo-secure-store react-native-url-polyfill react-native-get-random-values
npx expo install react-native-maps expo-location
npm install @reduxjs/toolkit react-redux react-hook-form zod @hookform/resolvers aes-js
# Solo para probar en web:
npx expo install react-dom react-native-web @expo/metro-runtime
```

## 2. Supabase
1. Crea un proyecto en supabase.com.
2. Project Settings > API: copia la **Project URL** y la clave **anon/publishable**.
3. Copia `.env.example` a `.env` y completa las dos variables. Agrega `.env` al `.gitignore`.
4. SQL Editor: ejecuta **todo** `supabase/schema.sql` (crea perfiles, cartas y tiendas con RLS y Realtime).
5. Authentication > Sign In / Providers > Email: para pruebas puedes desactivar "Confirm email".

## 3. Ejecutar
```bash
npx expo start -c
```
Escanea el QR con Expo Go. Acepta el permiso de ubicación para que el mapa inicie donde estás.

## 4. Datos de las tiendas
Las 6 tiendas del script son **de ejemplo** (no son reales). Agrega las reales desde la app (Mi perfil > Agregar una tienda, estando en el local) o desde Supabase > Table Editor > `tiendas`, y borra las de ejemplo.

## 5. Builds propias (no Expo Go)
Agrega el plugin de `expo-location` (con el texto del permiso) y, en Android, una clave de Google Maps en `app.json` (`android.config.googleMaps.apiKey`).
