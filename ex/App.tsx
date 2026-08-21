import React from 'react';
import {StyleSheet, View} from 'react-native';
import EscolherFoto from './components/EscolherFoto';
import CampoNome from './components/CampoNome';


export default function App() {
  return (
      <View style={styles.container}>
        <CampoNome/>
        <EscolherFoto/>
      </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
