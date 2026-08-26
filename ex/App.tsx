import React from 'react';
import {ImageBackground, StyleSheet, View} from 'react-native';
import MeuModal from './components/MeuModal';


export default function App() {
  return (
      <View style={styles.container}>
        <ImageBackground  source={{uri: 'https://i.ytimg.com/vi/XOMhRE5JDtY/maxresdefault.jpg'}} style={styles.container}>
          <MeuModal/>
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
