import { StyleSheet, ImageBackground } from 'react-native';
import React from 'react';

const Img = ({ children }) => {
  return (
    <ImageBackground
      source={{
        uri: 'https://preview.redd.it/drew-some-grass-v0-2e5rtu0ss39c1.png?width=640&crop=smart&auto=webp&s=3e75bbf9e38b86fcb4821f7a5ff9733fc9b5a5b4',
      }}
      style={styles.foto}
      resizeMode="cover"
    >
      {children}
    </ImageBackground>
  );
};
// opa pessoal
export default Img;

const styles = StyleSheet.create({
  foto: {
    flex: 1,
    width: '100%',
    alignContent: 'center',
    textAlign: 'center'
  },
});