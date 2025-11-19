import { router } from 'expo-router';
import { useState } from "react";
import { Alert, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { Button } from "../components/botao/button";
import { useSolicitacoesDatabase } from "../database/useSolicitacaoDatabase";

export default function Solicitar() {
  const solicitacoesDB = useSolicitacoesDatabase();
  const [endereco, setEndereco] = useState("");
  const [peso, setPeso] = useState("");
  const [largura, setLargura] = useState("");
  const [altura, setAltura] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleEnviar() {
    if (!endereco.trim() || !largura.trim() || !altura.trim()) {
      Alert.alert("Atenção", "Preencha Endereço, Largura e Altura (peso e opcional).");
      return;
    }
    
  }
  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      style={styles.container1}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.formContainer}>
          <Text style={styles.label}>Endereço (Rua, número e cidade) *</Text>
          <TextInput
            style={styles.input}
            placeholder="Digite o endereço"
            value={endereco}
            onChangeText={setEndereco}
            editable={!loading}
          />

          <Text style={styles.label}>Peso aproximado (Kg) — opcional</Text>
          <TextInput
            style={styles.input}
            placeholder="Peso (kg)"
            keyboardType="numeric"
            value={peso}
            onChangeText={setPeso}
            editable={!loading}
          />

          <Text style={styles.label}>Largura (cm) *</Text>
          <TextInput
            style={styles.input}
            placeholder="Largura (cm)"
            keyboardType="numeric"
            value={largura}
            onChangeText={setLargura}
            editable={!loading}
          />

          <Text style={styles.label}>Altura (cm) *</Text>
          <TextInput
            style={styles.input}
            placeholder="Altura (cm)"
            keyboardType="numeric"
            value={altura}
            onChangeText={setAltura}
            editable={!loading}
          />

          <View style={styles.rowButtons}>
            <View style={styles.buttonBox}>
              <Button title="Enviar" onPress={() => {
                setEndereco(""); setPeso(""); setLargura(""); setAltura(""); router.push('./motoristas')
              }} />
            </View>

            <View style={styles.buttonBox}>
              <Button title="Cancelar" onPress={() => {
                setEndereco(""); setPeso(""); setLargura(""); setAltura(""); router.push('./inicio')
              }} />
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container1: { 
    flex: 1, 
    backgroundColor: "#156874" 
  },
  scrollContent: { 
    alignItems: "center", 
    paddingVertical: 20 
  },
  formContainer: {
    width: "90%",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 20,
    elevation: 4,
  },
  label: { 
    fontSize: 16, 
    color: "#333", 
    marginBottom: 5 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    color: "#000",
    marginBottom: 15,
  },
  rowButtons: { 
    flexDirection: "row", 
    justifyContent: "center", 
    gap: 10 },
  buttonBox: { 
    flex: 1 
  },
});