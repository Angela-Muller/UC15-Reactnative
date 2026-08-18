import {Image, StyleSheet, View } from 'react-native'
import React from 'react'

const Profile = () => {
  return (
    <View>
      <Image
      source={{ uri: 'https://i.redd.it/w0fu52c6a8t61.jpg' }}
      style={styles.foto}
      resizeMode="cover"
    />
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
  }
})