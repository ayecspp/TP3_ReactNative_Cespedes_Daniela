import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const DetalleSubtareaScreen = ({ route }) => {
  const { subtarea } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>{subtarea.titulo}</Text>
      <Text style={styles.descripcion}>{subtarea.descripcion}</Text>
      <Text style={styles.estado}>Estado: {subtarea.estado}</Text>
    </View>
  );
};

export default DetalleSubtareaScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  titulo: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  descripcion: {
    fontSize: 16,
    marginBottom: 10,
  },
  estado: {
    fontSize: 14,
    fontStyle: 'italic',
    color: '#555',
  },
});
