import {StyleSheet} from 'react-native';
import Img from './components/img';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Perfil from './components/Perfil';

export default function App() {
  return (
    <SafeAreaProvider>
    
    <SafeAreaView style={styles.container}>
      <Img>
        <Perfil imagem='https://static.wikia.nocookie.net/muc/images/0/0c/Jimmy_Hopkins.jpg/revision/latest/scale-to-width-down/255?cb=20170728184857' nome='James Hopkins' bio='Estudante da Bullworth Academy'/>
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
