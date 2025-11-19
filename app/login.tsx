import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { Alert, StyleSheet, Text, TextInput, View } from 'react-native';
import { Button } from '../components/botao/button';
import { usePerfilDatabase } from '../database/usePerfilDatabase';
import style from "./../components/style";

const Login = () => {
    const { login } = usePerfilDatabase();
    const [email, setEmail] = useState('');
    const [senha, setSenha] = useState('');
    const [erro, setErro] = useState("");
    const [carregando, setCarregando] = useState(false);
    const emailRef = useRef<TextInput>(null);
    const senhaRef = useRef<TextInput>(null);
    const handleLogin = async () => {
        console.log('Login clicado!');

        if (!email || !senha) {
            setErro("Por favor, preencha email e senha");
            Alert.alert('Erro', 'Por favor, preencha todos os campos');
            return;
        }

        try {
            setCarregando(true);
            setErro("");
            console.log('Tentando fazer login...');

            let user = null;
            let tipo = null;
            try {
                user = await login(email, senha);
                tipo = "usuario";
            } catch {}

            /*
            if (!user) {
                try {
                    user = await loginMotorista(email, senha);
                    tipo = "motorista";
                } catch {}
            }*/

            if (!user) {
                throw new Error("Email ou senha incorretos.");
            }

            console.log('Login feito como:', tipo);

            Alert.alert('Sucesso', `Bem-vindo, ${user.name}!`, [{
                text: 'OK',
                onPress: () => {
                    router.replace('/inicio');
                }
            }]);


        } catch (e: any) {
            console.log('Erro ao fazer login:', e);
            setErro(e.message);
            Alert.alert('Erro', e.message || 'Erro ao fazer login');
        } finally {
            setCarregando(false);
        }
    };

    return (
        <View style={style.container}>
            <View style={styles.logincontainer}>
                <Image
                    source={require('../assets/images/buscaq2.png')}
                    style={styles.reactLogo}
                />
                
                <View style={styles.caixatexto}>
                    <Text style={style.texto}>Email:</Text>
                </View>
                
                <TextInput
                    style={styles.input}
                    placeholder="seuemail@email.com"
                    placeholderTextColor="#999"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    multiline={false}
                    onChangeText={setEmail}
                    value={email}
                    editable={!carregando}
                    returnKeyType="next"
                    onSubmitEditing={() => senhaRef.current?.focus()}
                />
                
                <View style={styles.caixatexto}>
                    <Text style={style.texto}>Senha:</Text>
                </View>
                
                <TextInput
                    style={styles.input}
                    placeholder="Digite sua senha"
                    placeholderTextColor="#999"
                    secureTextEntry={true}
                    multiline={false}
                    onChangeText={setSenha}
                    value={senha}
                    editable={!carregando}
                    returnKeyType="done"
                    onSubmitEditing={handleLogin}
                />
                
                <Text style={styles.textoEsqueci}>Esqueci a senha</Text>
                
                <View style={styles.buttoncontainer}>
                    <Button 
                        title={carregando ? 'Entrando...' : 'Entrar'} 
                        onPress={handleLogin}
                    />
                    
                    {erro && (
                        <Text style={styles.textoErro}>
                            {erro}
                        </Text>
                    )}
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    reactLogo: {
        height: 110,
        width: 290,
        marginBottom: 20,
        marginRight: -40,
        resizeMode: 'contain',
        padding: 0,
        marginLeft: -60,
    },
    textoEsqueci: {
        fontSize: 14,
        color: '#156874',
        fontWeight: '600',
        marginTop: 10,
    },
    textoErro: {
        fontSize: 14,
        color: '#d9534f',
        fontWeight: '600',
        marginTop: 10,
        textAlign: 'center',
    },
    buttoncontainer: {
        top: '20%',
        alignItems: 'center',
        width: '100%',
    },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 12,
        minHeight: 50,
        color: '#000000',
        borderRadius: 8,
        fontSize: 16,
        backgroundColor: '#fff',
        marginLeft: 5,
        marginRight: 5,
        width: 280,
    },
    logincontainer: {
        position: 'absolute',
        top: '10%',
        gap: 10,
        alignItems: 'center',
        width: '100%',
    },
    caixatexto: {
        alignItems: 'center',
    }
});

export default Login;