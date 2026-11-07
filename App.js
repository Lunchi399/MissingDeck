import { useEffect } from "react";
import { Pressable } from "react-native";
import { Provider } from "react-redux";
import { createStaticNavigation } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import Ionicons from "@expo/vector-icons/Ionicons";

import { store } from "./src/store";
import { reemplazarTodos } from "./src/store/reportesSlice";
import { cargarReportes, suscribirPersistencia } from "./src/store/persistencia";
import { SesionProvider, useSesion } from "./src/context/SesionContext";
import { colors } from "./src/theme";

import LoginScreen from "./src/screens/LoginScreen";
import InicioScreen from "./src/screens/InicioScreen";
import DetalleScreen from "./src/screens/DetalleScreen";
import BuscarScreen from "./src/screens/BuscarScreen";
import PerfilScreen from "./src/screens/PerfilScreen";
import CrearReporteScreen from "./src/screens/CrearReporteScreen";
import AcercaDeScreen from "./src/screens/AcercaDeScreen";
import ContactoScreen from "./src/screens/ContactoScreen";

const tabIcon = (name) => ({ color, size }) => <Ionicons name={name} color={color} size={size} />;

// Tab Inicio: stack lista -> detalle
const InicioStack = createNativeStackNavigator({
  screens: {
    Inicio: {
      screen: InicioScreen,
      options: ({ navigation }) => ({
        title: "Cartas publicadas",
        headerRight: () => (
          <Pressable onPress={() => navigation.navigate("CrearReporte")} hitSlop={10}>
            <Ionicons name="add-circle" size={28} color={colors.primary} />
          </Pressable>
        ),
      }),
    },
    Detalle: { screen: DetalleScreen, options: { title: "Carta" } },
  },
});

const Tabs = createBottomTabNavigator({
  screenOptions: { headerShown: false, tabBarActiveTintColor: colors.primary },
  screens: {
    InicioTab: { screen: InicioStack, options: { title: "Mercado", tabBarIcon: tabIcon("home") } },
    BuscarTab: {
      screen: BuscarScreen,
      options: { title: "Buscar", headerShown: true, tabBarIcon: tabIcon("search") },
    },
    PerfilTab: {
      screen: PerfilScreen,
      options: { title: "Mi perfil", headerShown: true, tabBarIcon: tabIcon("person") },
    },
  },
});

const useEstaLogueado = () => useSesion().estaLogueado;
const useNoEstaLogueado = () => !useSesion().estaLogueado;

const RootStack = createNativeStackNavigator({
  screens: {
    Main: { if: useEstaLogueado, screen: Tabs, options: { headerShown: false } },
    CrearReporte: {
      if: useEstaLogueado,
      screen: CrearReporteScreen,
      options: { presentation: "modal", title: "Publicar carta" },
    },
    Contacto: { if: useEstaLogueado, screen: ContactoScreen, options: { title: "Contacto y feedback" } },
    AcercaDe: { if: useEstaLogueado, screen: AcercaDeScreen, options: { title: "Acerca de" } },
    Login: { if: useNoEstaLogueado, screen: LoginScreen, options: { headerShown: false } },
  },
});

const Navigation = createStaticNavigation(RootStack);

suscribirPersistencia(store);

export default function App() {
  useEffect(() => {
    cargarReportes().then((items) => items && store.dispatch(reemplazarTodos(items)));
  }, []);

  return (
    <Provider store={store}>
      <SesionProvider>
        <Navigation />
      </SesionProvider>
    </Provider>
  );
}
