import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from './HomeScreen';
import MisPedidosScreen from './MisPedidos.js';
import EncargarPedidoScreen from './EncargarPedidos.js';
import TareasStack from './navigation/TareasStack.js'; // Asegurate de que la ruta esté correcta
import { Ionicons } from '@expo/vector-icons';

const Tab = createBottomTabNavigator();

export default function HomeTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: {
          backgroundColor: '#6f4e37',
        },
        headerTintColor: '#f5f5dc',
        tabBarActiveTintColor: '#f5f5dc',
        tabBarInactiveTintColor: '#d2b48c',
        tabBarStyle: {
          backgroundColor: '#6f4e37',
          borderTopWidth: 1,
          borderTopColor: '#5a3e2b',
          paddingBottom: 5,
          height: 60,
        },
        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === 'Home') iconName = 'home';
          else if (route.name === 'Mis Pedidos') iconName = 'clipboard';
          else if (route.name === 'Encargar Pedido') iconName = 'add-circle';
          else if (route.name === 'Tareas') iconName = 'list';

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Mis Pedidos" component={MisPedidosScreen} />
      <Tab.Screen name="Encargar Pedido" component={EncargarPedidoScreen} />
      <Tab.Screen name="Tareas" component={TareasStack} />
    </Tab.Navigator>
  );
}
