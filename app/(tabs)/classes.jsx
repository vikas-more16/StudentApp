import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";

export default function ClassesAndTimeTable() {
  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.back}>←</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Classes</Text>
        </View>

        {/* Classes List */}
        <ClassCard
          subject="DSS"
          teacher="Dr. P K Bharne"
          percent={85}
          onPress={() =>
            router.push({
              pathname: "/subject",
              params: { subject: "DSS" },
            })
          }
        />
        <ClassCard
          subject="CD"
          teacher="Prof. C M Mankar"
          percent={95}
          onPress={() =>
            router.push({
              pathname: "/subject",
              params: { subject: "CD" },
            })
          }
        />
        <ClassCard
          subject="AI"
          teacher="Dr. R A Zamre"
          percent={75}
          onPress={() =>
            router.push({
              pathname: "/subject",
              params: { subject: "AI" },
            })
          }
        />
        <ClassCard
          subject="DBMS"
          teacher="Prof. R V Deshmukh"
          percent={40}
          onPress={() =>
            router.push({
              pathname: "/subject",
              params: { subject: "DBMS" },
            })
          }
        />

        {/* Time Table */}
        <Text style={styles.section}>Time Table</Text>
        <TimeTable />
      </ScrollView>
    </SafeAreaView>
  );
}

/* ---------- Components ---------- */

function ClassCard({ subject, teacher, percent, onPress }) {
  return (
    <TouchableOpacity style={styles.classCard} onPress={onPress}>
      <View>
        <Text style={styles.subject}>{subject}</Text>
        <Text style={styles.subText}>{teacher}</Text>
      </View>

      <View style={styles.percentBox}>
        <Text style={styles.percent}>{percent}%</Text>
        <Text style={styles.subText}>Attendance</Text>
      </View>
    </TouchableOpacity>
  );
}

function TimeTable() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri"];
  const times = ["9:00", "11:00", "2:00", "4:00"];

  const data = [
    ["DBMS", "DBMS", "CD", "DSS", "AI"],
    ["AI", "AI", "DBMS", "AI", "CD"],
    ["CD", "CD", "AI", "DBMS", "DSS"],
    ["DSS", "DSS", "DSS", "CD", "DBMS"],
  ];

  return (
    <View style={styles.table}>
      <View style={styles.row}>
        <Text style={styles.timeCell}></Text>
        {days.map((d) => (
          <Text key={d} style={styles.headCell}>
            {d}
          </Text>
        ))}
      </View>

      {times.map((time, i) => (
        <View key={time} style={styles.row}>
          <Text style={styles.timeCell}>{time}</Text>
          {data[i].map((sub, j) => (
            <Text key={j} style={styles.cell}>
              {sub}
            </Text>
          ))}
        </View>
      ))}
    </View>
  );
}

/* ---------- Styles ---------- */

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#f4f4f4",
  },
  container: {
    padding: 15,
    paddingBottom: 30,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 15,
  },
  back: {
    fontSize: 18,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
  },
  classCard: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 15,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  subject: {
    fontSize: 16,
    fontWeight: "bold",
  },
  subText: {
    fontSize: 12,
    color: "gray",
  },
  percentBox: {
    alignItems: "flex-end",
  },
  percent: {
    fontWeight: "bold",
    color: "#1abc9c",
  },
  section: {
    fontSize: 16,
    fontWeight: "bold",
    marginVertical: 15,
  },
  table: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 8,
  },
  row: {
    flexDirection: "row",
  },
  headCell: {
    flex: 1,
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 12,
    padding: 6,
  },
  timeCell: {
    width: 55,
    fontWeight: "bold",
    fontSize: 11,
    padding: 6,
  },
  cell: {
    flex: 1,
    textAlign: "center",
    fontSize: 11,
    padding: 6,
  },
});
