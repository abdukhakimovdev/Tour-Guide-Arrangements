import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

// "!" TypeScript optional chaining operatori bo'lgani uchun, JSda uni olib tashlaymiz
const container = document.getElementById("root");

if (container) {
  createRoot(container).render(<App />);
}
