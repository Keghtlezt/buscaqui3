import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StyleSheet, Text, View } from "react-native";
import { Button } from '../components/botao/button';
import style from "../components/style";

export default function Index(){
  return(
    <View style={style.container}> 
    <View style={styles.header}>
        <Image
          source={require('../assets/images/buscaq2.png')}
          style={styles.reactLogo}
        />
        <View style={styles.containertitle}>
        <Text style={styles.title}>BUSCAQUI</Text>
        <View style={styles.containersubtitle}>
        <Text style={styles.subtitle}>Seu app de transporte</Text>
        </View>
        </View>

      </View>
      
      <View style={styles.containerbutton}>
        <Button title='Cadastro' onPress={() => router.navigate('./register')}/>
        <Button title='Entrar' onPress={() => router.navigate('./login')}/>
      </View>
    </View>
  )
}
const styles= StyleSheet.create({
  reactLogo: {
    height: 110,
    width: 290,
    marginBottom: 20,
    marginRight: -40,
    resizeMode: 'contain',
    padding: 0,
    marginLeft: -60,

  },
  containersubtitle: {
    
  },
  subtitle: {
    fontSize: 15,
    color: 'rgba(243, 243, 245, 0.87)',
  },
  containertitle: {
    width:200,
    height: 100,

  },
  containerbutton:{
    paddingTop: 100,
    alignItems: 'center',
    position: 'absolute',
    top: '50%',
    left: 0,
    right: 0,
    gap: 10,
    
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',

  },
  header: {
         flexDirection: 'row',      
         alignItems: 'center',       
         marginTop: 50,            
         gap: 0,
         marginRight: 100,      
         paddingHorizontal: 0,          
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    marginLeft: 0,
    lineHeight: 32,
    color: 'rgba(243, 243, 245, 0.87)',
  }
})