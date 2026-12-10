import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { StyleSheet } from "react-native";

const _layout = () => {
  return (
    <Tabs>
      <Tabs.Screen
        name="dashboard"
        options={{
          //   title: "Dashboard",
          tabBarIcon: () => {
            return <Ionicons name="home-outline" size={24} color="black" />;
          },
        }}
      />
      <Tabs.Screen
        name="bikes"
        options={{
          title: "Bikes",
          tabBarIcon: () => {
            return <Ionicons name="bicycle-outline" size={24} color="black" />;
          },
        }}
      />
      <Tabs.Screen
        name="issues"
        options={{
          title: "issues",
          tabBarIcon: () => {
            return <Ionicons name="warning-outline" size={24} color="black" />;
          },
        }}
      />
      <Tabs.Screen
        name="reports"
        options={{
          title: "Reports",
          tabBarIcon: () => {
            return (
              <Ionicons name="bar-chart-outline" size={24} color="black" />
            );
          },
        }}
      />
      <Tabs.Screen
        name="account"
        options={{
          title: "Account",
          tabBarIcon: () => {
            return <Ionicons name="person-outline" size={24} color="black" />;
          },
        }}
      />
    </Tabs>
  );
};

export default _layout;

const styles = StyleSheet.create({});
