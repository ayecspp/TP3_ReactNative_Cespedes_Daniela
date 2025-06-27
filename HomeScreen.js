import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bienvenido a la Cafetería</Text>
      <Text style={styles.subtitle}>Gestioná tus pedidos fácilmente.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f1e9',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#6f4e37',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#8b5e3c',
  },
});
