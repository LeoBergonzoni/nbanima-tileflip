import "./index.css";
import { createRoot } from "react-dom/client";
// 👇 per ora non ci serve il wrapper Netlify
// import { NetlifyExtensionUI } from "@netlify/sdk/ui/react/components";
import { App } from "./App";

const rootNodeId = "root";
let rootNode = document.getElementById(rootNodeId);
if (rootNode === null) {
  rootNode = document.createElement("div");
  rootNode.id = rootNodeId;
  document.body.appendChild(rootNode);
}
const root = createRoot(rootNode);

// 👇 montiamo direttamente la nostra app
root.render(<App />);