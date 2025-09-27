// Mengimpor library React untuk membuat komponen berbasis React
import React from "react";

// Mengimpor fungsi createRoot dari react-dom/client untuk membuat root rendering aplikasi React
import { createRoot } from "react-dom/client";

// Mengimpor komponen utama aplikasi yang didefinisikan di file App.js
import App from "./App";

// Mengimpor file CSS untuk menerapkan styling ke aplikasi
import "./styles/styles.css";

// Mendapatkan elemen HTML dengan id 'root' sebagai tempat rendering aplikasi React
const root = createRoot(document.getElementById("root"));

// Melakukan render komponen App ke dalam elemen root di DOM
root.render(<App />);
