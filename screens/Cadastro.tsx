import { useState } from "react";
import { View, Text, TextInput, Button, Image, StyleSheet } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { useNavigation } from "@react-navigation/native";

export default function Cadastro() {
  const navigation = useNavigation<any>();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [foto, setFoto] = useState<string | null>(null);

  async function tirarFoto() {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();

    if (status !== "granted") {
      alert("Permissão negada!");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      quality: 1,
    });

    if (!result.canceled) {
      setFoto(result.assets[0].uri);
    }
  }

  function verPerfil() {
    navigation.navigate("Perfil", { nome, email, foto });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Meu Perfil</Text>

      <TextInput
        style={styles.input}
        placeholder="Nome"
        placeholderTextColor="#56A69E"
        value={nome}
        onChangeText={setNome}
      />

      <TextInput
        style={styles.input}
        placeholder="E-mail"
        placeholderTextColor="#56A69E"
        value={email}
        onChangeText={setEmail}
      />

      <Button title="Tirar Foto" onPress={tirarFoto} />

      {foto && (
        <Image source={{ uri: foto }} style={styles.foto} />
      )}

      <Button title="Ver Perfil" onPress={verPerfil} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#010D00",
    padding: 20,
  },
  titulo: {
    fontSize: 28,
    color: "#dd1a1aff",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#00d9ffff",
    padding: 10,
    color: "#00d9ffff",
    borderRadius: 8,
    marginBottom: 15,
  },
  foto: {
    width: 200,
    height: 200,
    borderRadius: 12,
    marginVertical: 20,
    alignSelf: "center",
  },
});
