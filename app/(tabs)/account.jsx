import { auth } from "@/config/firebase";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { File } from "expo-file-system";
import { router } from "expo-router";
import { signOut } from "firebase/auth";
import { useEffect, useState } from "react";
import {
  Image,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ImagePickerOptions from "../../Components/Image";

export default function Account() {
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [profileImage, setProfileImage] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [splashImage, setSplashImage] = useState(null);
  const [imageType, setImageType] = useState("");

  function openImagePicker(type) {
    setImageType(type);
    setModalVisible(true);
  }

  async function handleImageSelected(uri) {
    if (imageType === "profile") {
      const uid = auth.currentUser?.uid;

      if (uid) {
        setProfileImage(uri);
        await AsyncStorage.setItem(`profileImage_${uid}`, uri);
        console.log("set profile");
      }
    }

    if (imageType === "splash") {
      setSplashImage(uri);
      await AsyncStorage.setItem("splashImage", uri);
      console.log("Sending upload request to server");
      const formData = new FormData();

      const file = new File(uri);

      formData.append("image", file);

      const response = await fetch("http://10.142.10.59:3000/upload", {
        method: "POST",
        body: formData,
      });

      console.log("STATUS:", response.status);

      const data = await response.text();
      console.log("DATA:", data);
    }

    setModalVisible(false);
  }
  async function logout() {
    try {
      await signOut(auth);
      setMessage("Logout successful");
      router.replace("/login");
    } catch (error) {
      setMessage("Something went wrong");
    }
  }
  useEffect(() => {
    if (auth.currentUser) {
      setEmail(auth.currentUser?.email ?? "");
    }
  }, [auth.currentUser]);

  // Load Images When Account Screen Renders
  useEffect(() => {
    async function loadImages() {
      const savedProfileImage = await AsyncStorage.getItem("profileImage");

      const savedSplashImage = await AsyncStorage.getItem("splashImage");

      if (savedProfileImage) {
        setProfileImage(savedProfileImage);
      }

      if (savedSplashImage) {
        setSplashImage(savedSplashImage);
      }
    }

    loadImages();
  }, []);
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <TouchableOpacity onPress={() => openImagePicker("profile")}>
          <Image
            source={
              profileImage
                ? { uri: profileImage }
                : require("@/assets/images/bikes/profile.png")
            }
            style={styles.image}
          />
        </TouchableOpacity>
        <Text style={styles.subtitle}> {email} </Text>
        <TouchableOpacity style={styles.button} onPress={logout}>
          <Text style={styles.buttonText}>Logout</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.button}
          onPress={() => openImagePicker("splash")}
        >
          <Text style={styles.buttonText}>Change Splash Image</Text>
        </TouchableOpacity>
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
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FA",
    padding: 20,
  },
  card: {
    backgroundColor: "white",
    padding: 25,
    borderRadius: 15,
    alignItems: "center",
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: "#777",
    textAlign: "center",
    marginBottom: 25,
  },
  button: {
    backgroundColor: "#2398d7ff",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    width: "80%",
    marginTop: 10,
  },
  buttonText: { color: "white", fontSize: 16, fontWeight: "bold" },
  image: {
    width: 130,
    height: 130,
    borderRadius: 100,
  },
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
    alignItems: "center",
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginTop: 30,
    marginBottom: 12,
  },

  splashImage: {
    width: 220,
    height: 120,
    borderRadius: 10,
  },
});
