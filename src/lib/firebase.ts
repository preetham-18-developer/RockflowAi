// Firebase configuration and initialization
import { initializeApp, getApps } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
    apiKey: "AIzaSyAe7U0-QaNn0ncdY3O5ejyG3EKjr3GrPX4",
    authDomain: "rock-flow.firebaseapp.com",
    projectId: "rock-flow",
    storageBucket: "rock-flow.firebasestorage.app",
    messagingSenderId: "658261864520",
    appId: "1:658261864520:web:0b1fd1e434ebd955cda87d",
    measurementId: "G-5V61LL6QJQ"
};

// Initialize Firebase only once
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

// Initialize Firestore
export const db = getFirestore(app);

// Initialize Auth
export const auth = getAuth(app);

// Initialize Analytics (only in browser)
export const getAnalyticsInstance = async () => {
    if (typeof window !== 'undefined' && await isSupported()) {
        return getAnalytics(app);
    }
    return null;
};

export default app;
