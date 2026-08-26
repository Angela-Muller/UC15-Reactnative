import { Image, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import { useAudioPlayer } from 'expo-audio'

const MeuModal = () => {

  const [visivel, setVisivel] = useState<boolean>(false)

  const player = useAudioPlayer(require('../assets/kasinao.mp3'))
  
      const tocar = () => {
          player.seekTo(0) // volta o som pro início (quando mandarmos tocar de novoc)
          player.play() // toca o som
      }

  return (
    <View>
      <TouchableOpacity style={styles.botao} onPress={() => setVisivel(true)}>
        <Text style={styles.botaoTexto}>Abrir Modal</Text>
      </TouchableOpacity>


      <Modal
        visible={visivel}
        animationType='slide'
        transparent={true}
        onRequestClose={() => setVisivel(false)}
      >
        <View style={styles.fundo}>
          <View style={styles.caixa}>
            <Text style={styles.titulo}>Meu modal</Text>

            <Image
              source={ require('../assets/gilberto')}
            />
            <TouchableOpacity onPress={() => setVisivel(false)} style={styles.botao}>
              <Text style={styles.botaoTexto}>Fechar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  )
}

export default MeuModal

const styles = StyleSheet.create({
  fundo:{
    flex:1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center'
  }, 
  caixa:{
    backgroundColor: '#fff',
    borderRadius: 24,

    padding: 30,
    alignItems: 'center',
    gap: 20
  },
  titulo:{
    fontSize: 22,
    fontWeight: 'bold'
  },
  botao: {
    backgroundColor: '#e53935',
    width: 180,
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20
  },

  botaoTexto: {
    color: '#fff',
    fontWeight: 'bold'
  },
})