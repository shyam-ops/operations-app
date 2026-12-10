import { router } from "expo-router";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

export default function BikesCard({ bikes }) {
  console.log(bikes);

  return (
    <Pressable
      onPress={() => {
        router.push({
          pathname: "/BikeDetails",
          params: {
            id: bikes.id,
          },
        });
      }}
    >
      <View style={styles.card}>
        <Image
          source={
            bikes.image || require("@/assets/images/bikes/classic350.png")
          }
          style={styles.bikeImg}
        />

        <Text style={styles.bikeNumber}>{bikes.bikeNumber}</Text>

        <Text style={styles.model}>{bikes.model}</Text>

        <View
          style={[
            styles.statusContainer,
            bikes.status === "Ready"
              ? {
                  backgroundColor: "#DCFCE7",
                  borderColor: "#86EFAC",
                }
              : bikes.status === "Issue"
                ? {
                    backgroundColor: "#FEF3C7",
                    borderColor: "#FCD34D",
                  }
                : bikes.status === "Maintenance"
                  ? {
                      backgroundColor: "#FEE2E2",
                      borderColor: "#FCA5A5",
                    }
                  : {
                      backgroundColor: "#E5E7EB",
                      borderColor: "#9CA3AF",
                    },
          ]}
        >
          <Text
            style={[
              styles.status,
              bikes.status === "Ready"
                ? { color: "#15803D" }
                : bikes.status === "Issue"
                  ? { color: "#B45309" }
                  : bikes.status === "Maintenance"
                    ? { color: "#DC2626" }
                    : { color: "#374151" },
            ]}
          >
            {bikes.status}
          </Text>
        </View>

        <View style={styles.details}>
          <View style={styles.row}>
            <Text style={styles.label}>Registration</Text>
            <Text style={styles.value}>{bikes.registrationNumber}</Text>
          </View>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,

    // Shadow
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 2,
    },
  },

  bikeImg: {
    width: "100%",
    height: 180,
    borderRadius: 12,
    marginBottom: 12,
  },

  bikeNumber: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#222",
    marginBottom: 4,
  },

  model: {
    fontSize: 15,
    color: "#666",
    marginBottom: 10,
  },

  statusContainer: {
    alignSelf: "flex-start",
    backgroundColor: "#E8F5E9",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    marginBottom: 15,
  },

  status: {
    color: "white",
    fontSize: 13,
    fontWeight: "bold",
  },

  details: {
    borderTopWidth: 1,
    borderTopColor: "#EEEEEE",
    paddingTop: 10,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 7,
  },

  label: {
    color: "#777",
    fontSize: 13,
  },

  value: {
    color: "#222",
    fontSize: 13,
    fontWeight: "500",
  },
});
