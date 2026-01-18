import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

export default function Profile() {
  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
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
            <Text style={styles.title}>Profile</Text>
            <Text style={styles.subTitle}>Manage your profile</Text>
          </View>
        </View>

        {/* Profile Card */}
        <View style={styles.card}>
          <View style={styles.avatarWrapper}>
            <Image
              source={{
                uri: "https://i.pravatar.cc/300", // replace with your image
              }}
              style={styles.avatar}
            />
          </View>

          <Text style={styles.name}>Yash Mali</Text>

          <InfoItem icon="📘" label="Branch" value="Computer Science & Engineering" />
          <InfoItem icon="🎓" label="Year & Semester" value="3rd Year 6th Semester" />
          <InfoItem icon="🆔" label="Roll No." value="84" />
          <InfoItem icon="📞" label="Phone" value="+91 5684695987" />
          <InfoItem icon="✉️" label="Email" value="yashsmali91@gmail.com" />
          <InfoItem icon="🔢" label="Enrollment No." value="EN20240123456" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

/* ---------------- Components ---------------- */

const InfoItem = ({ icon, label, value }) => (
  <View style={styles.infoBox}>
    <View style={styles.iconBox}>
      <Text style={styles.icon}>{icon}</Text>
    </View>

    <View>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  </View>
);

/* ---------------- Styles ---------------- */

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f4f4f4",
  },
  container: {
    padding: 16,
    paddingBottom: 40,
  },

  /* Header */
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 16,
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

  /* Card */
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    alignItems: "center",
  },

  /* Avatar */
  avatarWrapper: {
    borderWidth: 3,
    borderColor: "#2ec4b6",
    borderRadius: 60,
    padding: 4,
    marginBottom: 10,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 16,
  },

  /* Info Rows */
  infoBox: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 12,
    padding: 12,
    width: "100%",
    marginBottom: 10,
  },
  iconBox: {
    backgroundColor: "#2ec4b6",
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  icon: {
    color: "#fff",
    fontSize: 16,
  },
  infoLabel: {
    fontSize: 11,
    color: "gray",
  },
  infoValue: {
    fontSize: 13,
    fontWeight: "600",
  },
});
