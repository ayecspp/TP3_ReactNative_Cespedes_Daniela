export const TAREAS = [
  {
    id: '1',
    titulo: 'Apertura del local',
    subtareas: [
      {
        id: '1-1',
        titulo: 'Encender máquinas',
        descripcion: 'Encender la cafetera, licuadora y hornos.',
        estado: 'Pendiente',
      },
      {
        id: '1-2',
        titulo: 'Limpieza inicial',
        descripcion: 'Limpiar mostrador, mesas y pisos antes de abrir.',
        estado: 'Completada',
      },
    ],
  },
  {
    id: '2',
    titulo: 'Atención al cliente',
    subtareas: [
      {
        id: '2-1',
        titulo: 'Tomar pedidos',
        descripcion: 'Anotar correctamente los pedidos en el sistema.',
        estado: 'Pendiente',
      },
      {
        id: '2-2',
        titulo: 'Preparar bebidas',
        descripcion: 'Preparar café, té y otras bebidas según el pedido.',
        estado: 'Pendiente',
      },
    ],
  },
  {
    id: '3',
    titulo: 'Cierre del local',
    subtareas: [
      {
        id: '3-1',
        titulo: 'Apagar máquinas',
        descripcion: 'Apagar todos los electrodomésticos utilizados.',
        estado: 'Pendiente',
      },
      {
        id: '3-2',
        titulo: 'Limpieza final',
        descripcion: 'Realizar limpieza profunda antes de cerrar.',
        estado: 'Pendiente',
      },
    ],
  },
];
