"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import styles from "./Student.module.css";

export default function StudentDashboard() {
  const router = useRouter();

  useEffect(() => {
    const role = localStorage.getItem("role");

    if (role !== "STUDENT") {
      router.push("/");
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    router.push("/");
  };

  return (
    <div className={styles.container}>
      <div className={styles.sidebar}>
        <h2>Student Panel</h2>

        <ul className={styles.menu}>
          <li>Study Materials</li>
          <li>Quizzes</li>
          <li>My Results</li>
        </ul>

        <button className={styles.logoutBtn} onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className={styles.content}>
        <h1>Welcome Student 🎓</h1>
        <p>Select a section from the sidebar.</p>
      </div>
    </div>
  );
}
