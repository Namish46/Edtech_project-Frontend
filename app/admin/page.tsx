"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import styles from "./Admin.module.css";

export default function AdminDashboard() {
  const router = useRouter();

  useEffect(() => {
    const role = localStorage.getItem("role");

    if (role !== "ADMIN") {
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
        <h2>Admin Panel</h2>

        <ul className={styles.menu}>
          <li>Upload Materials</li>
          <li>Manage Subjects</li>
          <li>Create Quiz</li>
          <li>View Students</li>
        </ul>

        <button className={styles.logoutBtn} onClick={handleLogout}>
          Logout
        </button>
      </div>

      <div className={styles.content}>
        <h1>Welcome Admin 👋</h1>
        <p>Select an option from the sidebar.</p>
      </div>
    </div>
  );
}
