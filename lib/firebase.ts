// lib/firebase.ts
import { initializeApp, getApps } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyApHVEGAdxhJkv2nSQll8PV8zgRrIcl_fk",
  authDomain: "halolabs-4c480.firebaseapp.com",
  projectId: "halolabs-4c480",
  storageBucket: "halolabs-4c480.firebasestorage.app",
  messagingSenderId: "972035790387",
  appId: "1:972035790387:web:607860ed4b6cf2fed7f546",
  measurementId: "G-KNMJG04RJN"
};

// Đảm bảo không bị khởi tạo nhiều lần khi hot reload
const app = !getApps().length ? initializeApp(firebaseConfig) : getApps()[0];

// Analytics chỉ chạy ở client (browser)
let analytics: ReturnType<typeof getAnalytics> | null = null;
if (typeof window !== "undefined") {
  isSupported().then((yes) => {
    if (yes) {
      analytics = getAnalytics(app);
    }
  });
}

export { app, analytics };
