import { StatusBar } from 'expo-status-bar';
import React, { useState } from 'react';
import { Text, View, TextInput, Button, TouchableOpacity, Alert } from 'react-native';
import styles from './styles/styles';

export default function App() {
  const [nombre, setNombre] = useState('');
  const [correo, setCorreo] = useState('');
  const [fechaNacimiento, setFechaNacimiento] = useState('');
  const [password, setPassword] = useState('');
  const [mostrarPassword, setMostrarPassword] = useState(false);

  const validarEmail = (email) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  const validarFecha = (fecha) => {
    return /^\d{4}-\d{2}-\d{2}$/.test(fecha);
  };

  const handleRegister = () => {
    if (!nombre || !correo || !fechaNacimiento || !password) {
      Alert.alert('Error', 'Todos los campos son obligatorios.');
      return;
    }
    if (!validarEmail(correo)) {
      Alert.alert('Error', 'Correo electrónico inválido.');
      return;
    }
    if (!validarFecha(fechaNacimiento)) {
      Alert.alert('Error', 'La fecha debe tener el formato YYYY-MM-DD.');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Error', 'La contraseña debe tener al menos 6 caracteres.');
      return;
    }
    Alert.alert('¡Registro exitoso!', 'Te has registrado correctamente.');
    setNombre('');
    setCorreo('');
    setFechaNacimiento('');
    setPassword('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Registro</Text>
      <TextInput
        style={styles.input}
        placeholder="Nombre completo"
        value={nombre}
        onChangeText={setNombre}
      />
      <TextInput
        style={styles.input}
        placeholder="Correo electrónico"
        keyboardType="email-address"
        autoCapitalize="none"
        value={correo}
        onChangeText={setCorreo}
      />
      <TextInput
        style={styles.input}
        placeholder="Fecha de nacimiento (YYYY-MM-DD)"
        value={fechaNacimiento}
        onChangeText={setFechaNacimiento}
      />
      <View style={styles.passwordContainer}>
        <TextInput
          style={[styles.input, { flex: 1 }]}
          placeholder="Contraseña"
          secureTextEntry={!mostrarPassword}
          value={password}
          onChangeText={setPassword}
        />
        <TouchableOpacity
          style={styles.mostrarBtn}
          onPress={() => setMostrarPassword(!mostrarPassword)}
        >
          <Text style={{ color: '#007AFF' }}>
            {mostrarPassword ? 'Ocultar' : 'Mostrar'}
          </Text>
        </TouchableOpacity>
      </View>
      <Button title="Registrar" onPress={handleRegister} color="#007AFF" />
      <StatusBar style="auto" />
    </View>
  );
}
