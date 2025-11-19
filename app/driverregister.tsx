import { router } from 'expo-router';
import { useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, View } from 'react-native';
import { Button } from '../components/botao/button';
import { useMotoristaDatabase } from '../database/useMotoristaDatabase';

const DriverRegister = () => {
  const motoristaDB = useMotoristaDatabase();

  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [senhaNovamente, setSenhaNovamente] = useState('');
  const [dataNascimento, setDataNascimento] = useState('');
  const [telefone, setTelefone] = useState('');
  const [cpf, setCpf] = useState('');
  const [cnh, setCnh] = useState('');

  const formatarData = (text: string) => {
    const numeros = text.replace(/\D/g, '');
    if (numeros.length <= 2) return numeros;
    if (numeros.length <= 4) return `${numeros.slice(0, 2)}/${numeros.slice(2)}`;
    return `${numeros.slice(0, 2)}/${numeros.slice(2, 4)}/${numeros.slice(4, 8)}`;
  };

  const handleDataChange = (text: string) => setDataNascimento(formatarData(text));

  async function handleRegister() {
    if (!nome || !email || !senha || !senhaNovamente || !dataNascimento || !telefone || !cpf || !cnh) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos');
      return;
    }

    if (senha !== senhaNovamente) {
      Alert.alert('Erro', 'As senhas não coincidem');
      return;
    }

    if (dataNascimento.length < 10) {
      Alert.alert('Erro', 'Data de nascimento inválida');
      return;
    }

    try {
      await motoristaDB.createMotorista({
        name: nome,
        email,
        senha,
        datanascimento: dataNascimento,
        telefone,
        cpf,
        cnh,
      });

      Alert.alert('Sucesso', 'Cadastro de motorista realizado!');
      router.push('./login');

    } catch (error: any) {
      console.log('Erro ao cadastrar motorista:', error);
      Alert.alert('Erro', error?.message ?? 'Falha ao registrar motorista');
    }
  }

  return (
    <View style={styles.caixa}>
      <Text style={styles.letra}>Nome completo</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite seu nome"
        placeholderTextColor="#999"
        onChangeText={setNome}
        value={nome}
      />

      <View style={styles.containerCpfData}>
        <View style={styles.containerCpf}>
          <Text style={styles.letra}>CPF</Text>
          <TextInput
            style={styles.inputCpf}
            placeholder="Digite seu CPF"
            keyboardType="numeric"
            placeholderTextColor="#999"
            onChangeText={setCpf}
            value={cpf}
          />
        </View>

        <View style={styles.containerData}>
          <Text style={styles.letra}>Data de Nascimento</Text>
          <TextInput
            style={styles.inputData}
            placeholder="DD/MM/AAAA"
            placeholderTextColor="#999"
            keyboardType="numeric"
            maxLength={10}
            onChangeText={handleDataChange}
            value={dataNascimento}
          />
        </View>
      </View>

      <Text style={styles.letra}>CNH</Text>
      <TextInput
        style={styles.inputTelefone}
        placeholder="Digite sua CNH"
        placeholderTextColor="#999"
        onChangeText={setCnh}
        value={cnh}
      />

      <Text style={styles.letra}>Telefone</Text>
      <TextInput
        style={styles.inputTelefone}
        placeholder="Digite seu telefone"
        placeholderTextColor="#999"
        keyboardType="numeric"
        onChangeText={setTelefone}
        value={telefone}
      />

      <Text style={styles.letra}>Email</Text>
      <TextInput
        style={styles.input}
        placeholder="seuemail@email.com"
        placeholderTextColor="#999"
        keyboardType="email-address"
        autoCapitalize="none"
        onChangeText={setEmail}
        value={email}
      />

      <Text style={styles.letra}>Senha</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite sua senha"
        placeholderTextColor="#999"
        secureTextEntry={true}
        onChangeText={setSenha}
        value={senha}
      />

      <Text style={styles.letra}>Confirmar senha</Text>
      <TextInput
        style={styles.input}
        placeholder="Digite sua senha novamente"
        placeholderTextColor="#999"
        secureTextEntry={true}
        onChangeText={setSenhaNovamente}
        value={senhaNovamente}
      />

      <View style={styles.containerRegistro}>
        <Button title='Cadastrar' onPress={handleRegister} />
      </View>
    </View>
  );
};

export default DriverRegister;
const styles = StyleSheet.create({
  titleContainer:{
    color:'rgba(243, 243, 245, 0.87)',
    alignItems: 'center',
    fontSize: 40,
  },
  containerRegistro: {
    paddingTop: 15,
    alignItems: 'center',
  },
  containerCpfData: {
    flexDirection: "row",
    gap: 0,
  },
  containerCpf: {
    flex: 1,
    marginRight: -55,
  },
  containerData: {
    flex: 1,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    minHeight: 50,
    color: '#000000ff',
    borderRadius:8,
    fontSize: 16,
    backgroundColor: '#fff',
    marginLeft: 5,
    marginRight: 5,
  },
  inputData: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    width: 160,
    minHeight: 50,
    color: '#000000ff',
    borderRadius:8,
    fontSize: 16,
    backgroundColor: '#fff',
    marginLeft: 5,
  },
  inputCpf: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    width: 150,
    minHeight: 50,
    color: '#000000ff',
    borderRadius:8,
    fontSize: 16,
    backgroundColor: '#fff',
    marginLeft: 5,
  },
  inputTelefone: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    minHeight: 50,
    color: '#000000ff',
    borderRadius:8,
    fontSize: 16,
    backgroundColor: '#fff',
    marginLeft: 5,
    marginRight: 180,
  },
  caixa: {
    height: "100%",
    width: "100%",
    paddingTop: 30,
    backgroundColor: "#156874",
  },
  letra: {
    marginTop:10,
    fontSize: 20,
    color: '#EDE6E6',
    marginLeft: 12,
  },
});
