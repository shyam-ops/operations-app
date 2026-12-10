import AsyncStorage from "@react-native-async-storage/async-storage";

export async function saveInspections(inspections) {
  const data = JSON.stringify(inspections);

  await AsyncStorage.setItem("inspections", data);

  console.log("Inspections saved");
}

export async function loadInspections() {
  const data = await AsyncStorage.getItem("inspections");

  if (data === null) {
    return [];
  }

  return JSON.parse(data);
}

export async function saveIssues(issues) {
  const data = JSON.stringify(issues);

  await AsyncStorage.setItem("issues", data);

  console.log("Issues saved");
}

export async function loadIssues() {
  const data = await AsyncStorage.getItem("issues");

  if (data === null) {
    return [];
  }

  return JSON.parse(data);
}
