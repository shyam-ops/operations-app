import { db } from "@/config/firebase";
import bikesData from "@/data/bikes";
import { loadIssues, saveIssues } from "@/services/storage";
import {
    collection,
    doc,
    getDocs,
    updateDoc,
    writeBatch,
} from "firebase/firestore";
import { createContext, useContext, useEffect, useState } from "react";

const BikeContext = createContext();
updateDoc;
export function BikeProvider({ children }) {
  const [bikes, setBikes] = useState(bikesData);

  async function uploadBikes() {
    const batch = writeBatch(db);

    bikesData.forEach((bike) => {
      const bikeRef = doc(db, "bikes", bike.id);

      batch.set(bikeRef, {
        id: bike.id,
        bikeNumber: bike.bikeNumber,
        model: bike.model,
        registrationNumber: bike.registrationNumber,
        status: bike.status,
        odometer: bike.odometer,
        lastInspection: bike.lastInspection,
        lastServiceDate: bike.lastServiceDate,
        nextServiceDate: bike.nextServiceDate,
      });
    });

    await batch.commit();

    console.log("All bikes uploaded");
  }

  useEffect(() => {
    async function fetchBikes() {
      try {
        const bike = await getDocs(collection(db, "bikes"));
        let bikeCollection = bike.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setBikes(bikeCollection);
      } catch (error) {
        console.log("error", error);
      }
    }
    fetchBikes();
  }, []);

  const updateBikeStatus = async (bikeId, newStatus, extraData = {}) => {
    const bike = bikes.find((item) => item.id === bikeId);

    if (!bike) return;
    const bikeRef = doc(db, "bikes", bikeId);

    let maintenanceHistory = bike.maintenanceHistory || [];
    if (
      (bike.status === "Issue" && newStatus === "Maintenance") ||
      (bike.status === "Maintenance" && newStatus === "Ready")
    ) {
      maintenanceHistory = [
        ...maintenanceHistory,
        {
          from: bike.status,
          to: newStatus,
          date: new Date().toISOString(),
        },
      ];
    }

    await updateDoc(bikeRef, {
      status: newStatus,
      maintenanceHistory,
      ...extraData,
    });
    if (bike.status === "Issue" && newStatus === "Maintenance") {
      const existingIssues = await loadIssues();

      const updatedIssues = existingIssues.filter(
        (item) => item.bikeId !== bikeId,
      );

      await saveIssues(updatedIssues);
    }

    setBikes((currentBikes) =>
      currentBikes.map((bike) =>
        bike.id === bikeId
          ? {
              ...bike,
              status: newStatus,
              maintenanceHistory,
              ...extraData,
            }
          : bike,
      ),
    );
  };

  return (
    <BikeContext.Provider value={{ bikes, updateBikeStatus }}>
      {children}
    </BikeContext.Provider>
  );
}

export function useBikes() {
  return useContext(BikeContext);
}
