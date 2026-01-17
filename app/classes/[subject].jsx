import { View, Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, router } from "expo-router";
import { TouchableOpacity } from "react-native";

export default function ClassDetails() {
  const { subject } = useLocalSearchParams();

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.container}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.back}>← Back</Text>
        </TouchableOpacity>

        <Text style={styles.title}>{subject} Class</Text>
        <Text>Attendance details will go here</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#f4f4f4" },
  container: { padding: 20 },
  back: { marginBottom: 15, fontSize: 16 },
  title: { fontSize: 22, fontWeight: "bold" },
});
