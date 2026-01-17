import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useRouter } from "expo-router";

export default function OtpVerify() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Title */}
      <Text style={styles.title}>Verify OTP</Text>

      {/* Instruction */}
      <Text style={styles.subtitle}>
        Enter the 6-digit OTP sent to your registered mobile number
      </Text>

      {/* OTP Input */}
      <TextInput
        placeholder="Enter 6-digit OTP"
        placeholderTextColor="#999"
        keyboardType="number-pad"
        maxLength={6}
        style={styles.input}
      />

      {/* Verify Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/change-password")}
      >
        <Text style={styles.btnText}>Verify OTP</Text>
      </TouchableOpacity>

      {/* Resend OTP */}
      <TouchableOpacity>
        <Text style={styles.link}>Resend OTP</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F7F7",
    justifyContent: "center",
    paddingHorizontal: 24,
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    color: "#000",
    textAlign: "center",
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    marginBottom: 30,
    lineHeight: 20,
  },

  input: {
    backgroundColor: "#fff",
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 8,
    fontSize: 16,
    textAlign: "center",
    letterSpacing: 6,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#E0E0E0",
  },

  button: {
    backgroundColor: "#1BC5BD",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
  },

  btnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },

  link: {
    color: "#1BC5BD",
    textAlign: "center",
    marginTop: 20,
    fontSize: 14,
    fontWeight: "500",
  },
});
