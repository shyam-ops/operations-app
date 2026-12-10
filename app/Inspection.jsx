import Checkbox from "@/Components/Checkbox";
import { useBikes } from "@/context/BikeContext";
import {
    highRiskChecks,
    lowRiskChecks,
    moderateRiskChecks,
} from "@/data/inspection";
import {
    loadInspections,
    loadIssues,
    saveInspections,
    saveIssues,
} from "@/services/storage";
import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
    ActivityIndicator,
    Alert,
    Image,
    Modal,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const bikeImg = require("@/assets/images/bikes/classic350.png");

export default function Inspection() {
  // States
  const [inspectionResults, setInspectionResults] = useState({});
  const { bikes, updateBikeStatus } = useBikes();
  const { id } = useLocalSearchParams();
  const bike = bikes.find((item) => item?.id?.toString() === id);
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  //   new array of all issue
  const allChecks = [
    ...highRiskChecks,
    ...moderateRiskChecks,
    ...lowRiskChecks,
  ];

  //   Checking whether every element is selected or not
  const allChecked = allChecks.every((check) => {
    return inspectionResults[check];
  });

  //   To update the result in state
  const handleResultChange = (issue, result) => {
    setInspectionResults((current) => ({
      ...current,
      [issue]: {
        ...current[issue],
        result: result,
        photo: current[issue]?.photo || null,
      },
    }));
  };

  function handleSelectAll(checks, result) {
    setInspectionResults((current) => {
      const updated = { ...current };
      checks.forEach((check) => {
        updated[check] = {
          ...current[check],
          result: result,
          photo: current[check]?.photo || null,
        };
      });
      return updated;
    });
  }

  const handlePhotoChange = (issue, uri) => {
    setInspectionResults((current) => ({
      ...current,
      [issue]: {
        ...current[issue],
        photo: uri,
      },
    }));
  };

  const getStatusStyle = (status) => {
    switch (status) {
      case "Ready":
        return { bg: "#DCFCE7", text: "#15803D", border: "#86EFAC" };
      case "Issue":
        return { bg: "#FEF3C7", text: "#B45309", border: "#FCD34D" };
      case "Maintenance":
        return { bg: "#FEE2E2", text: "#DC2626", border: "#FCA5A5" };
      default:
        return { bg: "#E5E7EB", text: "#374151", border: "#9CA3AF" };
    }
  };
  const statusStyle = getStatusStyle(bike?.status);

  //   SUBMIT BUTTON FUNCTION
  async function handleSubmit() {
    if (!bike) {
      Alert.alert("Error", "Bike not found");
      return;
    }

    if (allChecked === false) {
      Alert.alert("Error", "Please complete all the checks");
      return;
    }
    setIsSubmitting(true);
    try {
      // Get existing inspection history
      const existingInspections = await loadInspections();

      // Check whether this inspection found any problems
      const hasProblem = Object.values(inspectionResults).some(
        (item) => item.result === "Problem",
      );

      // Update bike status
      const finalStatus = hasProblem ? "Issue" : "Ready";

      const today = new Date().toISOString().split("T")[0];
      await updateBikeStatus(id, finalStatus, {
        lastInspection: today,
      });
      // CREATE RISK DATA FOR THIS BIKE
      const risk = {
        High: [],
        Moderate: [],
        Low: [],
      };

      // High-risk problems
      highRiskChecks.forEach((check) => {
        const item = inspectionResults[check];

        if (item?.result === "Problem") {
          risk.High.push({
            category: check,
            photo: item.photo,
          });
        }
      });

      // Moderate-risk problems
      moderateRiskChecks.forEach((check) => {
        const item = inspectionResults[check];

        if (item?.result === "Problem") {
          risk.Moderate.push({
            category: check,
            photo: item.photo,
          });
        }
      });

      // Low-risk problems
      lowRiskChecks.forEach((check) => {
        const item = inspectionResults[check];

        if (item?.result === "Problem") {
          risk.Low.push({
            category: check,
            photo: item.photo,
          });
        }
      });

      // ONE ISSUE OBJECT FOR ONE BIKE

      const issueData = {
        bikeId: id,
        bikeNumber: bike.bikeNumber,
        risk: risk,
      };

      // CREATE INSPECTION HISTORY
      const high = {};

      highRiskChecks.forEach((check) => {
        high[check] = inspectionResults[check];
      });

      const moderate = {};
      moderateRiskChecks.forEach((check) => {
        moderate[check] = inspectionResults[check];
      });

      const low = {};
      lowRiskChecks.forEach((check) => {
        low[check] = inspectionResults[check];
      });

      const inspection = {
        id: `inspection-${Date.now()}`,
        bikeId: id,
        date: new Date().toISOString(),

        high,
        moderate,
        low,

        result: finalStatus,
      };

      // Save inspection history
      existingInspections.push(inspection);

      await saveInspections(existingInspections);

      // SAVE ISSUE DATA

      const existingIssues = await loadIssues();

      const allIssues = [...existingIssues, issueData];

      await saveIssues(allIssues);

      console.log("Saved issue data:", allIssues);
      router.back();
    } catch (error) {
      console.log("Submit error:", error);
      Alert.alert("Error", "Failed to submit inspection");
      setIsSubmitting(false);
    }
    console.log("Inspection is ", inspectionResults);
  }

  return (
    <SafeAreaView style={styles.container} edges={["bottom"]}>
      <Modal
        visible={selectedPhoto !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setSelectedPhoto(null)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setSelectedPhoto(null)}
        >
          <TouchableOpacity
            activeOpacity={1}
            onPress={() => {}}
            style={styles.imageWindow}
          >
            <Image
              source={{ uri: selectedPhoto }}
              style={styles.largeImage}
              resizeMode="contain"
            />

            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setSelectedPhoto(null)}
            >
              <Ionicons name="close" size={24} color="#FFFFFF" />
            </TouchableOpacity>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Bike Details Header Card */}
        <View style={styles.headerCard}>
          <Image
            style={styles.bikeImg}
            source={bike?.image || bikeImg}
            resizeMode="cover"
          />

          <View style={styles.headerInfo}>
            <View style={styles.titleRow}>
              <Text style={styles.bikeNumber}>{bike?.bikeNumber || "N/A"}</Text>
              {bike?.status && (
                <View
                  style={[
                    styles.statusBadge,
                    {
                      backgroundColor: statusStyle.bg,
                      borderColor: statusStyle.border,
                    },
                  ]}
                >
                  <Text
                    style={[styles.statusText, { color: statusStyle.text }]}
                  >
                    {bike.status}
                  </Text>
                </View>
              )}
            </View>

            <Text style={styles.modelText}>{bike?.model}</Text>
            <Text style={styles.regText}>
              Registration: {bike?.registrationNumber}
            </Text>
          </View>
        </View>

        {/* High Risk Section */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <View
              style={[styles.sectionIconBg, { backgroundColor: "#FEF3C7" }]}
            >
              <Ionicons name="warning-outline" size={18} color="#D97706" />
            </View>

            <Text style={styles.sectionTitle}>High Risk</Text>
          </View>

          <View style={styles.selectAllContainer}>
            <TouchableOpacity
              style={styles.selectAllButton}
              onPress={() => handleSelectAll(highRiskChecks, "Good")}
            >
              <Text style={styles.selectAllText}>All Good</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.selectAllButton}
              onPress={() => handleSelectAll(highRiskChecks, "Problem")}
            >
              <Text style={styles.selectAllText}>All Problem</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.checkboxGroup}>
            <Checkbox
              issue={"Brake"}
              result={inspectionResults["Brake"]?.result || ""}
              onResultChange={handleResultChange}
              onPhotoChange={handlePhotoChange}
              onPhotoPress={(uri) => setSelectedPhoto(uri)}
            />
            <Checkbox
              issue={"Tyre"}
              result={inspectionResults["Tyre"]?.result || ""}
              onResultChange={handleResultChange}
              onPhotoChange={handlePhotoChange}
              onPhotoPress={(uri) => setSelectedPhoto(uri)}
            />
            <Checkbox
              issue={"Engine"}
              result={inspectionResults["Engine"]?.result || ""}
              onResultChange={handleResultChange}
              onPhotoChange={handlePhotoChange}
              onPhotoPress={(uri) => setSelectedPhoto(uri)}
            />
            <Checkbox
              issue={"Battery"}
              result={inspectionResults["Battery"]?.result || ""}
              onResultChange={handleResultChange}
              onPhotoChange={handlePhotoChange}
              onPhotoPress={(uri) => setSelectedPhoto(uri)}
            />
            <Checkbox
              issue={"Head-Lights"}
              result={inspectionResults["Head-Lights"]?.result || ""}
              onResultChange={handleResultChange}
              onPhotoChange={handlePhotoChange}
              onPhotoPress={(uri) => setSelectedPhoto(uri)}
            />
            <Checkbox
              issue={"Chain"}
              result={inspectionResults["Chain"]?.result || ""}
              onResultChange={handleResultChange}
              onPhotoChange={handlePhotoChange}
              onPhotoPress={(uri) => setSelectedPhoto(uri)}
            />
          </View>
        </View>

        {/* Moderate Risk Section */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <View
              style={[styles.sectionIconBg, { backgroundColor: "#FEF3C7" }]}
            >
              <Ionicons name="warning-outline" size={18} color="#D97706" />
            </View>

            <Text style={styles.sectionTitle}>Moderate Risk</Text>
          </View>

          <View style={styles.selectAllContainer}>
            <TouchableOpacity
              style={styles.selectAllButton}
              onPress={() => handleSelectAll(moderateRiskChecks, "Good")}
            >
              <Text style={styles.selectAllText}>All Good</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.selectAllButton}
              onPress={() => handleSelectAll(moderateRiskChecks, "Problem")}
            >
              <Text style={styles.selectAllText}>All Problem</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.checkboxGroup}>
            <Checkbox
              issue={"Indicators"}
              result={inspectionResults["Indicators"]?.result || ""}
              onResultChange={handleResultChange}
              onPhotoChange={handlePhotoChange}
              onPhotoPress={(uri) => setSelectedPhoto(uri)}
            />
            <Checkbox
              issue={"Horn"}
              result={inspectionResults["Horn"]?.result || ""}
              onResultChange={handleResultChange}
              onPhotoChange={handlePhotoChange}
              onPhotoPress={(uri) => setSelectedPhoto(uri)}
            />
            <Checkbox
              issue={"Suspensions"}
              result={inspectionResults["Suspensions"]?.result || ""}
              onResultChange={handleResultChange}
              onPhotoChange={handlePhotoChange}
              onPhotoPress={(uri) => setSelectedPhoto(uri)}
            />
            <Checkbox
              issue={"Fuel Systems"}
              result={inspectionResults["Fuel Systems"]?.result || ""}
              onResultChange={handleResultChange}
              onPhotoChange={handlePhotoChange}
              onPhotoPress={(uri) => setSelectedPhoto(uri)}
            />
          </View>
        </View>

        {/* Low Risk Section */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <View
              style={[styles.sectionIconBg, { backgroundColor: "#FEF3C7" }]}
            >
              <Ionicons name="warning-outline" size={18} color="#D97706" />
            </View>

            <Text style={styles.sectionTitle}>Low Risk</Text>
          </View>

          <View style={styles.selectAllContainer}>
            <TouchableOpacity
              style={styles.selectAllButton}
              onPress={() => handleSelectAll(lowRiskChecks, "Good")}
            >
              <Text style={styles.selectAllText}>All Good</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.selectAllButton}
              onPress={() => handleSelectAll(lowRiskChecks, "Problem")}
            >
              <Text style={styles.selectAllText}>All Problem</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.checkboxGroup}>
            <Checkbox
              issue={"Scratches"}
              result={inspectionResults["Scratches"]?.result || ""}
              onResultChange={handleResultChange}
              onPhotoChange={handlePhotoChange}
              onPhotoPress={(uri) => setSelectedPhoto(uri)}
            />
            <Checkbox
              issue={"Mirrors"}
              result={inspectionResults["Mirrors"]?.result || ""}
              onResultChange={handleResultChange}
              onPhotoChange={handlePhotoChange}
              onPhotoPress={(uri) => setSelectedPhoto(uri)}
            />
            <Checkbox
              issue={"Seat"}
              result={inspectionResults["Seat"]?.result || ""}
              onResultChange={handleResultChange}
              onPhotoChange={handlePhotoChange}
              onPhotoPress={(uri) => setSelectedPhoto(uri)}
            />
            <Checkbox
              issue={"Mudguard"}
              result={inspectionResults["Mudguard"]?.result || ""}
              onResultChange={handleResultChange}
              onPhotoChange={handlePhotoChange}
              onPhotoPress={(uri) => setSelectedPhoto(uri)}
            />
            <Checkbox
              issue={"Numberplate"}
              result={inspectionResults["Numberplate"]?.result || ""}
              onResultChange={handleResultChange}
              onPhotoChange={handlePhotoChange}
              onPhotoPress={(uri) => setSelectedPhoto(uri)}
            />
          </View>
        </View>
        <TouchableOpacity
          style={styles.submitButton}
          onPress={handleSubmit}
          disabled={isSubmitting}
        >
          <Text style={styles.submitButtonText}>Submit Inspection</Text>
        </TouchableOpacity>
      </ScrollView>
      {isSubmitting && (
        <View style={styles.loadingOverlay}>
          <ActivityIndicator size="large" color="#FFFFFF" />
          <Text style={styles.loadingText}>Submitting inspection...</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  headerCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 14,
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#E5E7EB",

    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  bikeImg: {
    width: "100%",
    height: 160,
    borderRadius: 12,
    marginBottom: 12,
  },
  headerInfo: {
    paddingHorizontal: 2,
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  bikeNumber: {
    fontSize: 20,
    fontWeight: "800",
    color: "#111827",
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "700",
  },
  modelText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#4B5563",
    marginBottom: 2,
  },
  regText: {
    fontSize: 12,
    color: "#6B7280",
  },
  sectionCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",

    elevation: 1,
    shadowColor: "#000",
    shadowOpacity: 0.03,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 1 },
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 14,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  sectionIconBg: {
    width: 32,
    height: 32,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
  },
  checkboxGroup: {
    gap: 12,
  },
  submitButton: {
    backgroundColor: "#4F46E5",
    marginHorizontal: 20,
    marginTop: 20,
    marginBottom: 30,
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",
  },

  submitButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.8)",
    justifyContent: "center",
    alignItems: "center",
  },

  imageWindow: {
    width: "90%",
    height: "70%",
    backgroundColor: "#111827",
    borderRadius: 16,
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
  },

  largeImage: {
    width: "100%",
    height: "100%",
  },

  closeButton: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(0,0,0,0.6)",
    justifyContent: "center",
    alignItems: "center",
  },
  loadingOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    justifyContent: "center",
    alignItems: "center",
  },

  loadingText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
    marginTop: 12,
  },
  selectAllContainer: {
    flexDirection: "row",
    gap: 10,
    marginBottom: 12,
  },

  selectAllButton: {
    flex: 1,
    paddingVertical: 10,
    borderWidth: 1,
    borderRadius: 8,
    alignItems: "center",
  },

  selectAllText: {
    fontSize: 13,
    fontWeight: "600",
  },
});
