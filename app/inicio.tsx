import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { Button } from '../components/botao/button';

export default function Index() {
  return (
    <View style={styles.containerLocal}> 
      <View style={styles.header}>
        <View style={styles.containertitle}>
          <Text style={styles.title}>BUSCAQUI</Text>
          <Text style={styles.subtitle}>Seu app de transporte</Text>
        </View>

        <TouchableOpacity 
          style={styles.profileButton}
          onPress={() => router.push('./perfil')}
        >
          <Text style={styles.profileButtonText}>Perfil</Text>
        </TouchableOpacity>

      </View>
      <Image
        source={require('../assets/images/fruit.png')}
        style={styles.fruitLogo}
      />

      <View style={styles.containerbutton}>
        <Button 
            title="Solicitar Serviço" 
            style={{ backgroundColor: "#fff", width: 150, borderRadius: 10 }}
            textStyle={{ color: "#156874", fontSize: 18 }}
            onPress={() => router.navigate('./map')}
        />
        <Button 
            title="Motoristas" 
            style={{ backgroundColor: "#fff", width: 150, borderRadius: 10 }}
            textStyle={{ color: "#156874", fontSize: 18 }}
            onPress={() => router.push('./motoristas')}
        />
      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  fruitLogo: {
    height: '150%',
    width: '150%',
    marginBottom: 20,
    marginRight: -40,
    resizeMode: 'contain',
    padding: 0,
    marginLeft: -40,
    top: -40,
    opacity: 0.21,
  },

  containerLocal: {
    backgroundColor: "#156874",
    flex: 1,
    alignItems: 'flex-start',
    justifyContent: 'flex-start',
  },

  subtitle: {
    fontSize: 15,
    color: 'rgba(243, 243, 245, 0.87)',
  },

  containertitle: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 25,
  },

  containerbutton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'absolute',
    top: '20%',
    left: 0,
    right: 0,
    gap: 15,
  },

  header: {
    backgroundColor: "#115b66ff",
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    paddingHorizontal: 10,
    paddingTop: 20,
    paddingBottom: 20,
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginLeft: 0,
    lineHeight: 32,
    color: 'rgba(243, 243, 245, 0.87)',
  },

  /* 🔵 Botão PERFIL ao lado direito */
  profileButton: {
    position: 'absolute',
    right: 20,
    top: 45,
    backgroundColor: '#fff',
    paddingVertical: 6,
    paddingHorizontal: 15,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#156874'
  },

  profileButtonText: {
    color: '#156874',
    fontWeight: 'bold',
    fontSize: 14,
  }

});
