import { db } from "./config";
import { 
  collection, 
  addDoc, 
  deleteDoc, 
  doc, 
  getDocs, 
  onSnapshot 
} from "firebase/firestore";

// Check-In: Move from 'available' to 'occupied'
export const checkIn = async (customerData) => {
  // 1. Get first available locker
  const querySnapshot = await getDocs(collection(db, "availableLockers"));
  if (querySnapshot.empty) throw new Error("No available lockers!");

  // 2. Get locker ID and data
  const lockerDoc = querySnapshot.docs[0];
  const lockerData = lockerDoc.data();

  // 3. Add to 'occupied'
  await addDoc(collection(db, "occupiedLockers"), {
    ...lockerData,
    customerName: customerData.name,
    contact: customerData.contact,
    checkInTime: new Date().toISOString(),
    paymentMethod: customerData.paymentMethod
  });

  // 4. Remove from 'available'
  await deleteDoc(doc(db, "availableLockers", lockerDoc.id));
};

// Check-Out: Move from 'occupied' back to 'available'
export const checkOut = async (lockerId) => {
  // 1. Get occupied locker data
  const lockerRef = doc(db, "occupiedLockers", lockerId);
  const lockerSnapshot = await getDoc(lockerRef);
  const { customerName, contact, ...lockerData } = lockerSnapshot.data();

  // 2. Add back to 'available'
  await addDoc(collection(db, "availableLockers"), lockerData);

  // 3. Remove from 'occupied'
  await deleteDoc(lockerRef);
};

// Real-time locker status updates
export const subscribeToLockers = (callback) => {
  return onSnapshot(collection(db, "availableLockers"), (snapshot) => {
    const available = snapshot.size;
    getDocs(collection(db, "occupiedLockers")).then((occSnapshot) => {
      callback({
        available,
        occupied: occSnapshot.size
      });
    });
  });
};