import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { TrackerApp } from "@/components/tracker/tracker-app";
import "./tailwind.css";

const root = document.getElementById("root");
if (root) {
  createRoot(root).render(
    <StrictMode>
      <TrackerApp />
    </StrictMode>,
  );
}
