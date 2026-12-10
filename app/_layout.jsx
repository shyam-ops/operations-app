import { auth } from "@/config/firebase";
import { BikeProvider } from "@/context/BikeContext";
import { Stack } from "expo-router";
import { onAuthStateChanged } from "firebase/auth";
import { useEffect } from "react";

export default function RootLayout() {
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      console.log("Auth state:", user);
    });

    return unsubscribe;
  }, []);
  console.log("Current user:", auth.currentUser);
  return (
    <BikeProvider>
      <Stack>
        <Stack.Screen name="login" options={{ headerShown: false }} />
        <Stack.Screen name="signup" options={{ headerShown: true }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
    </BikeProvider>
  );
}
