import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

export default function Onboarding2() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Center Content */}
      <View style={styles.center}>
        <Text style={styles.title}>Smart Attendance System</Text>
        <Text style={styles.desc}>
          Mark attendance instantly with secure QR scans. Eliminate manual
          errors and get real-time tracking for students and staff.
        </Text>
      </View>

      {/* Bottom Section */}
      <View style={styles.bottomRow}>
        {/* Dots */}
        <View style={styles.dots}>
          <View style={styles.dot} />
          <View style={[styles.dot, styles.activeDot]} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>

        {/* Next Button */}
        <TouchableOpacity
          style={styles.nextButton}
          onPress={() => router.push("/onboarding3")}
        >
          <Text style={styles.nextText}>Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F7F7",
    paddingHorizontal: 24,
    paddingVertical: 40,
  },

  center: {
    flex: 1,
    justifyContent: "center",
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#000",
    marginBottom: 10,
  },

  desc: {
    fontSize: 14,
    color: "#666",
    lineHeight: 20,
  },

  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  dots: {
    flexDirection: "row",
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#CDEDEA",
    marginRight: 6,
  },

  activeDot: {
    backgroundColor: "#1BC5BD",
    width: 16,
  },

  nextButton: {
    backgroundColor: "#1BC5BD",
    paddingHorizontal: 28,
    paddingVertical: 12,
    borderRadius: 8,
  },

  nextText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 16,
  },
});
