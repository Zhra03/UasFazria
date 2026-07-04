import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          title: "Enrollment",
        }}
      />

      <Stack.Screen
        name="add"
        options={{
          title: "Tambah Enrollment",
        }}
      />

      <Stack.Screen
        name="edit"
        options={{
          title: "Edit Enrollment",
        }}
      />
    </Stack>
  );
}
