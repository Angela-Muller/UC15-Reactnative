import { useState } from 'react'
import {TouchableOpacity ,StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'

const Calculadora = () => {
    const [num1, setNum1] = useState()
    const [num2, setNum2] = useState()
  return (
    <View style={styles.container}>
      <TextInput style={styles.input} placeholder="Digite o primeiro número" onChangeText={num1}></TextInput>
      <TextInput style={styles.input} placeholder="Digite o segundo número" onChangeText={num2}></TextInput>
      <TouchableOpacity style={styles.btn} onPress={() => {num1 + num2}}>
              <Text style={styles.btnText}>Calcular</Text>
        </TouchableOpacity>
      <Text style={styles.input}>{}</Text>
    </View>
  )
}

export default Calculadora

const styles = StyleSheet.create({
    container: { gap: 10 },
    input: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 8,
        padding: 10,
    },
    btn: {
        backgroundColor: "#03044dff",
        width: "100%",
        borderRadius: 8,
        marginTop: 5,
        borderWidth: 1,
        textAlign: 'center',
        justifyContent: 'center',
        alignItems: 'center'
    },
    btnText: {
        color: "#fff",
        fontSize: 15,
        fontWeight: 'bold',
        padding: 10
    }
})