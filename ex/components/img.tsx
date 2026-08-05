import { StyleSheet, ImageBackground } from 'react-native';
import React from 'react';

const Img = ({ children }) => {
  return (
    <ImageBackground
      source={{
        uri: 'https://cdn.mindminers.com/blog/uploads/2022/05/market-share-mercado.jpg',
      }}
      style={styles.foto}
      resizeMode="cover"
    >
      {children}
    </ImageBackground>
  );
};

export default Img;

const styles = StyleSheet.create({
  foto: {
    flex: 1,
    width: '100%',
    
  },
});