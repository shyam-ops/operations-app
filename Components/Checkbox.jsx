import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
    Image,
    Modal,
    Pressable,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import ImagePickerOptions from "./Image";

export default function Checkbox({
  issue,
  result,
  onResultChange,
  onPhotoChange,
  onPhotoPress,
}) {
  const [modalVisible, setModalVisible] = useState(false);
  const [imageUri, setImageUri] = useState(null);

  const handleImageSelected = (uri) => {
    setImageUri(uri);
    onPhotoChange(issue, uri);
    setModalVisible(false);
  };

  return (
    <View style={styles.itemCard}>
      <View style={styles.riskNameContainer}>
        <Text style={styles.riskNameText}>{issue}</Text>
      </View>

      <View style={styles.optionsContainer}>
        <Pressable
          onPress={() => {
            onResultChange(issue, "Good");
          }}
          style={[styles.option, result === "Good" && styles.optionGoodActive]}
        >
          <Ionicons
            name={result === "Good" ? "radio-button-on" : "radio-button-off"}
            size={18}
            color={result === "Good" ? "#16A34A" : "#6B7280"}
          />
          <Text
            style={[
              styles.optionLabel,
              result === "Good" && styles.optionLabelGood,
            ]}
          >
            Good
          </Text>
        </Pressable>

        <Pressable
          onPress={() => {
            onResultChange(issue, "Problem");
          }}
          style={[
            styles.option,
            result === "Problem" && styles.optionProblemActive,
          ]}
        >
          <Ionicons
            name={result === "Problem" ? "radio-button-on" : "radio-button-off"}
            size={18}
            color={result === "Problem" ? "#DC2626" : "#6B7280"}
          />
          <Text
            style={[
              styles.optionLabel,
              result === "Problem" && styles.optionLabelProblem,
            ]}
          >
            Problem
          </Text>
        </Pressable>

        <Pressable
          onPress={() => setModalVisible(true)}
          style={styles.addPhotoBtn}
        >
          <Ionicons name="camera-outline" size={18} color="#4F46E5" />
        </Pressable>

        {imageUri && (
          <TouchableOpacity onPress={() => onPhotoPress(imageUri)}>
            <Image source={{ uri: imageUri }} style={styles.thumbnail} />
          </TouchableOpacity>
        )}
      </View>

      <Modal
        visible={modalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setModalVisible(false)}
      >
        <Pressable
          style={styles.backdrop}
          onPress={() => setModalVisible(false)}
        >
          <Pressable onPress={(e) => e.stopPropagation()}>
            <ImagePickerOptions
              onImageSelected={handleImageSelected}
              onClose={() => setModalVisible(false)}
            />
          </Pressable>
        </Pressable>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  itemCard: {
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#F3F4F6",
  },
  riskNameContainer: {
    marginBottom: 6,
  },
  riskNameText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1F2937",
    textTransform: "capitalize",
  },
  optionsContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    backgroundColor: "#F9FAFB",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  optionGoodActive: {
    backgroundColor: "#DCFCE7",
    borderColor: "#86EFAC",
  },
  optionProblemActive: {
    backgroundColor: "#FEE2E2",
    borderColor: "#FCA5A5",
  },
  optionLabel: {
    fontSize: 13,
    fontWeight: "500",
    color: "#4B5563",
  },
  optionLabelGood: {
    color: "#15803D",
    fontWeight: "700",
  },
  optionLabelProblem: {
    color: "#DC2626",
    fontWeight: "700",
  },
  addPhotoBtn: {
    padding: 6,
    borderRadius: 8,
    backgroundColor: "#EEF2FF",
    borderWidth: 1,
    borderColor: "#C7D2FE",
    alignItems: "center",
    justifyContent: "center",
  },
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
  },
  thumbnail: {
    width: 34,
    height: 34,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#CBD5E1",
  },
});
