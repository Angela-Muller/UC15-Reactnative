import { Button, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Buscar from '../components/Buscar';
import Img from '../components/img';

const pokedex = ({ navigation }: any) => {
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Img>
          <Buscar/>
          <TouchableOpacity onPress={() => navigation.navigate('Pokedex')} style={styles.botao}>
                      <Text style={styles.text}>Ir para pokedex</Text>
          </TouchableOpacity>
        </Img>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

export default pokedex

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  botao:{
    backgroundColor: 'yellow',
    padding: 15,
    width: 120,
    borderRadius: 10,
    marginLeft: 130,
    marginBottom: 20
  },
  text:{
    fontWeight: 'bold',
  }
})