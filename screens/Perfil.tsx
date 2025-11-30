import { View, Text, Image, Button, StyleSheet } from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";

export default function Perfil() {
  const route = useRoute<any>();
  const navigation = useNavigation<any>();

  const { nome, email, foto } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Meu Perfil</Text>

      {foto && <Image source={{ uri: foto }} style={styles.foto} />}

      <Text style={styles.texto}>Nome: {nome}</Text>
      <Text style={styles.texto}>E-mail: {email}</Text>

      <Button title="Voltar" onPress={() => navigation.goBack()} />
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
    fontSize: 26,
    color: "#d61313ff",
    textAlign: "center",
    marginBottom: 20,
  },
  foto: {
    width: 200,
    height: 200,
    borderRadius: 12,
    alignSelf: "center",
    marginBottom: 20,
  },
  texto: {
    color: "#00d9ffff",
    fontSize: 20,
    marginBottom: 10,
  },
});
