import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { TAREAS } from './contants/tareas.js';

const TareasScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <FlatList
        data={TAREAS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.item}
            onPress={() => navigation.navigate('Subtareas', { tarea: item })}
          >
            <Text style={styles.titulo}>{item.titulo}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
};

export default TareasScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  item: {
    padding: 16,
    borderBottomWidth: 1,
    borderColor: '#ccc',
  },
  titulo: {
    fontSize: 16,
    fontWeight: 'bold',
  },
});
