import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import IssueFilters from "./IssueFilters";

export default function IssueSearchBar({
  search,
  onSearchChange,
  onFilterChange,
}) {
  const [filterModalVisible, setFilterModalVisible] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState("All");
  return (
    <View style={styles.container}>
      <Ionicons name="search-outline" size={20} color="#6B7280" />

      <TextInput
        style={styles.input}
        placeholder="Search bike number..."
        value={search}
        onChangeText={onSearchChange}
      />
      <Pressable
        onPress={() => setFilterModalVisible(true)}
        style={styles.filterButton}
      >
        <Ionicons name="filter-outline" size={22} color="#374151" />

        {selectedFilter !== "All" && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>1</Text>
          </View>
        )}
      </Pressable>
      <IssueFilters
        visible={filterModalVisible}
        selectedFilter={selectedFilter}
        onFilterChange={(filter) => {
          setSelectedFilter(filter);
          onFilterChange(filter);
        }}
        onClose={() => setFilterModalVisible(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 46,
  },

  input: {
    flex: 1,
    marginLeft: 8,
    fontSize: 15,
  },
  filterButton: {
    position: "relative",
    padding: 4,
  },

  badge: {
    position: "absolute",
    top: -5,
    right: -5,
    backgroundColor: "#EF4444",
    width: 18,
    height: 18,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },

  badgeText: {
    color: "#FFFFFF",
    fontSize: 10,
    fontWeight: "700",
  },
});
