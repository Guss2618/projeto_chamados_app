import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { TextInput } from 'react-native-web';

export default function App() {
 const[email, setEmail] = useState('')
 const[password, setPassword] = useState('')

  const findUsers = async () => {
    const response = await fetch('http://localhost:3000/users')
    const data = await response.json()
    console.log(data)
  }

  const login = async () => {
    const response = await fetch('http://localhost:3000/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(
        {email, password}
      )
      }
    })
    const data = await response.json()
    console.log(data)
  }

  return (
    <View style={styles.container}>
        <Text>Figueira</Text>

        <TextInput
        Value={email}
        placeholder='E-mail'
        onChangeText={setEmail}
        >
        </TextInput>

        <TextInput
        Value={password}
        placeholder='E-mail'
        onChangeText={setPassword}
        >
        </TextInput>

        <TouchableOpacity onPress={login}>
          <Text>Entrar</Text>                               
        </TouchableOpacity>

      <TouchableOpacity onPress={findUsers}>
        <Text>Buscar Usuario</Text>                               
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
