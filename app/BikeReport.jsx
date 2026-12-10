import { useBikes } from "@/context/BikeContext";
import { useLocalSearchParams } from "expo-router";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function BikeReport() {
  const { bikeId } = useLocalSearchParams();
  const { bikes } = useBikes();

  // Find selected bike
  const bike = bikes?.find((item) => item?.id === bikeId);

  // Error handling
  if (!bike) {
    return (
      <SafeAreaView style={styles.container}>
        <Text style={styles.error}>Bike not found</Text>
      </SafeAreaView>
    );
  }

  // Get all maintenance history
  const maintenanceHistory = bike.maintenanceHistory || [];

  // Separate history into two columns
  const issueToMaintenance = maintenanceHistory.filter(
    (item) => item.from === "Issue" && item.to === "Maintenance",
  );

  const maintenanceToReady = maintenanceHistory.filter(
    (item) => item.from === "Maintenance" && item.to === "Ready",
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Bike Report</Text>

        {/* Bike Image */}
        <Image
          source={require("@/assets/images/bikes/classic350.png")}
          style={styles.bikeImage}
          resizeMode="contain"
        />

        {/* Bike Details */}
        <View style={styles.bikeInfo}>
          <Text style={styles.bikeNumber}>{bike.bikeNumber}</Text>
          <Text style={styles.model}>{bike.model}</Text>
        </View>

        {/* Basic Details */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Basic Details</Text>

          <View style={styles.detailRow}>
            <Text style={styles.label}>Registration</Text>
            <Text style={styles.value}>{bike.registrationNumber}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.label}>Status</Text>
            <Text style={styles.value}>{bike.status}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text style={styles.label}>Odometer</Text>
            <Text style={styles.value}>{bike.odometer} km</Text>
          </View>
        </View>

        {/* Maintenance History */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Maintenance History</Text>

          {maintenanceHistory.length > 0 ? (
            <View style={styles.historyRow}>
              {/* Issue → Maintenance */}
              <View style={styles.historyColumn}>
                <Text style={styles.columnTitle}>Issue → Maintenance</Text>

                {issueToMaintenance.map((history, index) => (
                  <View key={index} style={styles.historyCard}>
                    <Text style={styles.date}>
                      {new Date(history.date).toLocaleDateString()}
                    </Text>
                  </View>
                ))}

                {issueToMaintenance.length === 0 && (
                  <Text style={styles.noData}>No records</Text>
                )}
              </View>

              {/* Maintenance → Ready */}
              <View style={styles.historyColumn}>
                <Text style={styles.columnTitle}>Maintenance → Ready</Text>

                {maintenanceToReady.map((history, index) => (
                  <View key={index} style={styles.historyCard}>
                    <Text style={styles.date}>
                      {new Date(history.date).toLocaleDateString()}
                    </Text>
                  </View>
                ))}

                {maintenanceToReady.length === 0 && (
                  <Text style={styles.noData}>No records</Text>
                )}
              </View>
            </View>
          ) : (
            <Text style={styles.noData}>No maintenance history</Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    margin: 20,
  },

  bikeImage: {
    width: "100%",
    height: 220,
  },

  bikeInfo: {
    marginHorizontal: 20,
    marginTop: 10,
    marginBottom: 25,
  },

  bikeNumber: {
    fontSize: 22,
    fontWeight: "bold",
  },

  model: {
    fontSize: 16,
    color: "#666",
    marginTop: 5,
  },

  section: {
    marginHorizontal: 20,
    marginBottom: 25,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
  },

  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },

  label: {
    fontSize: 15,
    color: "#666",
  },

  value: {
    fontSize: 15,
    fontWeight: "600",
  },

  historyRow: {
    flexDirection: "row",
    gap: 10,
  },

  historyColumn: {
    flex: 1,
  },

  columnTitle: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 10,
  },

  historyCard: {
    padding: 15,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    marginBottom: 10,
  },

  date: {
    fontSize: 13,
    color: "#666",
  },

  noData: {
    fontSize: 13,
    color: "#999",
    marginTop: 8,
  },

  error: {
    fontSize: 18,
    textAlign: "center",
    marginTop: 50,
  },
});
