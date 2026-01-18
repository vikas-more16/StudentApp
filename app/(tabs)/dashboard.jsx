import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";





export default function Dashboard() {
  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>A</Text>
          </View>

          <View>
            <Text style={styles.title}>Attendify</Text>
            <Text style={styles.subText}>Welcome, Yash Mali</Text>
          </View>

          <Text style={styles.bell}>🔔</Text>
        </View>

        {/* Date Card */}
        <View style={styles.card}>
          <View>
            <Text style={styles.subText}>Today</Text>
            <Text style={styles.bold}>Thursday, December 11, 2025</Text>
          </View>
          <Text style={styles.bold}>9:00 AM</Text>
        </View>

        {/* Actions */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={[styles.action, styles.green]}
            onPress={() => router.push("/scan")}
          >
            <Text style={styles.icon}>📷</Text>
            <Text style={styles.actionText}>
              Scan QR{"\n"}Mark Attendance
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.action, styles.orange]}
            onPress={() => router.push("/classes")}
          >
            <Text style={styles.icon}>📖</Text>
            <Text style={styles.actionText}>
              View all{"\n"}Classes & Time Table
            </Text>
          </TouchableOpacity>



        </View>

        {/* Classes */}
        <Text style={styles.section}>Today’s Classes</Text>
        <Class title="CD" teacher="Prof. C M Mankar" time="9:00 AM" />
        <Class title="AI" teacher="Dr. R A Zamre" time="11:00 AM" />
        <Class title="DBMS" teacher="Prof. R V Deshmukh" time="2:00 PM" />
        <Class title="DSS" teacher="Dr. P K Bharne" time="4:00 PM" />

        {/* Attendance */}
        <Text style={styles.section}>Attendance</Text>
        <Progress name="DBMS" value={40} color="#e74c3c" />
        <Progress name="DSS" value={85} color="#2ecc71" />
        <Progress name="CD" value={95} color="#1abc9c" />
        <Progress name="AI" value={75} color="#f39c12" />
      </ScrollView>
    </SafeAreaView>
  );
}

/* ---------------- Components ---------------- */

function Class({ title, teacher, time }) {
  return (
    <View style={styles.classCard}>
      <View>
        <Text style={styles.bold}>{title}</Text>
        <Text style={styles.subText}>{teacher}</Text>
      </View>
      <Text>🕒 {time}</Text>
    </View>
  );
}

function Progress({ name, value, color }) {
  return (
    <View style={styles.progressRow}>
      <Text style={{ width: 50 }}>{name}</Text>
      <View style={styles.progressBar}>
        <View
          style={[
            styles.progressFill,
            { width: `${value}%`, backgroundColor: color },
          ]}
        />
      </View>
      <Text>{value}%</Text>
    </View>
  );
}

/* ---------------- Styles ---------------- */

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f4f4f4",
  },
  container: {
    padding: 15,
    paddingBottom: 25,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  avatar: {
    backgroundColor: "#2ec4b6",
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: "#fff",
    fontWeight: "bold",
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
  },
  subText: {
    fontSize: 12,
    color: "gray",
  },
  bell: {
    marginLeft: "auto",
    fontSize: 18,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 15,
    marginVertical: 15,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  actions: {
    flexDirection: "row",
    gap: 15,
  },
  action: {
    flex: 1,
    borderRadius: 18,
    padding: 20,
    alignItems: "center",
  },
  green: {
    backgroundColor: "#1abc9c",
  },
  orange: {
    backgroundColor: "#f39c12",
  },
  icon: {
    fontSize: 24,
    marginBottom: 5,
  },
  actionText: {
    color: "#fff",
    textAlign: "center",
  },
  section: {
    fontSize: 16,
    fontWeight: "bold",
    marginVertical: 10,
  },
  classCard: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 12,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  progressRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 8,
  },
  progressBar: {
    flex: 1,
    height: 8,
    backgroundColor: "#ddd",
    borderRadius: 10,
  },
  progressFill: {
    height: "100%",
    borderRadius: 10,
  },
  bold: {
    fontWeight: "bold",
  },
});
