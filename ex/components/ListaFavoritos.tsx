import { useState, useEffect } from 'react'
import { View, Text, FlatList, TouchableOpacity, TextInput, StyleSheet } from 'react-native'
import AsyncStorage from '@react-native-async-storage/async-storage'

const ListaFavoritos = () => {
  const [favoritos, setFavoritos] = useState<string[]>([])
  const [texto, setTexto] = useState('')

  useEffect(() => {
    const carregar = async () => {
      const salvos = await AsyncStorage.getItem('@app:favoritos')
      if (salvos) setFavoritos(JSON.parse(salvos))
    }
    carregar()
  }, [])

  const adicionar = async () => {
    if (!texto.trim()) return
    const atualizados = [...favoritos, texto.trim()]
    setFavoritos(atualizados)
    await AsyncStorage.setItem('@app:favoritos', JSON.stringify(atualizados))
    
  }

  const removerUm = async (index: number) => {
    const atualizados = favoritos.filter((_, i) => i !== index)
    setFavoritos(atualizados)
    await AsyncStorage.setItem('@app:favoritos', JSON.stringify(atualizados))
  }

  const removerTudo = async () => {
    setFavoritos([])
    await AsyncStorage.removeItem('@app:favoritos')
  }

 return (
    <View style={styles.container}>
      <FlatList
        data={favoritos}
        keyExtractor={(_, index) => String(index)}
        renderItem={({ item, index }) => (
          <View style={styles.item}>
            <Text style={styles.itemTexto}>{item}</Text>
            <TouchableOpacity onPress={() => removerUm(index)}>
              <Text style={styles.botaoRemover}>Remover</Text>
            </TouchableOpacity>
          </View>
        )}
      />

      <TextInput
        style={styles.input}
        value={texto}
        onChangeText={setTexto}
        placeholder="Digite um favorito..."
      />
      <TouchableOpacity style={styles.botaoAdicionar} onPress={adicionar}>
        <Text style={styles.botaoTexto}>Adicionar</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.botaoLimpar} onPress={removerTudo}>
        <Text style={styles.botaoTexto}>Remover Tudo</Text>
      </TouchableOpacity>
    </View>
  )
}

export default ListaFavoritos

const styles = StyleSheet.create({

  container: { 
    width: 450,
    flex: 1, 
    padding: 20, 
    marginTop: 50,
    backgroundColor: '#fff',
    borderRadius: 20,
    alignItems: 'center',
    gap: 15
},

  input: { 
    borderWidth: 1, 
    borderColor: '#ccc', 
    borderRadius: 8, 
    padding: 10, 
    marginBottom: 10,
    textAlign: 'center'
},

  botaoAdicionar: { 
    backgroundColor: '#4CAF50', 
    width: 180,
    padding: 12, 
    borderRadius: 8, 
    alignItems: 'center', 
    marginBottom: 10
},

  botaoLimpar: { 
    backgroundColor: '#e53935',
    width: 180, 
    padding: 12, 
    borderRadius: 8, 
    alignItems: 'center', 
    marginBottom: 20 },

  botaoTexto: { 
    color: '#fff', 
    fontWeight: 'bold' },

  item: { flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingVertical: 10, 
    borderBottomWidth: 1, 
    borderBottomColor: '#eee' },

  itemTexto: { fontSize: 16 },
  
  botaoRemover: { 
    color: 'red',
    marginLeft: 20
  },
})