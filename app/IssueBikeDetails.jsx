import { router, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  Image,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useBikes } from "../context/BikeContext";
import { loadIssues } from "../services/storage";

export default function IssueBikeDetails() {
  const { bikeId } = useLocalSearchParams();
  const { bikes, updateBikeStatus } = useBikes();
  const [bikeIssues, setBikeIssues] = useState(null);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  useEffect(() => {
    async function getIssues() {
      const savedIssues = await loadIssues();
      const issue = savedIssues.find((item) => item.bikeId === bikeId);
      setBikeIssues(issue);
    }
    getIssues();
  }, [bikeId]);

  const bike = bikes.find((item) => item.id === bikeId);

  if (!bike) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Bike not found</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={["bottom"]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Photo Modal */}
        <Modal
          visible={selectedPhoto !== null}
          transparent
          animationType="fade"
          onRequestClose={() => setSelectedPhoto(null)}
        >
          <Pressable
            style={styles.modalBackground}
            onPress={() => setSelectedPhoto(null)}
          >
            <Pressable
              onPress={(event) => event.stopPropagation()}
              style={styles.modalImageContainer}
            >
              <Image
                source={{ uri: selectedPhoto }}
                style={styles.modalImage}
                resizeMode="contain"
              />
            </Pressable>
          </Pressable>
        </Modal>

        {/* Header */}
        <Text style={styles.title}>Bike Details</Text>

        {/* Bike Information */}
        <View style={styles.bikeCard}>
          <View style={styles.bikeInfo}>
            <Text style={styles.bikeNumber}>{bike.bikeNumber}</Text>
            <Text style={styles.model}>{bike.model}</Text>
          </View>

          <View style={styles.details}>
            <View style={styles.detailRow}>
              <Text style={styles.label}>Registration</Text>
              <Text style={styles.value}>{bike.registrationNumber}</Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.label}>Status</Text>
              <View style={styles.statusBadge}>
                <Text style={styles.statusText}>{bike.status}</Text>
              </View>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.label}>Odometer</Text>
              <Text style={styles.value}>{bike.odometer} km</Text>
            </View>
          </View>
        </View>

        {/* Issues */}
        {bikeIssues && (
          <View style={styles.issueSection}>
            <Text style={styles.sectionTitle}>Reported Issues</Text>

            {/* High Risk */}
            {bikeIssues.risk?.High && (
              <View style={styles.riskSection}>
                <View style={styles.riskHeaderRow}>
                  <Text style={[styles.riskTitle, styles.highText]}>
                    High Risk
                  </Text>
                  <Text style={styles.badgeHigh}>
                    {bikeIssues.risk.High.length} Issues
                  </Text>
                </View>

                <View style={[styles.table, styles.highTable]}>
                  <View style={styles.tableHeader}>
                    <Text style={[styles.tableHeaderCell, styles.issueColumn]}>
                      Issue
                    </Text>
                    <Text style={[styles.tableHeaderCell, styles.photoColumnHeader]}>
                      Photo
                    </Text>
                  </View>

                  {bikeIssues.risk.High.map((issue, index) => (
                    <View
                      key={index}
                      style={[
                        styles.tableRow,
                        index === bikeIssues.risk.High.length - 1 &&
                          styles.lastTableRow,
                      ]}
                    >
                      <View style={styles.issueColumn}>
                        <Text style={styles.issueCategory}>{issue.category}</Text>
                      </View>
                      <View style={styles.photoColumn}>
                        {issue.photo ? (
                          <Pressable
                            onPress={() => setSelectedPhoto(issue.photo)}
                            style={styles.photoPressable}
                          >
                            <Image
                              source={{ uri: issue.photo }}
                              style={styles.issueThumbnail}
                            />
                          </Pressable>
                        ) : (
                          <Text style={styles.noPhotoText}>No photo</Text>
                        )}
                      </View>
                    </View>
                  ))}
                </View>
              </View>
            )}

            {/* Moderate Risk */}
            {bikeIssues.risk?.Moderate && (
              <View style={styles.riskSection}>
                <View style={styles.riskHeaderRow}>
                  <Text style={[styles.riskTitle, styles.moderateText]}>
                    Moderate Risk
                  </Text>
                  <Text style={styles.badgeModerate}>
                    {bikeIssues.risk.Moderate.length} Issues
                  </Text>
                </View>

                <View style={[styles.table, styles.moderateTable]}>
                  <View style={styles.tableHeader}>
                    <Text style={[styles.tableHeaderCell, styles.issueColumn]}>
                      Issue
                    </Text>
                    <Text style={[styles.tableHeaderCell, styles.photoColumnHeader]}>
                      Photo
                    </Text>
                  </View>

                  {bikeIssues.risk.Moderate.map((issue, index) => (
                    <View
                      key={index}
                      style={[
                        styles.tableRow,
                        index === bikeIssues.risk.Moderate.length - 1 &&
                          styles.lastTableRow,
                      ]}
                    >
                      <View style={styles.issueColumn}>
                        <Text style={styles.issueCategory}>{issue.category}</Text>
                      </View>
                      <View style={styles.photoColumn}>
                        {issue.photo ? (
                          <Pressable
                            onPress={() => setSelectedPhoto(issue.photo)}
                            style={styles.photoPressable}
                          >
                            <Image
                              source={{ uri: issue.photo }}
                              style={styles.issueThumbnail}
                            />
                          </Pressable>
                        ) : (
                          <Text style={styles.noPhotoText}>No photo</Text>
                        )}
                      </View>
                    </View>
                  ))}
                </View>
              </View>
            )}

            {/* Low Risk */}
            {bikeIssues.risk?.Low && (
              <View style={styles.riskSection}>
                <View style={styles.riskHeaderRow}>
                  <Text style={[styles.riskTitle, styles.lowText]}>
                    Low Risk
                  </Text>
                  <Text style={styles.badgeLow}>
                    {bikeIssues.risk.Low.length} Issues
                  </Text>
                </View>

                <View style={[styles.table, styles.lowTable]}>
                  <View style={styles.tableHeader}>
                    <Text style={[styles.tableHeaderCell, styles.issueColumn]}>
                      Issue
                    </Text>
                    <Text style={[styles.tableHeaderCell, styles.photoColumnHeader]}>
                      Photo
                    </Text>
                  </View>

                  {bikeIssues.risk.Low.map((issue, index) => (
                    <View
                      key={index}
                      style={[
                        styles.tableRow,
                        index === bikeIssues.risk.Low.length - 1 &&
                          styles.lastTableRow,
                      ]}
                    >
                      <View style={styles.issueColumn}>
                        <Text style={styles.issueCategory}>{issue.category}</Text>
                      </View>
                      <View style={styles.photoColumn}>
                        {issue.photo ? (
                          <Pressable
                            onPress={() => setSelectedPhoto(issue.photo)}
                            style={styles.photoPressable}
                          >
                            <Image
                              source={{ uri: issue.photo }}
                              style={styles.issueThumbnail}
                            />
                          </Pressable>
                        ) : (
                          <Text style={styles.noPhotoText}>No photo</Text>
                        )}
                      </View>
                    </View>
                  ))}
                </View>
              </View>
            )}
          </View>
        )}

        {/* Move to Maintenance */}
        <Pressable
          style={({ pressed }) => [
            styles.maintenanceButton,
            pressed && styles.maintenanceButtonPressed,
          ]}
          onPress={() => {
            updateBikeStatus(bike.id, "Maintenance");
            router.back();
          }}
        >
          <Text style={styles.buttonText}>Move to Maintenance</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },

  content: {
    padding: 20,
    paddingBottom: 36,
  },

  title: {
    fontSize: 24,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 18,
    letterSpacing: -0.5,
  },

  bikeCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 18,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },

  bikeInfo: {
    marginBottom: 15,
  },

  bikeNumber: {
    fontSize: 22,
    fontWeight: "800",
    color: "#111827",
  },

  model: {
    fontSize: 15,
    color: "#6B7280",
    marginTop: 3,
    fontWeight: "500",
  },

  details: {
    borderTopWidth: 1,
    borderTopColor: "#F3F4F6",
    paddingTop: 4,
  },

  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
  },

  label: {
    fontSize: 14,
    color: "#6B7280",
    fontWeight: "500",
  },

  value: {
    fontSize: 14,
    fontWeight: "600",
    color: "#111827",
  },

  statusBadge: {
    backgroundColor: "#FEF3C7",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#FCD34D",
  },

  statusText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#B45309",
  },

  issueSection: {
    marginBottom: 24,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
    marginBottom: 16,
  },

  riskSection: {
    marginBottom: 20,
  },

  riskHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },

  riskTitle: {
    fontSize: 16,
    fontWeight: "700",
  },

  highText: {
    color: "#DC2626",
  },

  moderateText: {
    color: "#D97706",
  },

  lowText: {
    color: "#0284C7",
  },

  badgeHigh: {
    fontSize: 12,
    fontWeight: "600",
    color: "#DC2626",
    backgroundColor: "#FEE2E2",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
  },

  badgeModerate: {
    fontSize: 12,
    fontWeight: "600",
    color: "#B45309",
    backgroundColor: "#FEF3C7",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
  },

  badgeLow: {
    fontSize: 12,
    fontWeight: "600",
    color: "#0284C7",
    backgroundColor: "#E0F2FE",
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 12,
  },

  /* Table Layout Styles */
  table: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#E5E7EB",
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 1,
  },

  highTable: {
    borderColor: "#FCA5A5",
  },

  moderateTable: {
    borderColor: "#FCD34D",
  },

  lowTable: {
    borderColor: "#7DD3FC",
  },

  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#F9FAFB",
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
    paddingVertical: 10,
    paddingHorizontal: 14,
    alignItems: "center",
  },

  tableHeaderCell: {
    fontSize: 12,
    fontWeight: "700",
    color: "#6B7280",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },

  tableRow: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
    paddingVertical: 10,
    paddingHorizontal: 14,
    minHeight: 52,
  },

  lastTableRow: {
    borderBottomWidth: 0,
  },

  issueColumn: {
    flex: 1,
    justifyContent: "center",
    paddingRight: 10,
  },

  photoColumnHeader: {
    width: 80,
    textAlign: "right",
  },

  photoColumn: {
    width: 80,
    alignItems: "flex-end",
    justifyContent: "center",
  },

  issueCategory: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1F2937",
  },

  photoPressable: {
    borderRadius: 8,
    overflow: "hidden",
  },

  issueThumbnail: {
    width: 44,
    height: 44,
    borderRadius: 8,
    backgroundColor: "#F3F4F6",
  },

  noPhotoText: {
    fontSize: 13,
    color: "#9CA3AF",
    fontStyle: "italic",
  },

  maintenanceButton: {
    backgroundColor: "#111827",
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },

  maintenanceButtonPressed: {
    opacity: 0.85,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },

  modalBackground: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.85)",
    justifyContent: "center",
    alignItems: "center",
  },

  modalImageContainer: {
    width: "90%",
    height: "70%",
    borderRadius: 12,
    overflow: "hidden",
  },

  modalImage: {
    width: "100%",
    height: "100%",
  },

  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F9FAFB",
    padding: 24,
  },

  errorText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#4B5563",
  },
});
