import { Ionicons } from "@expo/vector-icons";
import {
    Modal,
    Pressable,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const STATUS_OPTIONS = [
  {
    id: "Ready",
    label: "Ready",
  },
  {
    id: "Issue",
    label: "Issue",
  },
  {
    id: "Maintenance",
    label: "Maintenance",
  },
];

export default function Filters({
  visible,
  onClose,
  selectedStatuses,
  setSelectedStatuses,
}) {
  function toggleStatus(status) {
    if (selectedStatuses.includes(status)) {
      // Remove status if already selected
      setSelectedStatuses(selectedStatuses.filter((item) => item !== status));
    } else {
      // Add status if not selected
      setSelectedStatuses([...selectedStatuses, status]);
    }
  }

  const clearFilters = () => {
    setSelectedStatuses([]);
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      {/* Dark background */}
      <Pressable style={styles.overlay} onPress={onClose}>
        {/* Filter box */}
        <Pressable
          style={styles.filterBox}
          onPress={(event) => event.stopPropagation()}
        >
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.titleContainer}>
              <Ionicons name="filter-outline" size={22} color="#111827" />

              <Text style={styles.title}>Filters</Text>
            </View>

            <TouchableOpacity onPress={onClose}>
              <Ionicons name="close" size={24} color="#6B7280" />
            </TouchableOpacity>
          </View>

          {/* Section title */}
          <Text style={styles.sectionTitle}>Bike Status</Text>

          <Text style={styles.sectionSubtitle}>
            Select one or more statuses
          </Text>

          {/* Checkboxes */}
          <View style={styles.checklist}>
            {STATUS_OPTIONS.map((item) => {
              const isSelected = selectedStatuses.includes(item.id);

              return (
                <TouchableOpacity
                  key={item.id}
                  style={styles.checkItem}
                  onPress={() => toggleStatus(item.id)}
                  activeOpacity={0.7}
                >
                  <Ionicons
                    name={isSelected ? "checkbox" : "square-outline"}
                    size={23}
                    color={isSelected ? "#4F46E5" : "#9CA3AF"}
                  />

                  <Text style={styles.checkText}>{item.label}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Buttons */}
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.clearButton} onPress={clearFilters}>
              <Text style={styles.clearText}>Clear All</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.applyButton} onPress={onClose}>
              <Text style={styles.applyText}>Apply Filters</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.4)",
    justifyContent: "center",
    alignItems: "center",
  },
  filterBox: {
    width: "85%",
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 20,
    elevation: 10,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },
  titleContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#111827",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#374151",
  },
  sectionSubtitle: {
    fontSize: 13,
    color: "#6B7280",
    marginTop: 4,
    marginBottom: 15,
  },
  checklist: {
    gap: 12,
  },
  checkItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
  },
  checkText: {
    marginLeft: 12,
    fontSize: 16,
    color: "#111827",
  },
  buttonContainer: {
    flexDirection: "row",
    gap: 12,
    marginTop: 25,
  },
  clearButton: {
    flex: 1,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 10,
    alignItems: "center",
  },
  clearText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#6B7280",
  },
  applyButton: {
    flex: 1.5,
    paddingVertical: 12,
    backgroundColor: "#4F46E5",
    borderRadius: 10,
    alignItems: "center",
  },
  applyText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#FFFFFF",
  },
});
