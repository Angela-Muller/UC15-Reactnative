import { StyleSheet, Text, View, TextInput, ScrollView } from 'react-native'
import React, { useEffect, useState } from 'react'
import Botao from './Botao'
import ListaPokemon from './ListadePokemon'

interface Pokemon {
  name: string,
  url: string
}

const Buscar = () => {

  const [procurar, setProcurar] = useState<Pokemon[]>([])
  const [nome, setNome] = useState("")
  const [encontrados, setEncontrados] = useState<{ id: number, titulo: string, gif: string }[]>([])

  useEffect(() => {
    async function buscarPokemons() {
      try {
        const resposta = await fetch(
          "https://pokeapi.co/api/v2/pokemon?limit=151"
        )
        const dados = await resposta.json()
        setProcurar(dados.results)
      } catch (erro) {
        console.error('Erro ao buscar lista de pokémons:', erro)
      }
    }

    buscarPokemons()
  }, [])

  const handleBuscar = async () => {
    const filtrados = procurar.filter((item) =>
      item.name.toLowerCase().includes(nome.toLowerCase())
    )

    const resultado: { id: number, titulo: string,gif: string }[] = []

    for (const item of filtrados) {
      const resposta = await fetch(item.url)
      const dados = await resposta.json()

      resultado.push({
        id: dados.id,
        titulo: dados.name,
        gif: dados.sprites.versions['generation-v']['black-white'].animated.front_default
          ?? dados.sprites.front_default,
      })
    }

    setEncontrados(resultado)
  }

  return (
    <ScrollView>
    <View style={{ flex: 1, alignItems: 'center' }}>
      <View style={styles.container}>
        <Text style={styles.text}>Buscar Pokemon :</Text>
        <TextInput
          style={styles.input}
          value={nome}
          onChangeText={setNome}
          placeholder="Digite o nome do pokemon"
          placeholderTextColor="#ccc"
        />
        <Botao texto="Procurar" onPress={handleBuscar} />
      </View>
        <ListaPokemon pokemons={encontrados}/>
    </View>
    </ScrollView>
  )
}

export default Buscar

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'darkblue',
    width: 300,
    height: 150,
    marginTop: 10,
    marginBottom: 30,
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 10,
    elevation: 6,
    shadowColor: 'orange',
    shadowOffset: { width: 8, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },
  input: {
    textAlign: 'center',
    width: '90%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    color: 'white'
  },
  text: {
    fontSize: 20,
    color: 'white',
    padding: 10
  },
  cont:{
    margin: 20,
    alignContent: "center"
  }
})