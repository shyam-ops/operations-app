import { ref, uploadBytes } from "firebase/storage";
import { storage } from "../config/firebase";

export const uploadImage = async (uri) => {
  const response = await fetch(uri); // uri is the location of the image on the phone.
  const blob = await response.blob(); // This converts the response into a Blob.
  // A Blob is basically a representation of the actual binary data of the image.

  const imageRef = ref(storage, "images/icon.png"); // This creates a reference/path to where you want the image stored in Firebase Storage.

  await uploadBytes(imageRef, blob); // This  performs the upload.

  console.log("Image uploaded");
};
