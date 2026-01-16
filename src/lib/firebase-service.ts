// Firebase service functions for user management
import { collection, addDoc, doc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "./firebase";

export interface FirebaseUser {
    email: string;
    role?: string;
    createdAt: any;
    lastLogin?: any;
}

/**
 * Save user data to Firebase Firestore
 */
export async function saveUserToFirebase(userId: string, userData: { email: string; role?: string }) {
    try {
        await setDoc(doc(db, "users", userId), {
            email: userData.email,
            role: userData.role || "PENDING",
            createdAt: serverTimestamp(),
            lastLogin: serverTimestamp(),
        });
        console.log("User saved to Firebase successfully");
        return { success: true };
    } catch (error) {
        console.error("Error saving user to Firebase:", error);
        return { success: false, error };
    }
}

/**
 * Log user signup event to Firebase
 */
export async function logSignupEvent(email: string) {
    try {
        await addDoc(collection(db, "signupEvents"), {
            email,
            timestamp: serverTimestamp(),
            source: "web",
        });
        console.log("Signup event logged to Firebase");
    } catch (error) {
        console.error("Error logging signup event:", error);
    }
}

/**
 * Update user role in Firebase
 */
export async function updateUserRoleInFirebase(userId: string, role: string) {
    try {
        await setDoc(doc(db, "users", userId), {
            role,
            roleUpdatedAt: serverTimestamp(),
        }, { merge: true });
        console.log("User role updated in Firebase");
        return { success: true };
    } catch (error) {
        console.error("Error updating user role in Firebase:", error);
        return { success: false, error };
    }
}
