import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';

const SubtareasScreen = ({ route, navigation }) => {
  const { tarea } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>{tarea.titulo}</Text>
      <FlatList
        data={tarea.subtareas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            onPress={() => navigation.navigate('DetalleSubtarea', { subtarea: item })}
          >
            <Text style={styles.subtitulo}>{item.titulo}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

export default SubtareasScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  titulo: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  item: {
    padding: 14,
    borderBottomWidth: 1,
    borderColor: '#ccc',
  },
  subtitulo: {
    fontSize: 16,
  },
});
