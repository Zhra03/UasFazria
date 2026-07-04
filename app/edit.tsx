import { Picker } from "@react-native-picker/picker";
import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, Button, StyleSheet, Text, TextInput, View } from "react-native";

import { getDetail, updateEnroll } from "@/src/services/enroll";

export default function EditScreen() {
  const { id } = useLocalSearchParams();

  const [user, setUser] = useState("");
  const [type, setType] = useState("Monthly");
  const [service, setService] = useState("Lite");

  useEffect(() => {
    loadDetail();
  }, []);

  const loadDetail = async () => {
    try {
      const res = await getDetail(Number(id));

      setUser(res.user);
      setType(res.type);
      setService(res.service);
    } catch (error) {
      console.log(error);
    }
  };

  const handleUpdate = async () => {
    try {
      await updateEnroll({
        id: Number(id),
        user,
        type,
        service,
      });

      Alert.alert("Berhasil", "Data berhasil diupdate");
      router.replace("/");
    } catch (error) {
      console.log(error);
      Alert.alert("Error", "Gagal update data");
    }
  };

  return (
    <View style={styles.container}>
      <Text>User</Text>

      <TextInput style={styles.input} value={user} onChangeText={setUser} />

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

      <Button title="Update" onPress={handleUpdate} />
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
