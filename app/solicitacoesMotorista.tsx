import { router } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Solicitacao, useSolicitacoesDatabase } from "../database/useSolicitacaoDatabase";

const MOTORISTA_ID_EXEMPLO = 1;

export default function SolicitacoesMotoristaScreen() {
  const db = useSolicitacoesDatabase();
  const [lista, setLista] = useState<Solicitacao[]>([]);
  useEffect(() => {
    carregar();
  }, []);

  async function carregar() {
    try {
      const arr = await db.listSolicitacoesByMotorista(MOTORISTA_ID_EXEMPLO);
      setLista(arr);
    } catch (e) {
      console.error(e);
      Alert.alert("Erro", "Falha ao carregar solicitações.");
    }
  }
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.titulo}>Minhas Solicitações</Text>

        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Voltar</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.listContainer}>
        {lista.length === 0 ? (
          <Text style={styles.empty}>Nenhuma solicitação encontrada.</Text>
        ) : (
          lista.map((s) => (
            <View key={String(s.id)} style={styles.card}>
              <Text style={styles.nome}>Endereço: {s.endereco}</Text>
              <Text style={styles.info}>Peso: {s.peso ?? "—"}</Text>
              <Text style={styles.info}>Largura: {s.largura} cm</Text>
              <Text style={styles.info}>Altura: {s.altura} cm</Text>
              <Text style={styles.info}>Status: {s.status}</Text>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    backgroundColor: "#156874", 
    flex: 1, 
    paddingTop: 40 
  },
  header: { 
    alignItems: "center", 
    marginBottom: 10 
  },
  titulo: { 
    fontSize: 26, 
    fontWeight: "bold", 
    color: "#fff" 
  },
  backButton: {
    position: "absolute",
    left: 20,
    top: 5,
    backgroundColor: "#fff",
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 8,
  },
  backButtonText: { 
    color: "#156874", 
    fontSize: 14, 
    fontWeight: "bold" 
  },
  listContainer: { 
    paddingHorizontal: 20, 
    paddingBottom: 40 
  },
  card: { 
    backgroundColor: "#fff", 
    padding: 15, 
    borderRadius: 10, 
    marginBottom: 15 
  },
  nome: { 
    fontSize: 18, 
    fontWeight: "700", 
    marginBottom: 8, 
    color: "#156874" 
  },
  info: { 
    fontSize: 15, 
    color: "#333" 
  },
  empty: { 
    color: "#fff", 
    fontSize: 18, 
    textAlign: "center", 
    marginTop: 40 
  },
});