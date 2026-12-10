import { useBikes } from "@/context/BikeContext";
import { router } from "expo-router";
import { useState } from "react";
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

const Reports = () => {
  const { bikes } = useBikes();
  const [search, setSearch] = useState("");

  const filteredBikes = bikes?.filter((bike) =>
    bike?.bikeNumber?.toLowerCase()?.includes(search?.toLowerCase()),
  );

  return (
    <ScrollView style={styles.container}>
      <TextInput
        style={styles.search}
        placeholder="Search bike number"
        placeholderTextColor="#9CA3AF"
        value={search}
        onChangeText={setSearch}
      />

      {filteredBikes.map((bike) => (
        <Pressable
          key={bike?.id}
          style={styles.card}
          onPress={() =>
            router.push({
              pathname: "/BikeReport",
              params: {
                bikeId: bike.id,
              },
            })
          }
        >
          <View style={styles.imageContainer}>
            <Image
              source={
                bike?.image || require("@/assets/images/bikes/classic350.png")
              }
              style={styles.bikeImage}
              resizeMode="contain"
            />
          </View>

          <View style={styles.bikeInfo}>
            <Text style={styles.bikeNumber}>{bike.bikeNumber}</Text>
            <Text style={styles.model}>{bike.model}</Text>
          </View>
        </Pressable>
      ))}
    </ScrollView>
  );
};

export default Reports;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    paddingTop: 5,
  },

  search: {
    height: 48,
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    borderRadius: 12,
    paddingHorizontal: 16,
    marginHorizontal: 15,
    marginVertical: 15,
    fontSize: 14,
    color: "#111827",
  },

  card: {
    backgroundColor: "#FFFFFF",
    minHeight: 100,
    marginHorizontal: 15,
    marginBottom: 12,
    padding: 12,
    borderRadius: 16,

    flexDirection: "row",
    alignItems: "center",

    borderWidth: 1,
    borderColor: "#E5E7EB",

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.06,
    shadowRadius: 5,
    elevation: 2,
  },

  imageContainer: {
    width: 90,
    height: 75,
    borderRadius: 12,
    backgroundColor: "#F1F5F9",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },

  bikeImage: {
    width: 85,
    height: 70,
  },

  bikeInfo: {
    flex: 1,
    marginLeft: 15,
  },

  bikeNumber: {
    fontSize: 17,
    fontWeight: "700",
    color: "#111827",
  },

  model: {
    marginTop: 5,
    fontSize: 13,
    color: "#64748B",
  },

  arrow: {
    fontSize: 30,
    color: "#94A3B8",
    marginLeft: 8,
    marginRight: 3,
  },
});
