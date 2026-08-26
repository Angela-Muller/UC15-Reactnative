/* import { StyleSheet, Switch, Text, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'

const Tema = () => {
    const [tema, setTema] = useState<string>('Claro')
     useEffect(() => {
        // carrega dados salvos no armazenamento interno 
        const trocarTema = async() => {
            //getItem procura um itemsalvo na memória que tenha o nome indicado
            const salvo = await AsyncStorage.getItem('tema')
            // se existir 
            if(salvo){
                setTema(salvo === 'Claro')
            }
        }
        trocarTema()
     }, [])

     // salva um dado na memória interna do dispositivo
     const salvar = async (valor: boolean) => {
        setTema(valor)
         await AsyncStorage.setItem(Tema, valor ? "Escuro" : "Claro")
     }

  return (
    <View>
        <Text style={{fontSize: 18, color: tema ? "#fff" : "#000", marginBottom: 10}}>
            {tema ? "Modo escuro" : "Modo Claro"}
        </Text>
        <Switch style={{alignSelf: 'center'}} value={tema} onValueChange={trocarTema}/>
    </View>
  )
}

export default Tema

const styles = StyleSheet.create({
    botao:{ backgroundColor: '#4ade9e', padding: 12, borderRadius: 10, alignItems: 'center' },
    botaoTexto:{ fontWeight: 'bold'},
}) */