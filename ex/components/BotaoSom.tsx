import { StyleSheet, Text, Touchable, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { useAudioPlayer } from 'expo-audio'

const BotaoSom = () => {

    const player = useAudioPlayer(require('../assets/sata-andagi.mp3'))

    const tocar = () => {
        player.seekTo(0) // volta o som pro início (quando mandarmos tocar de novoc)
        player.play() // toca o som
    }

  return (
    <View>
        <TouchableOpacity onPress={tocar} style={styles.botao}>
            <Text style={styles.botaoTexto}>Play</Text>
        </TouchableOpacity>
        
    </View>
  )
}

export default BotaoSom

const styles = StyleSheet.create({
  botao: { 
    backgroundColor: '#e53935',
    width: 180, 
    padding: 12, 
    borderRadius: 8, 
    alignItems: 'center', 
    marginBottom: 20 },

  botaoTexto: { 
    color: '#fff', 
    fontWeight: 'bold' },
})