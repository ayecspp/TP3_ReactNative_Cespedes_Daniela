import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TareasScreen from '../TareasScreen.js';
import SubtareasScreen from '../SubTareas.js';
import DetalleSubtareaScreen from '../DetalleSubtareas.js';

const Stack = createNativeStackNavigator();

export default function TareasStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="TareasLista" component={TareasScreen} options={{ title: 'Tareas' }} />
      <Stack.Screen name="Subtareas" component={SubtareasScreen} />
      <Stack.Screen name="DetalleSubtarea" component={DetalleSubtareaScreen} />
    </Stack.Navigator>
  );
}
