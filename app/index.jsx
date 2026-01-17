import { View, Text, StyleSheet, Image, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      {/* Center Logo */}
      <View style={styles.centerWrapper}>
        <Image
          source={require("../assets/images/AttendifyLogo.png")}
          style={styles.logo}
        />
      </View>

      {/* Bottom Section */}
      <View style={styles.bottomRow}>
        <View style={styles.dots}>
          <View style={[styles.dot, styles.activeDot]} />
          <View style={styles.dot} />
          <View style={styles.dot} />
          <View style={styles.dot} />
        </View>

        {/* ✅ NEXT BUTTON WITH CORRECT ROUTE */}
        <TouchableOpacity
          style={styles.nextButton}
          onPress={() => router.push("/onboarding2")}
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

  centerWrapper: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  logo: {
    width: 260, // 🔼 increased size
    height: 260,
    resizeMode: "contain",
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
