import {Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const Profile = () => {
  return (
    <View>
      <Image
      source={{ uri: 'https://i.redd.it/w0fu52c6a8t61.jpg' }}
      style={styles.foto}
      resizeMode="cover"
    />
    <Text style={styles.text}>Macaco dedo do meio</Text>
    <Text style={styles.text2}> Amo mostrar o dedo do meio e assistir filmes</Text>
    </View>
  )
}

export default Profile

const styles = StyleSheet.create({
  foto: {
    width: 200,
    height: 200,
    borderRadius: 40,
    margin: 20,
    marginLeft: 80
  },
  text:{
    fontSize: 40,
    textAlign: 'center'
  },
  text2:{
    fontSize:20,
    textAlign:`center`
  }
})