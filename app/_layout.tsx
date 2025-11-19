
import { ScrollView, StyleSheet, Text } from "react-native";
import { Drawer } from "expo-router/drawer";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { useEffect } from "react";
import * as SQLite from "expo-sqlite";
import { initializeDatabase } from "../database/initializeDatabase";

export default function Layout() {
  useEffect(() => {
    async function setupDB() {
      console.log("🔄 Inicializando DB…");

      const db = await SQLite.openDatabaseAsync("perfil.db");

      try {
        await initializeDatabase(db);
        console.log("✅ Banco pronto!");
      } catch (e) {
        console.log("❌ Erro ao iniciar DB:", e);
      }
    }

    setupDB();
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <Drawer screenOptions={{
        headerStyle: { backgroundColor: "#fff" },
        headerTintColor: "#156874",
      }}>
        <Drawer.Screen name="index" options={{ title: "Página Inicial" }} />
        <Drawer.Screen name="login" options={{ title: "Login" }} />
        <Drawer.Screen name="register" options={{ title: "Cadastro" }} />
        <Drawer.Screen name="driverregister" options={{ title: "Cadastro Motorista" }} />
      </Drawer>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  menuContainer: {
    flex: 1,
    backgroundColor: "#0e4853ff",
    paddingTop: 40,
  },
  menuItem: {
    paddingVertical: 22,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#ffffff20",
  },
  menuText: {
    fontSize: 20,
    color: "#fff",
    fontWeight: "400",
  },
});