import { useBikes } from "@/context/BikeContext";
import { router, useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import IssueBikeCard from "../../Components/IssuesBikeCard";
import IssueSearchBar from "../../Components/IssueSearchBar";
import { loadIssues } from "../../services/storage";

export default function Issues() {
  const [issues, setIssues] = useState([]);
  const { bikes } = useBikes();
  const [search, setSearch] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("All");
  // Use to get saved issues
  async function loadSavedIssues() {
    const savedIssues = await loadIssues();
    setIssues(savedIssues ?? []);
    console.log("Saved issues:", savedIssues);
  }

  // Display the issues when screen opens
  useFocusEffect(
    useCallback(() => {
      loadSavedIssues();
    }, []),
  );

  // Filter bikes on issue status
  const issueBikes = bikes?.filter((bike) => bike?.status === "Issue") ?? [];
  const filteredBikes = issueBikes?.filter((bike) =>
    bike?.bikeNumber?.toLowerCase()?.includes(search?.toLowerCase()),
  );
  const riskFilteredBikes = filteredBikes?.filter((bike) => {
    if (selectedFilter === "All") {
      return true;
    }
    const issue = issues?.find((item) => item?.bikeId === bike?.id) ?? [];
    if (!issue) {
      return false;
    }
    return issue?.risk?.[selectedFilter]?.length > 0;
  });

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.scrollContent}
    >
      {/* Search & Filter */}
      <View style={styles.searchRow}>
        <View style={styles.searchContainer}>
          <IssueSearchBar
            search={search}
            onSearchChange={setSearch}
            onFilterChange={setSelectedFilter}
          />
        </View>
      </View>

      {/* Active Filter Indicator */}
      {selectedFilter !== "All" && (
        <View style={styles.filterChipRow}>
          <Text style={styles.filterChipLabel}>Filter:</Text>
          <View style={styles.filterChip}>
            <Text style={styles.filterChipText}>{selectedFilter} Risk</Text>
          </View>
        </View>
      )}

      {/* Bike Issues List */}
      <View style={styles.listContainer}>
        {riskFilteredBikes.map((bike) => (
          <IssueBikeCard
            key={bike.id}
            bike={bike}
            onPress={(bike) =>
              router.push({
                pathname: "/IssueBikeDetails",
                params: {
                  bikeId: bike.id,
                },
              })
            }
          />
        ))}

        {/* Empty State */}
        {riskFilteredBikes.length === 0 && (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyTitle}>No Issues Found</Text>
            <Text style={styles.emptySubtitle}>
              {search
                ? `No reported issue bikes match "${search}".`
                : "There are currently no bikes matching the selected issue filter."}
            </Text>
          </View>
        )}
      </View>
    </ScrollView>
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
  searchRow: {
    marginBottom: 12,
  },
  searchContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
  },
  filterChipRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    gap: 6,
  },
  filterChipLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#6B7280",
  },
  filterChip: {
    backgroundColor: "#EEF2FF",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#C7D2FE",
  },
  filterChipText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#4F46E5",
  },
  listContainer: {
    gap: 10,
  },
  emptyContainer: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 32,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 16,
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#374151",
    marginBottom: 4,
  },
  emptySubtitle: {
    fontSize: 13,
    color: "#6B7280",
    textAlign: "center",
    lineHeight: 18,
  },
});
