import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

const pedidosIniciales = [
  { id: '1', cliente: 'Juan', estado: 'Pendiente' },
  { id: '2', cliente: 'Ana', estado: 'En preparación' },
  { id: '3', cliente: 'Luis', estado: 'Listo' },
];

export default function MisPedidosScreen() {
  const [pedidos, setPedidos] = useState(pedidosIniciales);

  const renderItem = ({ item }) => {
    let colorEstado = '#d2b48c'; // beige por defecto
    if (item.estado === 'Listo') colorEstado = '#4caf50'; // verde
    else if (item.estado === 'Pendiente') colorEstado = '#f44336'; // rojo
    else if (item.estado === 'En preparación') colorEstado = '#ff9800'; // naranja

    return (
      <View style={styles.pedidoContainer}>
        <Text style={styles.cliente}>{item.cliente}</Text>
        <Text style={[styles.estado, { color: colorEstado }]}>{item.estado}</Text>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mis Pedidos</Text>
      <FlatList
        data={pedidos}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={<Text>No hay pedidos aún.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f1e9',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#6f4e37',
    marginBottom: 15,
  },
  pedidoContainer: {
    backgroundColor: 'white',
    padding: 15,
    marginBottom: 10,
    borderRadius: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cliente: {
    fontWeight: 'bold',
    color: '#6f4e37',
  },
  estado: {
    fontWeight: 'bold',
  },
});
