import { Image, StyleSheet, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import Img from '../components/img'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

const Home = ({ navigation }: any) => {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Img> 
          <Image
            source={{ uri: 'https://i.ebayimg.com/images/g/7GoAAOSwuWpdmJCJ/s-l400.png' }}
            style={styles.foto}
            resizeMode="cover"
          />
          <TouchableOpacity onPress={() => navigation.navigate('Pokedex')} style={styles.botao}>
            <Text style={styles.text}>Ir para pokedex</Text>
          </TouchableOpacity>
        </Img>
      </SafeAreaView>
    </SafeAreaProvider>
  )
}

export default Home

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  
  foto: {
    width: 300,
    height: 200,
    margin: 20,
    marginLeft: 40,
  },
  botao:{
    backgroundColor: 'yellow',
    padding: 15,
    width: 120,
    borderRadius: 10,
    marginLeft: 130,
  },
  text:{
    fontWeight: 'bold',
  }
})