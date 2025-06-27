import React, { useState } from 'react';
import { View, StyleSheet, Alert, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { TextInput, Button, Title } from 'react-native-paper';

export default function EncargarPedidoScreen() {
  const [pedido, setPedido] = useState('');
  const [observaciones, setObservaciones] = useState('');
  const [numeroMesa, setNumeroMesa] = useState('');

  const onEnviar = () => {
    if (!pedido || !numeroMesa) {
      Alert.alert('Error', 'Por favor, completá el pedido y el número de mesa.');
      return;
    }

    Alert.alert(
      'Pedido enviado',
      `Pedido: ${pedido}\nMesa: ${numeroMesa}\nObservaciones: ${observaciones || 'Ninguna'}`,
    );

    // Limpiar formulario
    setPedido('');
    setObservaciones('');
    setNumeroMesa('');
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.flex}
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Title style={styles.title}>Encargar Pedido</Title>

        <TextInput
          label="Pedido (ej: Café con leche, medialunas)"
          value={pedido}
          onChangeText={setPedido}
          style={styles.input}
          multiline
        />

        <TextInput
          label="Observaciones (opcional)"
          value={observaciones}
          onChangeText={setObservaciones}
          style={styles.input}
          multiline
        />

        <TextInput
          label="Número de mesa"
          value={numeroMesa}
          onChangeText={setNumeroMesa}
          style={styles.input}
          keyboardType="numeric"
        />

        <Button mode="contained" onPress={onEnviar} style={styles.button}>
          Enviar Pedido
        </Button>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    backgroundColor: '#f5f1e9',
  },
  container: {
    padding: 20,
  },
  title: {
    color: '#6f4e37',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    marginBottom: 15,
    backgroundColor: 'white',
  },
  button: {
    backgroundColor: '#6f4e37',
  },
});
