import { Button, StyleSheet, Text, View } from 'react-native'
import React from 'react'

const home = () => {
  return (
    <View>
      <Text style={styles.text}>home</Text>
    </View>
  )
}

export default home

const styles = StyleSheet.create({
  text:{
    fontSize: 80,
    textAlign: 'center'
  }
})