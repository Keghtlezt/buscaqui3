import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Motorista, useMotoristaDatabase } from "../database/useMotoristaDatabase";

export default function MotoristasScreen() {

  const motoristaDB = useMotoristaDatabase();
  const [motoristas, setMotoristas] = useState<Motorista[]>([]);

  useEffect(() => {
    carregarMotoristas();
  }, []);

  async function carregarMotoristas() {
    try {
      const lista = await motoristaDB.getAllMotoristas();
      setMotoristas(lista);
    } catch (e) {
      console.log("Erro ao carregar motorista:", e);
    }
  }

  function solicitarMotorista(motorista: Motorista) {
    Alert.alert(
      "Solicitado com sucesso",
      `O motorista ${motorista.name} foi solicitado!`,
      [
        {
          text: "OK",
          onPress: () => router.push("./inicio")
        }
      ]
    );
  }

  return (
    <View style={styles.container1}>
      <View style={styles.header}>
        <Text style={styles.titulo}>Motoristas Cadastrados</Text>
      </View>

      <ScrollView contentContainerStyle={styles.listContainer}>
        {motoristas.length === 0 ? (
          <Text style={styles.empty}>Nenhum motorista cadastrado.</Text>
        ) : (
          motoristas.map((m) => (
            <TouchableOpacity 
              key={m.id} 
              style={styles.card} 
              onPress={() => solicitarMotorista(m)}
            >
              <Text style={styles.nome}>{m.name}</Text>
              <Text style={styles.info}>📧 {m.email}</Text>
              <Text style={styles.info}>📞 {m.telefone}</Text>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container1: {
    backgroundColor: "#156874",
    flex: 1,
    paddingTop: 40,
  },
  header: {
    alignItems: "center",
    marginBottom: 10,
  },
  titulo: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#fff",
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  nome: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#156874",
  },
  info: {
    fontSize: 16,
    color: "#333",
    marginBottom: 4,
  },
  empty: {
    color: "#fff",
    fontSize: 18,
    textAlign: "center",
    marginTop: 40,
    marginLeft: 30,
  },
});
