import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import {
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useBikes } from "../context/BikeContext";

export default function BikeDetails() {
  const { bikes, updateBikeStatus } = useBikes();
  const { id } = useLocalSearchParams();
  const bike = bikes.find((item) => item?.id?.toString() === id);

  function StartInspection(bikeId) {
    router.push({
      pathname: "/Inspection",
      params: {
        id: bikeId,
      },
    });
  }

  function MarkForMaintenance(bikeId) {
    updateBikeStatus(bikeId, "Maintenance");
    router.back();
  }

  function MarkReady(bikeId) {
    updateBikeStatus(bikeId, "Ready");
    router.back();
  }

  console.log(bike);
  // Bike not found
  if (!bike) {
    return (
      <SafeAreaView style={styles.notFoundContainer}>
        <Ionicons name="alert-circle-outline" size={64} color="#9CA3AF" />
        <Text style={styles.notFoundTitle}>Bike Not Found</Text>
        <Text style={styles.notFoundSub}>
          The requested bike details could not be found.
        </Text>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={20} color="#FFFFFF" />
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  const getStatusStyle = (status) => {
    switch (status) {
      case "Ready":
        return {
          bg: "#DCFCE7",
          text: "#15803D",
          border: "#86EFAC",
          icon: "checkmark-circle",
        };
      case "Issue":
        return {
          bg: "#FEF3C7",
          text: "#B45309",
          border: "#FDE68A",
          icon: "alert-circle",
        };
      case "Maintenance":
        return {
          bg: "#FEE2E2",
          text: "#B91C1C",
          border: "#FCA5A5",
          icon: "construct",
        };
      default:
        return {
          bg: "#F3F4F6",
          text: "#4B5563",
          border: "#E5E7EB",
          icon: "information-circle",
        };
    }
  };

  const statusStyle = getStatusStyle(bike.status);

  return (
    <SafeAreaView style={styles.container} edges={["bottom"]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Bike Image */}
        <View style={styles.imageCard}>
          <Image
            source={
              bike.image || require("@/assets/images/bikes/classic350.png")
            }
            style={styles.image}
            resizeMode="cover"
          />
          <View
            style={[
              styles.statusBadge,
              {
                backgroundColor: statusStyle.bg,
                borderColor: statusStyle.border,
              },
            ]}
          >
            <Ionicons
              name={statusStyle.icon}
              size={14}
              color={statusStyle.text}
            />
            <Text style={[styles.statusText, { color: statusStyle.text }]}>
              {bike.status}
            </Text>
          </View>
        </View>

        {/* Bike Details */}
        <View style={styles.titleSection}>
          <Text style={styles.bikeNumber}>{bike.bikeNumber}</Text>
          <Text style={styles.modelName}>{bike.model}</Text>
        </View>

        <View style={styles.gridContainer}>
          <View style={styles.gridCard}>
            <Ionicons name="speedometer-outline" size={22} color="#2563EB" />
            <Text style={styles.gridValue}>
              {bike.odometer?.toLocaleString() ?? "N/A"} km
            </Text>
            <Text style={styles.gridLabel}>Odometer</Text>
          </View>

          <View style={styles.gridCard}>
            <Ionicons name="card-outline" size={22} color="#059669" />
            <Text style={styles.gridValue}>{bike.registrationNumber}</Text>
            <Text style={styles.gridLabel}>Reg Number</Text>
          </View>
        </View>

        {/* Vehicle Details Card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Vehicle Information</Text>

          <View style={styles.infoRow}>
            <View style={styles.infoLabelGroup}>
              <View style={[styles.iconBox, { backgroundColor: "#EFF6FF" }]}>
                <Ionicons name="barcode-outline" size={18} color="#2563EB" />
              </View>
              <Text style={styles.infoLabel}>Registration</Text>
            </View>
            <Text style={styles.infoValue}>{bike.registrationNumber}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <View style={styles.infoLabelGroup}>
              <View style={[styles.iconBox, { backgroundColor: "#F0FDF4" }]}>
                <Ionicons
                  name="speedometer-outline"
                  size={18}
                  color="#16A34A"
                />
              </View>
              <Text style={styles.infoLabel}>Odometer</Text>
            </View>
            <Text style={styles.infoValue}>
              {bike.odometer?.toLocaleString() ?? "N/A"} km
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <View style={styles.infoLabelGroup}>
              <View style={[styles.iconBox, { backgroundColor: "#FEFCE8" }]}>
                <Ionicons
                  name="shield-checkmark-outline"
                  size={18}
                  color="#CA8A04"
                />
              </View>
              <Text style={styles.infoLabel}>Last Inspection</Text>
            </View>
            <Text style={styles.infoValue}>{bike.lastInspection || "N/A"}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <View style={styles.infoLabelGroup}>
              <View style={[styles.iconBox, { backgroundColor: "#F3E8FF" }]}>
                <Ionicons name="construct-outline" size={18} color="#9333EA" />
              </View>
              <Text style={styles.infoLabel}>Last Service Date</Text>
            </View>
            <Text style={styles.infoValue}>
              {bike.lastServiceDate || "N/A"}
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.infoRow}>
            <View style={styles.infoLabelGroup}>
              <View style={[styles.iconBox, { backgroundColor: "#FFF1F2" }]}>
                <Ionicons name="calendar-outline" size={18} color="#E11D48" />
              </View>
              <Text style={styles.infoLabel}>Next Service Date</Text>
            </View>
            <Text style={styles.infoValueHighlight}>
              {bike.nextServiceDate || "N/A"}
            </Text>
          </View>
        </View>

        {/* Action Buttons */}

        <View style={styles.actionSection}>
          {bike.status === "Ready" && (
            <TouchableOpacity
              style={styles.primaryBtn}
              activeOpacity={0.8}
              onPress={() => StartInspection(bike.id)}
            >
              <Text style={styles.primaryBtnText}>Start Inspection</Text>
            </TouchableOpacity>
          )}
          {bike.status === "Issue" && (
            <TouchableOpacity
              style={styles.primaryBtn}
              activeOpacity={0.8}
              onPress={() => MarkForMaintenance(bike.id)}
            >
              <Text style={styles.primaryBtnText}>Mark for maintenance</Text>
            </TouchableOpacity>
          )}
          {bike.status === "Maintenance" && (
            <TouchableOpacity
              style={styles.primaryBtn}
              activeOpacity={0.8}
              onPress={() => MarkReady(bike.id)}
            >
              <Text style={styles.primaryBtnText}>Mark as ready</Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "#FFFFFF",
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  headerIconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F3F4F6",
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111827",
  },
  scrollContent: {
    padding: 16,
  },
  imageCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 16,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
    marginBottom: 20,
  },
  image: {
    width: "100%",
    height: 200,
  },
  statusBadge: {
    position: "absolute",
    top: 14,
    right: 14,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
    gap: 4,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "700",
  },
  titleSection: {
    marginBottom: 20,
  },
  bikeNumber: {
    fontSize: 26,
    fontWeight: "800",
    color: "#111827",
    letterSpacing: -0.5,
  },
  modelName: {
    fontSize: 16,
    color: "#6B7280",
    marginTop: 4,
    fontWeight: "500",
  },
  gridContainer: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 20,
  },
  gridCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    alignItems: "flex-start",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  gridValue: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
    marginTop: 8,
  },
  gridLabel: {
    fontSize: 12,
    color: "#9CA3AF",
    marginTop: 2,
    fontWeight: "500",
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 8,
  },
  infoLabelGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  iconBox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  infoLabel: {
    fontSize: 14,
    color: "#4B5563",
    fontWeight: "500",
  },
  infoValue: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
  },
  infoValueHighlight: {
    fontSize: 14,
    fontWeight: "700",
    color: "#E11D48",
  },
  divider: {
    height: 1,
    backgroundColor: "#F3F4F6",
    marginVertical: 4,
  },
  actionSection: {
    gap: 12,
  },
  primaryBtn: {
    backgroundColor: "#111827",
    borderRadius: 14,
    paddingVertical: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  primaryBtnText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "700",
  },
  secondaryBtn: {
    backgroundColor: "#FEF2F2",
    borderRadius: 14,
    paddingVertical: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
    borderColor: "#FCA5A5",
  },
  secondaryBtnText: {
    color: "#DC2626",
    fontSize: 15,
    fontWeight: "700",
  },
  notFoundContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    padding: 24,
  },
  notFoundTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#374151",
    marginTop: 16,
  },
  notFoundSub: {
    fontSize: 14,
    color: "#6B7280",
    textAlign: "center",
    marginTop: 8,
    marginBottom: 24,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#111827",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    gap: 8,
  },
  backButtonText: {
    color: "#FFFFFF",
    fontWeight: "600",
    fontSize: 15,
  },
});
