import { View, Text, StyleSheet } from "react-native";

export default function Dashboard() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <Text style={styles.header}>Dashboard</Text>

      {/* Summary Cards */}
      <View style={styles.cardsRow}>
        <View style={[styles.card, styles.cardPrimary]}>
          <Text style={styles.cardNumber}>175</Text>
          <Text style={styles.cardLabel}>Total Students</Text>
        </View>

        <View style={[styles.card, styles.cardSuccess]}>
          <Text style={styles.cardNumber}>100</Text>
          <Text style={styles.cardLabel}>Present Today</Text>
        </View>
      </View>

      <View style={styles.cardsRow}>
        <View style={[styles.card, styles.cardDanger]}>
          <Text style={styles.cardNumber}>75</Text>
          <Text style={styles.cardLabel}>Absent Today</Text>
        </View>

        <View style={[styles.card, styles.cardInfo]}>
          <Text style={styles.cardNumber}>85%</Text>
          <Text style={styles.cardLabel}>Attendance Rate</Text>
        </View>
      </View>

      {/* Footer Info */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>
          You are viewing today’s attendance summary
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F7F7F7",
    padding: 24,
  },

  header: {
    fontSize: 26,
    fontWeight: "700",
    color: "#000",
    marginBottom: 24,
  },

  cardsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 16,
  },

  card: {
    width: "48%",
    paddingVertical: 24,
    borderRadius: 12,
    alignItems: "center",
  },

  cardNumber: {
    fontSize: 28,
    fontWeight: "700",
    color: "#fff",
  },

  cardLabel: {
    fontSize: 14,
    marginTop: 6,
    color: "#fff",
  },

  cardPrimary: {
    backgroundColor: "#1BC5BD",
  },

  cardSuccess: {
    backgroundColor: "#4CAF50",
  },

  cardDanger: {
    backgroundColor: "#F44336",
  },

  cardInfo: {
    backgroundColor: "#2196F3",
  },

  footer: {
    marginTop: 30,
    alignItems: "center",
  },

  footerText: {
    fontSize: 14,
    color: "#666",
  },
});
