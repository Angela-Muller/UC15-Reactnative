import React from 'react';
import {StyleSheet, View} from 'react-native';
import EscolherFoto from './components/EscolherFoto';


export default function App() {
  return (
      <View>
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
