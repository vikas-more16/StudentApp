import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { useLocalSearchParams, router } from "expo-router";

export default function ClassDetails() {
  const { subject } = useLocalSearchParams();

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "bottom"]}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View>
          <View style={styles.header}>
            <TouchableOpacity
              onPress={() => router.back()}
              style={styles.backBtn}
            >
              <Text style={styles.back}>←</Text>
            </TouchableOpacity>
            <Text style={styles.title}>Classes</Text>
          </View>

          {/* Stats */}
          <View style={styles.stats}>
            <StatCard value="20" label="Total Lectures" color="#2ec4b6" />
            <StatCard value="18" label="Present" color="#2ecc71" />
            <StatCard value="3" label="Absent" color="#f39c12" />
          </View>

          {/* Subject Info + Attendance */}
          <View style={styles.infoRow}>
            <View style={styles.infoBox}>
              <Text style={styles.subject}>{subject}</Text>
              <Text style={styles.subText}>Dr. P K Bharne</Text>
            </View>

            <View style={styles.circle}>
              <Text style={styles.percent}>85%</Text>
            </View>
          </View>

          {/* Table Header */}
          <View style={styles.tableHeader}>
            <Text style={styles.th}>Lectures</Text>
            <Text style={styles.th}>Date</Text>
            <Text style={styles.th}>Status</Text>
          </View>

          {/* Attendance Rows */}
          <Row lec="Lecture 1" date="21/11/2025" status="Present" />
          <Row lec="Lecture 2" date="22/11/2025" status="Absent" />
          <Row lec="Lecture 3" date="23/11/2025" status="Present" />
          <Row lec="Lecture 4" date="24/11/2025" status="Absent" />
          <Row lec="Lecture 5" date="25/11/2025" status="Present" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

/* ---------------- Components ---------------- */

const StatCard = ({ value, label, color }) => (
  <View style={[styles.statCard, { backgroundColor: color }]}>
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </View>
);

const Row = ({ lec, date, status }) => (
  <View style={styles.row}>
    <Text style={styles.td}>{lec}</Text>
    <Text style={styles.td}>{date}</Text>

    <View
      style={[
        styles.badge,
        { backgroundColor: status === "Present" ? "#2ecc71" : "#e74c3c" },
      ]}
    >
      <Text style={styles.badgeText}>{status}</Text>
    </View>
  </View>
);

/* ---------------- Styles ---------------- */

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f4f4f4",
  },

  /* 🔥 IMPORTANT FIX */
  container: {
    flexGrow: 1,               // fills full height
    padding: 15,
    paddingBottom: 40,         // bottom safe spacing
  },

  /* Header */
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 15,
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

  /* Stats */
  stats: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },
  statCard: {
    width: "30%",
    borderRadius: 12,
    padding: 10,
    alignItems: "center",
  },
  statValue: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  statLabel: {
    color: "#fff",
    fontSize: 11,
  },

  /* Info */
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  infoBox: {
    backgroundColor: "#eaeaea",
    borderRadius: 12,
    padding: 15,
    width: "55%",
  },
  subject: {
    fontSize: 16,
    fontWeight: "bold",
  },
  subText: {
    fontSize: 12,
    color: "gray",
  },

  /* Attendance Circle */
  circle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 10,
    borderColor: "#2ecc71",
    alignItems: "center",
    justifyContent: "center",
  },
  percent: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#2ecc71",
  },

  /* Table */
  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#d9d9d9",
    paddingVertical: 8,
    paddingHorizontal: 5,
    borderRadius: 6,
  },
  th: {
    width: "33%",
    fontWeight: "bold",
    fontSize: 12,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
  },
  td: {
    width: "33%",
    fontSize: 12,
  },
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeText: {
    color: "#fff",
    fontSize: 11,
  },
});
