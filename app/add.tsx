import { Picker } from "@react-native-picker/picker";
import { router } from "expo-router";
import { useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";

import { createEnroll } from "@/src/services/enroll";

export default function AddScreen() {
  const [user, setUser] = useState("");
  const [type, setType] = useState("Monthly");
  const [service, setService] = useState("Lite");

  const handleSave = async () => {
    try {
      await createEnroll({
        user,
        type,
        service,
      });

      Alert.alert("Berhasil", "Data berhasil ditambahkan");
      router.replace("/");
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Gagal menambahkan data");
    }
  };

  return (
    <View style={styles.container}>
      <Text>User</Text>

      <TextInput
        style={styles.input}
        value={user}
        onChangeText={setUser}
        placeholder="Masukkan user"
      />

      <Text>Type</Text>

      <Picker selectedValue={type} onValueChange={setType}>
        <Picker.Item label="Monthly" value="Monthly" />
        <Picker.Item label="Yearly" value="Yearly" />
      </Picker>

      <Text>Service</Text>

      <Picker selectedValue={service} onValueChange={setService}>
        <Picker.Item label="Lite" value="Lite" />
        <Picker.Item label="Pro" value="Pro" />
      </Picker>

      <Button title="Simpan" onPress={handleSave} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 10,
  },

  input: {
    borderWidth: 1,
    borderRadius: 8,
    padding: 12,
  },
});
