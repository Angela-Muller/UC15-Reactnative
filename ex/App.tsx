import React from 'react';
import {ImageBackground, StyleSheet, View} from 'react-native';
import CampoNome from './components/CampoNome';
import FotoPerfil from './components/FotoPerfil';


export default function App() {
  return (
      <View style={styles.container}>
        <ImageBackground  source={{uri: 'https://pbs.twimg.com/media/HA2cPt5aAAUReXI.jpg'}} style={styles.container}>
        <CampoNome/>
        <FotoPerfil/>
        </ImageBackground>
        
      </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    backgroundColor: '#5e2828ff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
