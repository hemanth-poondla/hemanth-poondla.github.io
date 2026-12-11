import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "@fontsource-variable/newsreader";
import "@fontsource-variable/newsreader/wght-italic.css";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/jetbrains-mono";
import "./index.css";
import "./styles/home.css";
import "./styles/pages.css";
import "./styles/fx.css";

createRoot(document.getElementById("root")!).render(<App />);
