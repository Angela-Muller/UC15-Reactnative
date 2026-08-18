import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Favorito = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Nenhum filme favorito</Text>
    </View>
  )
}

export default Favorito

const styles = StyleSheet.create({
    container:{
        flex: 1,
        alignContent: 'center',
        justifyContent: 'center'
    },
    text:{
    fontSize: 80,
    textAlign: 'center'
  },
})