import { useState } from 'react'
import {StyleSheet} from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Calculadora from './components/Calculadora'

export default function App() {
  const [num1, setNum1] = useState<string>('')

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
          <Calculadora/>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles   = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
