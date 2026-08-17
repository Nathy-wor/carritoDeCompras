import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity, FlatList, Image } from 'react-native';
import { useState } from 'react';

const productos = [
  { id: '1', nombre: 'Velas Aromáticas', precio: 15.00, imagen: '🕯️' },
  { id: '2', nombre: 'Aceites Esenciales', precio: 25.00, imagen: '🌿' },
  { id: '3', nombre: 'Sahumerios', precio: 8.50, imagen: '🌸' },
  { id: '4', nombre: 'Difusores', precio: 18.00, imagen: '🏺' },
];

export default function HomeScreen() {
  const [pantalla, setPantalla] = useState('Inicio');
  const [carrito, setCarrito] = useState<Array<{id: string, nombre: string, precio: number, cantidad: number}>>([]);
  const [productoSeleccionado, setProductoSeleccionado] = useState<any>(null);

  const agregarAlCarrito = (item: any) => {
    setCarrito(anterior => {
      const existe = anterior.find(p => p.id === item.id);
      if (existe) {
        return anterior.map(p => p.id === item.id ? {...p, cantidad: p.cantidad + 1} : p);
      }
      return [...anterior, {...item, cantidad: 1}];
    });
  };

  if (pantalla === 'Inicio') {
    return (
      <View style={styles.container}>
        <Text style={styles.titulo}>🛒 Carrito de Compras</Text>
        <Text style={styles.subtitulo}>¡Bienvenido/a!</Text>
        
        <TouchableOpacity style={styles.boton} onPress={() => setPantalla('Productos')}>
          <Text style={styles.textoBoton}>📦 Ver Productos</Text>
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.boton} onPress={() => setPantalla('Carrito')}>
          <Text style={styles.textoBoton}>🛍️ Mi Carrito ({carrito.reduce((sum, i) => sum + i.cantidad, 0)})</Text>
        </TouchableOpacity>

        <StatusBar style="auto" />
      </View>
    );
  }

  if (pantalla === 'Productos') {
    return (
      <View style={styles.containerLista}>
        <Text style={styles.tituloPequeño}>📦 Lista de Productos</Text>

        <FlatList
          data={productos}
          keyExtractor={item => item.id}
          renderItem={({item}) => (
            <TouchableOpacity 
              style={styles.tarjeta}
              onPress={() => {
                setProductoSeleccionado(item);
                setPantalla('Detalle');
              }}
            >
              <Text style={styles.emoji}>{item.imagen}</Text>
              <View>
                <Text style={styles.nombre}>{item.nombre}</Text>
                <Text style={styles.precio}>${item.precio.toFixed(2)}</Text>
              </View>
              <TouchableOpacity style={styles.botonAgregar} onPress={() => agregarAlCarrito(item)}>
                <Text style={styles.textoAgregar}>+</Text>
              </TouchableOpacity>
            </TouchableOpacity>
          )}
        />

        <TouchableOpacity style={styles.botonVolver} onPress={() => setPantalla('Inicio')}>
          <Text style={styles.textoVolver}>← Volver al Inicio</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (pantalla === 'Detalle' && productoSeleccionado) {
    return (
      <View style={styles.containerDetalle}>
        <Text style={styles.emojiGrande}>{productoSeleccionado.imagen}</Text>
        <Text style={styles.tituloPequeño}>{productoSeleccionado.nombre}</Text>
        <Text style={styles.precioGrande}>${productoSeleccionado.precio.toFixed(2)}</Text>
        <Text style={styles.descripcion}>Producto de excelente calidad, elaborado con ingredientes naturales.</Text>

        <TouchableOpacity style={styles.boton} onPress={() => {
          agregarAlCarrito(productoSeleccionado);
          setPantalla('Productos');
        }}>
          <Text style={styles.textoBoton}>🛒 Agregar al Carrito</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.botonVolver} onPress={() => setPantalla('Productos')}>
          <Text style={styles.textoVolver}>← Volver a Productos</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (pantalla === 'Carrito') {
    const total = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);

    return (
      <View style={styles.containerLista}>
        <Text style={styles.tituloPequeño}>🛍️ Mi Carrito</Text>

        {carrito.length === 0 ? (
          <Text style={styles.vacio}>Tu carrito está vacío 😔</Text>
        ) : (
          <>
            <FlatList
              data={carrito}
              keyExtractor={item => item.id}
              renderItem={({item}) => (
                <View style={styles.tarjeta}>
                  <Text style={styles.emoji}>{item.imagen}</Text>
                  <View style={{flex:1}}>
                    <Text style={styles.nombre}>{item.nombre}</Text>
                    <Text style={styles.precio}>${item.precio.toFixed(2)} × {item.cantidad} = ${(item.precio * item.cantidad).toFixed(2)}</Text>
                  </View>
                </View>
              )}
            />
            <View style={styles.totalCaja}>
              <Text style={styles.totalTexto}>TOTAL: ${total.toFixed(2)}</Text>
            </View>
          </>
        )}

        <TouchableOpacity style={styles.botonVolver} onPress={() => setPantalla('Inicio')}>
          <Text style={styles.textoVolver}>← Volver al Inicio</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return null;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff0f5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  containerLista: {
    flex: 1,
    backgroundColor: '#fff0f5',
    padding: 20,
  },
  containerDetalle: {
    flex: 1,
    backgroundColor: '#fff0f5',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#d63384',
  },
  subtitulo: {
    fontSize: 18,
    marginBottom: 40,
    color: '#555',
  },
  tituloPequeño: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#d63384',
  },
  boton: {
    backgroundColor: '#ff69b4',
    padding: 15,
    borderRadius: 10,
    width: 250,
    alignItems: 'center',
    marginBottom: 20,
  },
  textoBoton: {
    color: 'white',
    fontSize: 18,
    fontWeight: '600',
  },
  botonVolver: {
    marginTop: 20,
    padding: 10,
  },
  textoVolver: {
    color: '#d63384',
    fontSize: 16,
    textAlign: 'center',
  },
  tarjeta: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  emoji: {
    fontSize: 30,
  },
  emojiGrande: {
    fontSize: 80,
    marginBottom: 20,
  },
  nombre: {
    fontSize: 16,
    fontWeight: '600',
  },
  precio: {
    fontSize: 14,
    color: '#d63384',
  },
  precioGrande: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#d63384',
    marginBottom: 15,
  },
  descripcion: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 30,
    paddingHorizontal: 20,
  },
  botonAgregar: {
    backgroundColor: '#ff69b4',
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textoAgregar: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  vacio: {
    textAlign: 'center',
    fontSize: 18,
    color: '#888',
    marginTop: 50,
  },
  totalCaja: {
    backgroundColor: '#d63384',
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
  },
  totalTexto: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});