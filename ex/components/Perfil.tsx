import {TouchableOpacity, Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'

interface PerfilCardProps {
    imagem: string,
    nome:string,
    bio: string
}

const Perfil = ({imagem, nome, bio}: PerfilCardProps) => {
  return (
    <View style={styles.container}>
      <Image style={styles.imagens}  source={{ uri: imagem }}/>
      <Text style={styles.text}>{nome}</Text>
      <Text style={styles.bio}>{bio}</Text>

      <TouchableOpacity style={styles.btn}>
        <Text style={styles.btnText}>Seguir</Text>
      </TouchableOpacity>
    </View>
  )
}

export default Perfil

const styles = StyleSheet.create({
  container:{
    backgroundColor: '#ffffffbd',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
    margin: 25,
    borderRadius: 25
  },
  imagens:{
    width: 150,
    height: 150,
    borderRadius: 100
  },
  text:{
    fontSize: 50,
    fontWeight: 'bold',
  },
  bio:{
    fontSize: 20
  },
  btn:{
    backgroundColor: "#03044dff",
    width: "75%",
    borderRadius: 50,
    margin: 25,
    textAlign: 'center',
    justifyContent: 'center',
    alignItems: 'center'
  },
  btnText:{
    color: "#fff",
    fontSize: 20,
    fontWeight: 'bold',
    padding: 20
  }
})