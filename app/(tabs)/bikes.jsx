import BikesCard from "@/Components/BikesCard";
import { Ionicons } from "@expo/vector-icons";
import { useMemo, useState } from "react";
import {
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Filters from "../../Components/Filters";
import { useBikes } from "../../context/BikeContext";

export default function Bikes() {
  const { bikes } = useBikes();
  const [search, setSearch] = useState("");
  const [filterVisible, setFilterVisible] = useState(false);
  const [selectedStatuses, setSelectedStatuses] = useState([]);

  // ******* Filtering Bikes *******
  const filteredBikes = useMemo(() => {
    return bikes?.filter((bike) => {
      const matchesSearch = bike?.bikeNumber
        ?.toLowerCase()
        .includes(search?.toLowerCase());

      const matchesStatus =
        selectedStatuses?.length === 0 ||
        selectedStatuses?.includes(bike?.status);

      return matchesSearch && matchesStatus;
    });
  }, [search, selectedStatuses, bikes]);

  return (
    <View style={styles.container}>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search-outline" size={20} color="#6B7280" />

        <TextInput
          style={styles.searchInput}
          placeholder="Search by bike number..."
          placeholderTextColor="#9CA3AF"
          value={search}
          onChangeText={setSearch}
        />
        <TouchableOpacity
          style={styles.filterButton}
          onPress={() => setFilterVisible(true)}
        >
          <Ionicons name="filter-outline" size={21} color="#111827" />

          {selectedStatuses.length > 0 && (
            <View style={styles.badge}>
              <Text>{selectedStatuses.length}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      {/* FILTERS */}
      <Filters
        visible={filterVisible}
        onClose={() => setFilterVisible(false)}
        selectedStatuses={selectedStatuses}
        setSelectedStatuses={setSelectedStatuses}
      />

      <FlatList
        data={filteredBikes}
        keyExtractor={(item) => item?.id?.toString() ?? ""}
        renderItem={({ item }) => <BikesCard bikes={item} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F9FAFB",
  },

  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginHorizontal: 16,
    marginTop: 16,
    marginBottom: 8,
    paddingHorizontal: 14,
    height: 48,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 12,
  },

  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: "#111827",
  },
  filterButton: {
    padding: 8,
    marginLeft: 4,
  },
  listContent: {
    padding: 16,
    paddingBottom: 24,
  },
  badge: {
    position: "absolute",
    top: 0,
    right: 0,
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
