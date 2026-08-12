import { StyleSheet, ImageBackground } from 'react-native';
import React from 'react';

const Img = ({ children }) => {
  return (
    <ImageBackground
      source={{
        uri: 'https://i.pinimg.com/736x/17/ce/c9/17cec96a384f9bddc583144028c9dde1.jpg',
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
    
  },
});