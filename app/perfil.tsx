import { router } from 'expo-router';
import { LogOut, User } from 'lucide-react-native';
import { useEffect, useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { usePerfilDatabase } from '../database/usePerfilDatabase';

import defaultAvatar from "../assets/images/userdefault.png";

const PerfilScreen = () => {
    const perfilDatabase = usePerfilDatabase();
    const [perfil, setPerfil] = useState<any>(null);
    const [carregando, setCarregando] = useState(true);

    useEffect(() => {
        carregarPerfil();
    }, []);

    const carregarPerfil = async () => {
        try {
            setCarregando(true);
            const perfilLogado = await perfilDatabase.getPerfilLogado();
            
            if (!perfilLogado) {
                Alert.alert('Erro', 'Nenhum usuário logado');
                router.push('./login');
                return;
            }

            setPerfil(perfilLogado);
        } catch (error) {
            console.error('Erro ao carregar perfil:', error);
            Alert.alert('Erro', 'Erro ao carregar dados do perfil');
        } finally {
            setCarregando(false);
        }
    };

    const handleLogout = async () => {
        Alert.alert(
            'Logout',
            'Você tem certeza que deseja fazer logout?',
            [
                { text: 'Cancelar' },
                { 
                    text: 'Logout',
                    onPress: async () => {
                        await perfilDatabase.logout();
                        router.push('./login');
                    },
                    style: 'destructive'
                },
            ]
        );
    };

    if (carregando) {
        return (
            <View style={styles.container}>
                <Text style={styles.titulo}>Carregando...</Text>
            </View>
        );
    }

    if (!perfil) {
        return (
            <View style={styles.container}>
                <Text style={styles.titulo}>Nenhum usuário logado</Text>
            </View>
        );
    }

    return (
        <ScrollView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.titulo}>Meu Perfil</Text>
            </View>

            <View style={styles.avatarSection}>
                <View style={styles.avatarContainer}>
                    <Image
                        source={defaultAvatar}
                        style={styles.avatar}
                    />
                    <TouchableOpacity style={styles.avatarBadge}>
                        <Text style={styles.avatarBadgeText}>✏️</Text>
                    </TouchableOpacity>
                </View>

                <Text style={styles.nomeAvatar}>{perfil.name}</Text>
                <Text style={styles.emailAvatar}>{perfil.email}</Text>
            </View>


            {/* Card com informações */}
            <View style={styles.card}>
                <View style={styles.secaoTitulo}>
                    <User width={24} height={24} color="#156874" />
                    <Text style={styles.secaoTituloTexto}>Informações Pessoais</Text>
                </View>

                <View style={styles.campo}>
                    <Text style={styles.label}>Nome Completo</Text>
                    <Text style={styles.valor}>{perfil.name}</Text>
                </View>

                <View style={styles.campo}>
                    <Text style={styles.label}>Email</Text>
                    <Text style={styles.valor}>{perfil.email}</Text>
                </View>

                <View style={styles.campo}>
                    <Text style={styles.label}>CPF</Text>
                    <Text style={styles.valor}>{perfil.cpf}</Text>
                </View>

                <View style={styles.campo}>
                    <Text style={styles.label}>Data de Nascimento</Text>
                    <Text style={styles.valor}>{perfil.datanascimento}</Text>
                </View>

                <View style={[styles.campo, { borderBottomWidth: 0 }]}>
                    <Text style={styles.label}>Telefone</Text>
                    <Text style={styles.valor}>{perfil.telefone}</Text>
                </View>
            </View>

            <View style={styles.botoes}>
                <TouchableOpacity 
                    style={styles.btnLogout}
                    onPress={handleLogout}
                >
                    <LogOut width={20} height={20} color="#fff" />
                    <Text style={styles.btnTexto}>Logout</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#156874',
    },
    header: {
        backgroundColor: '#156874',
        padding: 20,
        paddingTop: 40,
        alignItems: 'center',
    },
    titulo: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#fff',
    },
    avatarSection: {
        alignItems: 'center',
        paddingVertical: 30,
        backgroundColor: '#156874',
        marginBottom: 20,
    },
    avatarContainer: {
        position: 'relative',
        marginBottom: 15,
    },
    avatar: {
        width: 120,
        height: 120,
        borderRadius: 60,
        borderWidth: 4,
        borderColor: '#fff',
        backgroundColor: "#ddd"
    },
    avatarBadge: {
        position: 'absolute',
        bottom: 0,
        right: 0,
        width: 30,
        height: 30,
        borderRadius: 20,
        backgroundColor: '#fff',
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 3,
        borderColor: '#156874',
    },
    avatarBadgeText: {
        fontSize: 20,
    },
    nomeAvatar: {
        fontSize: 22,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 5,
    },
    emailAvatar: {
        fontSize: 14,
        color: '#fff',
    },
    card: {
        backgroundColor: '#fff',
        marginHorizontal: 20,
        borderRadius: 10,
        padding: 20,
        marginBottom: 15,
        elevation: 3,
    },
    secaoTitulo: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
        paddingBottom: 15,
        borderBottomWidth: 2,
        borderBottomColor: '#156874',
    },
    secaoTituloTexto: {
        fontSize: 18,
        fontWeight: '600',
        color: '#156874',
        marginLeft: 10,
    },
    campo: {
        marginBottom: 20,
        paddingBottom: 20,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    label: {
        fontSize: 12,
        fontWeight: '600',
        color: '#999',
    },
    valor: {
        fontSize: 18,
        fontWeight: '500',
        color: '#333',
    },
    botoes: {
        flexDirection: 'column',
        paddingHorizontal: 20,
        paddingBottom: 40,
        gap: 12,
    },
    btnEditar: {
        flexDirection: 'row',
        backgroundColor: '#fff',
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
    },
    btnLogout: {
        flexDirection: 'row',
        backgroundColor: '#d9534f',
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center',
        gap: 10,
    },
    btnTexto: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
});
export default PerfilScreen;