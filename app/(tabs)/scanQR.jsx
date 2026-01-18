import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

export default function ScanAttendance() {
  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
            <Text style={styles.back}>←</Text>
          </TouchableOpacity>

          <View>
            <Text style={styles.title}>Scan Attendance</Text>
            <Text style={styles.subTitle}>
              Scan QR or enter lecture code
            </Text>
          </View>
        </View>

        {/* Student Info */}
        <View style={styles.studentCard}>
          <Text style={styles.cardTitle}>Student</Text>
          <Text style={styles.info}>Name : Yash Mali</Text>
          <Text style={styles.info}>Roll No. : 84</Text>
          <Text style={styles.info}>Class : CSE-A</Text>
          <Text style={styles.info}>Year : 3rd</Text>
          <Text style={styles.info}>
            Subject : Data Science & Statistics
          </Text>
        </View>

        {/* QR Box */}
        <View style={styles.qrBox}>
          <View style={styles.qrInner}>
            <Text style={styles.qrIcon}>▢ ▢</Text>
            <Text style={styles.qrIcon}>▢ ▢</Text>
          </View>
        </View>

        {/* Scan Button */}
        <TouchableOpacity style={styles.scanBtn}>
          <Text style={styles.scanText}>Scan QR Code</Text>
        </TouchableOpacity>

        {/* Manual Entry */}
        <View style={styles.manualBox}>
          <TextInput
            placeholder="Enter lecture code"
            placeholderTextColor="#888"
            style={styles.input}
          />

          <TouchableOpacity style={styles.submitBtn}>
            <Text style={styles.submitText}>Submit</Text>
          </TouchableOpacity>
        </View>

        {/* Footer */}
        <Text style={styles.footerText}>
          Scan QR code displayed by your teacher{"\n"}
          or enter the lecture code manually
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

/* ---------------- Styles ---------------- */

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f4f4f4",
  },
  container: {
    flexGrow: 1,
    padding: 16,
    paddingBottom: 40,
  },

  /* Header */
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 18,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  back: {
    fontSize: 18,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
  },
  subTitle: {
    fontSize: 12,
    color: "gray",
  },

  /* Student Card */
  studentCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    borderWidth: 2,
    borderColor: "#3b82f6",
    marginBottom: 22,
  },
  cardTitle: {
    fontWeight: "bold",
    marginBottom: 8,
  },
  info: {
    fontSize: 13,
    marginBottom: 3,
  },

  /* QR */
  qrBox: {
    height: 160,
    borderRadius: 16,
    backgroundColor: "#e0e0e0",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 22,
  },
  qrInner: {
    alignItems: "center",
  },
  qrIcon: {
    fontSize: 28,
    color: "#9e9e9e",
    lineHeight: 30,
  },

  /* Buttons */
  scanBtn: {
    backgroundColor: "#2ec4b6",
    paddingVertical: 14,
    borderRadius: 30,
    alignItems: "center",
    marginBottom: 22,
  },
  scanText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  /* Manual Entry */
  manualBox: {
    backgroundColor: "#e6e6e6",
    borderRadius: 22,
    padding: 15,
    alignItems: "center",
    marginBottom: 20,
  },
  input: {
    backgroundColor: "#fff",
    width: "80%",
    borderRadius: 22,
    paddingVertical: 8,
    paddingHorizontal: 18,
    fontSize: 13,
    marginBottom: 10,
    textAlign: "center",
  },
  submitBtn: {
    backgroundColor: "#2ec4b6",
    paddingVertical: 7,
    paddingHorizontal: 30,
    borderRadius: 20,
  },
  submitText: {
    color: "#fff",
    fontSize: 13,
    fontWeight: "500",
  },

  /* Footer */
  footerText: {
    textAlign: "center",
    fontSize: 11,
    color: "gray",
  },
});
