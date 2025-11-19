import { router } from 'expo-router';
import { useState, useRef } from 'react';
import { Alert, StyleSheet, Text, TextInput, View } from 'react-native';
import { Button } from '../components/botao/button';
import { usePerfilDatabase } from '../database/usePerfilDatabase';

const MyMultilineInput = () => {
  const perfilDatabase = usePerfilDatabase();
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [dataNascimento, setDataNascimento] = useState('');
  const [senhanovamente, setSenhaNovamente] = useState('');
  const [telefone, setTelefone] = useState('');
  const [cpf, setCpf] = useState('');

    const nomeRef = useRef<TextInput>(null);
    const cpfRef = useRef<TextInput>(null);
    const dataRef = useRef<TextInput>(null);
    const telefoneRef = useRef<TextInput>(null);
    const emailRef = useRef<TextInput>(null);
    const senhaRef = useRef<TextInput>(null);
    const senhaNovamenteRef = useRef<TextInput>(null);

  const formatarData = (text: string) => {
    const numeros = text.replace(/\D/g, '');
    if (numeros.length <= 2) return numeros;
    if (numeros.length <= 4) return `${numeros.slice(0, 2)}/${numeros.slice(2)}`;
    return `${numeros.slice(0, 2)}/${numeros.slice(2, 4)}/${numeros.slice(4, 8)}`;
  };
  const handleDataChange = (text: string) => setDataNascimento(formatarData(text));

  async function handleRegister() {
    if (!nome || !email || !senha || !senhanovamente || !dataNascimento || !telefone || !cpf) {
      Alert.alert('Erro', 'Por favor, preencha todos os campos');
      return;
    }
    if (dataNascimento.length < 10) {
      Alert.alert('Erro', 'Data de nascimento inválida');
      return;
    }

    try {
      const response = await perfilDatabase.create({
        name: nome,
        email,
        senha,
        senhanovamente,
        datanascimento: dataNascimento,
        telefone,
        cpf,
      });
      console.log('Criado:', response);
      Alert.alert('Sucesso', 'Cadastro realizado com sucesso!');
      router.push('./login');
    } catch (error: any) {
      console.log('Erro ao criar:', error);
      Alert.alert('Erro', error?.message ?? 'Erro ao cadastrar usuario');
    }
  }
  return (
        <View style={styles.caixa}>
            <Text style={styles.letra}>Nome completo</Text>
<TextInput
    ref={nomeRef}
    style={styles.input}
    placeholder="Digite seu nome"
    placeholderTextColor="#999"
    onChangeText={setNome}
    value={nome}
    returnKeyType="next"
    onSubmitEditing={() => cpfRef.current?.focus()}
/>

<View style={styles.containerCpfData}>
    <View style={styles.containerCpf}>
        <Text style={styles.letra}>CPF</Text>
        <TextInput
            ref={cpfRef}
            style={styles.inputCpf}
            placeholder="Digite seu CPF"
            keyboardType="numeric"
            placeholderTextColor="#999"
            onChangeText={setCpf}
            value={cpf}
            returnKeyType="next"
            onSubmitEditing={() => dataRef.current?.focus()}
        />
    </View>

    <View style={styles.containerData}>
        <Text style={styles.letra}>Data de Nascimento</Text>
        <TextInput
            ref={dataRef}
            style={styles.inputData}
            placeholder="DD/MM/AAAA"
            placeholderTextColor="#999"
            keyboardType="numeric"
            maxLength={10}
            onChangeText={handleDataChange}
            value={dataNascimento}
            returnKeyType="next"
            onSubmitEditing={() => telefoneRef.current?.focus()}
/>
    </View>
        </View>

        <Text style={styles.letra}>Telefone</Text>
        <TextInput
            ref={telefoneRef}
            style={styles.inputTelefone}
            placeholder="Digite seu telefone"
            placeholderTextColor="#999"
            keyboardType="numeric"
            onChangeText={setTelefone}
            value={telefone}
            returnKeyType="next"
            onSubmitEditing={() => emailRef.current?.focus()}
        />

        <Text style={styles.letra}>Email</Text>
        <TextInput
            ref={emailRef}
            style={styles.input}
            placeholder="seuemail@email.com"
            placeholderTextColor="#999"
            keyboardType="email-address"
            autoCapitalize="none"
            onChangeText={setEmail}
            value={email}
            returnKeyType="next"
            onSubmitEditing={() => senhaRef.current?.focus()}
        />

        <Text style={styles.letra}>Senha</Text>
        <TextInput
            ref={senhaRef}
            style={styles.input}
            placeholder="Digite sua senha"
            placeholderTextColor="#999"
            secureTextEntry={true}
            onChangeText={setSenha}
            value={senha}
            returnKeyType="next"
            onSubmitEditing={() => senhaNovamenteRef.current?.focus()}
        />

        <Text style={styles.letra}>Confirmar senha</Text>
        <TextInput
            ref={senhaNovamenteRef}
            style={styles.input}
            placeholder="Digite sua senha novamente"
            placeholderTextColor="#999"
            secureTextEntry={true}
            onChangeText={setSenhaNovamente}
            value={senhanovamente}
            returnKeyType="done"
            onSubmitEditing={handleRegister}
        />
            
            <View style={styles.containerRegistro}>
                <Button title='Cadastrar' onPress={handleRegister}/>
            </View>
        </View>
    );
};



const styles = StyleSheet.create({
    titleContainer:{
        color:'rgba(243, 243, 245, 0.87)',
       alignItems: 'center',
       fontSize: 40,
    },
    container: {
        padding: 20,
        marginTop: 10,
        width: 400,
        height: 0,
        backgroundColor: '#ffffffff',
    },
    containerRegistro: {
        paddingTop: 15,
        alignItems: 'center',
    },
    containerCpfData: {
        justifyContent: 'flex-start',
        flexDirection: "row",
        gap: 0,
        
    },
    containerCpf: {
         flex: 1,                      
    marginRight: -55,
    },
    containerData: {
        flex: 1,                      
    marginLeft: 0,
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 12,
        minHeight: 50,
        textAlignVertical: 'top',
        color: '#000000ff',
        borderRadius:8,
        fontSize: 16,
        backgroundColor: '#ffff',
        marginLeft: 5,
        marginRight: 5,
    },
    inputData: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 12,
        width: 160,
        minHeight: 50,
        textAlignVertical: 'top',
        color: '#000000ff',
        borderRadius:8,
        fontSize: 16,
        backgroundColor: '#ffff',
        marginLeft: 5,
        marginRight: 280,
    },
    inputCpf: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 12,
        width: 150,
        minHeight: 50,
        textAlignVertical: 'top',
        color: '#000000ff',
        borderRadius:8,
        fontSize: 16,
        backgroundColor: '#ffff',
        marginLeft: 5,
        marginRight: 30,
    },
    inputTelefone: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 12,
        minHeight: 50,
        textAlignVertical: 'top',
        color: '#000000ff',
        borderRadius:8,
        fontSize: 16,
        backgroundColor: '#ffff',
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
    botaoRegistro: {
        backgroundColor: '#005e86ff',
        paddingVertical: 15,
        paddingHorizontal: 30,
        borderRadius: 8,
        alignItems: 'center',
        marginTop: 25,
        width: 150,
        shadowColor: '#005e86ff',
        shadowOffset: {
            width: 0,
            height: 3,
        },
        shadowOpacity: 0.4,
        shadowRadius: 4,
        elevation: 5,
    },
    textoBotao: {
        color: '#fff',
        fontSize: 16,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
});

export default MyMultilineInput;
