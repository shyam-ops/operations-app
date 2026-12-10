import { Image, Pressable, StyleSheet, Text, View } from "react-native";

const cover = require("@/assets/images/bikes/classic350.png");

export default function IssueBikeCard({ bike, onPress }) {
  return (
    <Pressable style={styles.card} onPress={() => onPress(bike)}>
      <View style={styles.contentRow}>
        <View style={styles.imageContainer}>
          <Image source={bike?.image || cover} style={styles.image} />
        </View>

        <View style={styles.infoContainer}>
          <Text style={styles.bikeNumber}>{bike.bikeNumber}</Text>
          <Text style={styles.model}>{bike.model}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#E5E7EB",

    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },

  contentRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },

  imageContainer: {
    borderRadius: 10,
    overflow: "hidden",
  },

  image: {
    width: 60,
    height: 60,
    borderRadius: 10,
    backgroundColor: "#F3F4F6",
  },

  infoContainer: {
    flex: 1,
    justifyContent: "center",
  },

  bikeNumber: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111827",
  },

  model: {
    fontSize: 14,
    color: "#6B7280",
    marginTop: 4,
    fontWeight: "500",
  },
});
