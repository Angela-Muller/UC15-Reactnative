import { Image, StyleSheet, Text, View } from 'react-native';
import Mercado from './components/Mercado';
import Img from './components/img';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  return (
    <SafeAreaProvider>
    
    <SafeAreaView style={styles.container}>
      <Image  source={{ uri: 'https://exemplo.com/foto.png' }}/>
      <Img>
       <Mercado imagem='https://static.vecteezy.com/system/resources/previews/012/909/727/non_2x/single-of-banana-png.png' nome='Banana' preco={19.9} quantidade={25}/>
       <Mercado imagem='https://www.pngarts.com/files/3/Meat-PNG-Transparent-Image.png' nome='Carne' preco={50} quantidade={50}/>
       <Mercado imagem='https://lirp.cdn-website.com/b7ef8ca5/dms3rep/multi/opt/capsula_esp_cesio137-06-e5954fbd-640w.png' nome='Césio 137' preco={999.9} quantidade={15}/>
      </Img>
    </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
