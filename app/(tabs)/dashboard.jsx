import Cards from "@/Components/Cards";
import { useBikes } from "@/context/BikeContext";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useMemo } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Dashboard() {
  const { bikes } = useBikes();
  // Calculate dynamic stats from bikes data
  const stats = useMemo(() => {
    const total = bikes?.length;
    const ready = bikes.filter((b) => b?.status === "Ready").length;
    const issues = bikes.filter((b) => b?.status === "Issue").length;
    const maintenance = bikes.filter((b) => b?.status === "Maintenance").length;

    const readyPercent = total > 0 ? Math.round((ready / total) * 100) : 0;
    const issuePercent = total > 0 ? Math.round((issues / total) * 100) : 0;
    const maintPercent =
      total > 0 ? Math.round((maintenance / total) * 100) : 0;

    return {
      total,
      ready,
      issues,
      maintenance,
      readyPercent,
      issuePercent,
      maintPercent,
    };
  }, [bikes]);

  // Filter bikes requiring attention (Issue or Maintenance status)
  const attentionBikes = useMemo(() => {
    return (
      bikes?.filter(
        (b) => b?.status === "Issue" || b?.status === "Maintenance",
      ) ?? []
    );
  }, [bikes]);

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header Hero Banner */}
        <View style={styles.heroCard}>
          <View style={styles.heroHeader}>
            <View style={styles.liveBadge}>
              <View style={styles.liveDot} />
              <Text style={styles.liveBadgeText}>Fleet Live</Text>
            </View>
            <TouchableOpacity
              style={styles.notificationBtn}
              onPress={() => router.push("/(tabs)/bikes")}
            >
              <Ionicons name="search-outline" size={20} color="#FFFFFF" />
            </TouchableOpacity>
          </View>

          <Text style={styles.heroTitle}>Operations Dashboard</Text>
          <Text style={styles.heroSubtitle}>
            Real-time fleet monitoring and service overview
          </Text>

          {/* Fleet Readiness Health Bar */}
        </View>

        {/* Fleet KPI Summary Cards */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Fleet Summary</Text>
            <TouchableOpacity onPress={() => router.push("/(tabs)/bikes")}>
              <Text style={styles.seeAllText}>View All Fleet →</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.kpiGrid}>
            <Cards
              title="Total Bikes"
              value={stats.total.toString()}
              icon="bicycle-outline"
              iconColor="#4F46E5"
              bgColor="#EEF2FF"
              percentage="100%"
            />
            <Cards
              title="Ready State"
              value={stats.ready.toString()}
              icon="checkmark-circle-outline"
              iconColor="#16A34A"
              bgColor="#DCFCE7"
              percentage={`${stats.readyPercent}%`}
            />
            <Cards
              title="Issue Reported"
              value={stats.issues.toString()}
              icon="warning-outline"
              iconColor="#D97706"
              bgColor="#FEF3C7"
              percentage={`${stats.issuePercent}%`}
            />
            <Cards
              title="Maintenance"
              value={stats.maintenance.toString()}
              icon="build-outline"
              iconColor="#DC2626"
              bgColor="#FEE2E2"
              percentage={`${stats.maintPercent}%`}
            />
          </View>
        </View>

        {/* Quick Operations Shortcuts */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Operations</Text>
          <View style={styles.shortcutsRow}>
            <TouchableOpacity
              style={styles.shortcutCard}
              onPress={() => router.push("/(tabs)/bikes")}
              activeOpacity={0.7}
            >
              <View
                style={[styles.shortcutIconBg, { backgroundColor: "#EEF2FF" }]}
              >
                <Ionicons name="bicycle" size={22} color="#4F46E5" />
              </View>
              <Text style={styles.shortcutTitle}>Fleet List</Text>
              <Text style={styles.shortcutSubtitle}>Search & filter</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.shortcutCard}
              onPress={() => router.push("/(tabs)/issues")}
              activeOpacity={0.7}
            >
              <View
                style={[styles.shortcutIconBg, { backgroundColor: "#FEF3C7" }]}
              >
                <Ionicons name="warning" size={22} color="#D97706" />
              </View>
              <Text style={styles.shortcutTitle}>Issues</Text>
              <Text style={styles.shortcutSubtitle}>Log & resolve</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.shortcutCard}
              onPress={() => router.push("/(tabs)/reports")}
              activeOpacity={0.7}
            >
              <View
                style={[styles.shortcutIconBg, { backgroundColor: "#F3E8FF" }]}
              >
                <Ionicons name="bar-chart" size={22} color="#9333EA" />
              </View>
              <Text style={styles.shortcutTitle}>Reports</Text>
              <Text style={styles.shortcutSubtitle}>Fleet metrics</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Bikes Needing Attention Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Needs Attention</Text>
            <View style={styles.attentionCountBadge}>
              <Text style={styles.attentionCountText}>
                {attentionBikes.length} Pending
              </Text>
            </View>
          </View>

          {attentionBikes.slice(0, 4).map((item) => {
            const isIssue = item.status === "Issue";
            return (
              <Pressable
                key={item.id}
                style={styles.attentionCard}
                onPress={() =>
                  router.push({
                    pathname: "/BikeDetails",
                    params: { id: item.id },
                  })
                }
              >
                <Image
                  source={
                    item.image ||
                    require("@/assets/images/bikes/classic350.png")
                  }
                  style={styles.attentionThumb}
                />
                <View style={styles.attentionDetails}>
                  <View style={styles.attentionRow}>
                    <Text style={styles.attentionBikeNo}>
                      {item.bikeNumber}
                    </Text>
                    <View
                      style={[
                        styles.statusTag,
                        isIssue
                          ? {
                              backgroundColor: "#FEF3C7",
                              borderColor: "#FCD34D",
                            }
                          : {
                              backgroundColor: "#FEE2E2",
                              borderColor: "#FCA5A5",
                            },
                      ]}
                    >
                      <Text
                        style={[
                          styles.statusTagText,
                          isIssue ? { color: "#B45309" } : { color: "#DC2626" },
                        ]}
                      >
                        {item.status}
                      </Text>
                    </View>
                  </View>

                  <Text style={styles.attentionModel}>{item.model}</Text>
                  <Text style={styles.attentionSubinfo}>
                    Reg: {item.registrationNumber} • Last Insp:{" "}
                    {item.lastInspection}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
              </Pressable>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 36,
  },

  /* Hero Banner */
  heroCard: {
    backgroundColor: "#0F172A",
    borderRadius: 24,
    padding: 20,
    marginBottom: 20,

    elevation: 4,
    shadowColor: "#0F172A",
    shadowOpacity: 0.15,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
  },
  heroHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  liveBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(34, 197, 94, 0.15)",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(34, 197, 94, 0.3)",
    gap: 6,
  },
  liveDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#22C55E",
  },
  liveBadgeText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#4ADE80",
  },
  notificationBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    alignItems: "center",
    justifyContent: "center",
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  heroSubtitle: {
    fontSize: 13,
    color: "#94A3B8",
    marginBottom: 18,
  },
  healthSection: {
    backgroundColor: "rgba(255, 255, 255, 0.06)",
    padding: 12,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.08)",
  },
  healthHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  healthTitle: {
    fontSize: 12,
    fontWeight: "600",
    color: "#CBD5E1",
  },
  healthValue: {
    fontSize: 12,
    fontWeight: "700",
    color: "#4ADE80",
  },
  progressBarBg: {
    height: 8,
    borderRadius: 4,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    flexDirection: "row",
    overflow: "hidden",
  },
  progressChunk: {
    height: "100%",
  },

  /* Sections */
  section: {
    marginBottom: 22,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#0F172A",
  },
  seeAllText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#4F46E5",
  },

  /* KPI Grid */
  kpiGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  /* Quick Shortcuts */
  shortcutsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },
  shortcutCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 14,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#F1F5F9",

    elevation: 2,
    shadowColor: "#0F172A",
    shadowOpacity: 0.04,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  shortcutIconBg: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  shortcutTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 2,
  },
  shortcutSubtitle: {
    fontSize: 11,
    color: "#64748B",
  },

  /* Attention Section */
  attentionCountBadge: {
    backgroundColor: "#FEF2F2",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#FECACA",
  },
  attentionCountText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#DC2626",
  },
  attentionCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#F1F5F9",

    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },
  attentionThumb: {
    width: 54,
    height: 54,
    borderRadius: 10,
    backgroundColor: "#F1F5F9",
    marginRight: 12,
  },
  attentionDetails: {
    flex: 1,
  },
  attentionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 2,
  },
  attentionBikeNo: {
    fontSize: 15,
    fontWeight: "700",
    color: "#0F172A",
  },
  statusTag: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    borderWidth: 1,
  },
  statusTagText: {
    fontSize: 11,
    fontWeight: "700",
  },
  attentionModel: {
    fontSize: 13,
    color: "#475569",
    marginBottom: 3,
  },
  attentionSubinfo: {
    fontSize: 11,
    color: "#94A3B8",
  },

  /* Alert Card */
  alertCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EFF6FF",
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: "#BFDBFE",
    gap: 12,
  },
  alertIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#DBEAFE",
    alignItems: "center",
    justifyContent: "center",
  },
  alertTextContainer: {
    flex: 1,
  },
  alertTitle: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1E40AF",
    marginBottom: 2,
  },
  alertSubtitle: {
    fontSize: 12,
    color: "#3B82F6",
    lineHeight: 16,
  },
});
