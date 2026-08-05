import { Image, StyleSheet, Text, View } from 'react-native'
import React from 'react'

// 1 - Criar uma interface com as propriedades e tipos delas
interface PerfilCardProps {
    imagem: string,
    nome:string,
    preco: number,
    quantidade: number
}


// 2 - Dentro dos parênteses, usando desestruturação de objetos, colocamos todos os props que queremos e tipamos como a inteface que criamos
const Mercado = ({imagem, nome, preco, quantidade}: PerfilCardProps) => {
  return (
    <View style={styles.container}>
        {/*3 - Chamamos os props pelo nome sempre que precisarmos */}
      <Image style={styles.imagens}  source={{ uri: imagem }}/>
      <Text style={styles.text}>{nome}</Text>
      <Text>Preço: {preco}</Text>
      <Text>Quantidade: {quantidade}</Text>
    </View>
  )
}

export default Mercado

const styles = StyleSheet.create({
    text:{
        fontSize: 50
    },
    container:{
        backgroundColor: '#ffffffbd',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 25,
        margin: 25,
        borderRadius: 25
    },
    imagens:{
        width: 50,
        height: 50
    }

})