import { useEffect } from "react";
import { Pressable } from "react-native";
import { StatusBar } from "expo-status-bar";
import { Provider, useDispatch } from "react-redux";
import { createStaticNavigation, DarkTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useFonts, Cinzel_700Bold } from "@expo-google-fonts/cinzel";
import Ionicons from "@expo/vector-icons/Ionicons";

import { store } from "./src/store";
import { reemplazarTodos, cargarCartas } from "./src/store/cartasSlice";
import { cargarCartasGuardadas, suscribirPersistencia } from "./src/store/persistencia";
import { suscribirTabla } from "./src/services/realtime";
import { SesionProvider, useSesion } from "./src/context/SesionContext";
import { colors, headerOpts } from "./src/theme";

import SplashScreen from "./src/screens/SplashScreen";
import LoginScreen from "./src/screens/LoginScreen";
import RegistroScreen from "./src/screens/RegistroScreen";
import InicioScreen from "./src/screens/InicioScreen";
import DetalleScreen from "./src/screens/DetalleScreen";
import MapaScreen from "./src/screens/MapaScreen";
import TiendaScreen from "./src/screens/TiendaScreen";
import BuscarScreen from "./src/screens/BuscarScreen";
import JugadoresScreen from "./src/screens/JugadoresScreen";
import JugadorScreen from "./src/screens/JugadorScreen";
import PerfilScreen from "./src/screens/PerfilScreen";
import CrearCartaScreen from "./src/screens/CrearCartaScreen";
import SugerirTiendaScreen from "./src/screens/SugerirTiendaScreen";
import EditarPerfilScreen from "./src/screens/EditarPerfilScreen";
import MisCartasScreen from "./src/screens/MisCartasScreen";
import ContactoScreen from "./src/screens/ContactoScreen";
import AcercaDeScreen from "./src/screens/AcercaDeScreen";
import ChatScreen from './src/screens/ChatScreen';
import ChatBubble from './src/components/ChatBubble';

// Tema oscuro de navegación con la paleta de la app
const navTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: colors.primary,
    background: colors.bg,
    card: colors.surface,
    text: colors.text,
    border: colors.border,
    notification: colors.accent,
  },
};

const tabIcon = (name) => ({ color, size }) => <Ionicons name={name} color={color} size={size} />;
const botonAgregar = (navigation, ruta, etiqueta) => () => (
  <Pressable onPress={() => navigation.navigate(ruta)} hitSlop={10} accessibilityRole="button" accessibilityLabel={etiqueta}>
    <Ionicons name="add-circle" size={30} color={colors.primary} />
  </Pressable>
);

// Tab Mercado: cartas -> detalle
const InicioStack = createNativeStackNavigator({
  screenOptions: headerOpts,
  screens: {
    Inicio: {
      screen: InicioScreen,
      options: ({ navigation }) => ({
        title: "Mercado de cartas",
        headerRight: botonAgregar(navigation, "CrearCarta", "Publicar carta"),
      }),
    },
    Detalle: { screen: DetalleScreen, options: { title: "Carta" } },
  },
});

// Tab Mapa: tiendas -> detalle de tienda
const MapaStack = createNativeStackNavigator({
  screenOptions: headerOpts,
  screens: {
    Mapa: {
      screen: MapaScreen,
      options: ({ navigation }) => ({
        title: "Tiendas cerca de ti",
        headerRight: botonAgregar(navigation, "SugerirTienda", "Agregar tienda"),
      }),
    },
    Tienda: { screen: TiendaScreen, options: { title: "Tienda" } },
  },
});

// Tab Jugadores: lista -> perfil del jugador
const JugadoresStack = createNativeStackNavigator({
  screenOptions: headerOpts,
  screens: {
    Jugadores: { screen: JugadoresScreen, options: { title: "Jugadores" } },
    Jugador: { screen: JugadorScreen, options: { title: "Jugador" } },
  },
});

const Tabs = createBottomTabNavigator({
  screenOptions: {
    headerShown: false,
    headerStyle: headerOpts.headerStyle,
    headerTintColor: headerOpts.headerTintColor,
    headerTitleStyle: headerOpts.headerTitleStyle,
    tabBarActiveTintColor: colors.primary,
    tabBarInactiveTintColor: colors.muted,
    tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
  },
  screens: {
    InicioTab: { screen: InicioStack, options: { title: "Mercado", tabBarIcon: tabIcon("pricetags") } },
    MapaTab: { screen: MapaStack, options: { title: "Mapa", tabBarIcon: tabIcon("map") } },
    BuscarTab: {
      screen: BuscarScreen,
      options: { title: "Buscar", headerShown: true, tabBarIcon: tabIcon("search") },
    },
    JugadoresTab: { screen: JugadoresStack, options: { title: "Jugadores", tabBarIcon: tabIcon("people") } },
    PerfilTab: {
      screen: PerfilScreen,
      options: { title: "Mi perfil", headerShown: true, tabBarIcon: tabIcon("person") },
    },
  },
});

// Los grupos dependen del estado de la sesión; sin navigate() manual tras login/logout
const useEstaLogueado = () => useSesion().estado === "conSesion";
const useNoEstaLogueado = () => useSesion().estado === "sinSesion";

const RootStack = createNativeStackNavigator({
  screenOptions: headerOpts,
  screens: {
    Main: { if: useEstaLogueado, screen: Tabs, options: { headerShown: false } },
    CrearCarta: {
      if: useEstaLogueado,
      screen: CrearCartaScreen,
      options: { presentation: "modal", title: "Publicar carta" },
    },
    SugerirTienda: {
      if: useEstaLogueado,
      screen: SugerirTiendaScreen,
      options: { presentation: "modal", title: "Agregar tienda" },
    },
    MisCartas: { if: useEstaLogueado, screen: MisCartasScreen, options: { title: "Mis publicaciones" } },
    EditarPerfil: { if: useEstaLogueado, screen: EditarPerfilScreen, options: { title: "Editar perfil" } },
    Contacto: { if: useEstaLogueado, screen: ContactoScreen, options: { title: "Contacto y feedback" } },
    AcercaDe: { if: useEstaLogueado, screen: AcercaDeScreen, options: { title: "Acerca de" } },
    Login: { if: useNoEstaLogueado, screen: LoginScreen, options: { headerShown: false } },
    Registro: { if: useNoEstaLogueado, screen: RegistroScreen, options: { title: "Crear cuenta" } },
  },
});

const Navigation = createStaticNavigation(RootStack);

suscribirPersistencia(store);

// Splash mientras el SDK restaura la sesión (evita el parpadeo Login -> Main)
function Raiz() {
  const { estado } = useSesion();
  const dispatch = useDispatch();

  // Con sesión: carga el mercado y lo mantiene al día en tiempo real (Supabase Realtime)
  useEffect(() => {
    if (estado !== "conSesion") return;
    dispatch(cargarCartas());
    let t;
    const cancelar = suscribirTabla("cartas", () => {
      clearTimeout(t);
      t = setTimeout(() => dispatch(cargarCartas()), 500);
    });
    return () => {
      clearTimeout(t);
      cancelar();
    };
  }, [estado, dispatch]);

  if (estado === "cargando") return <SplashScreen />;
  return <Navigation theme={navTheme} />;
}

export default function App() {
  const [fuentesListas, errorFuentes] = useFonts({ Cinzel_700Bold });

  useEffect(() => {
    cargarCartasGuardadas().then((items) => items && store.dispatch(reemplazarTodos(items)));
  }, []);

  if (!fuentesListas && !errorFuentes) return <SplashScreen />;

  return (
    <Provider store={store}>
      <StatusBar style="light" />
      <SesionProvider>
        <Raiz />
      </SesionProvider>
      <ChatBubble />
    </Provider>
  );
}

