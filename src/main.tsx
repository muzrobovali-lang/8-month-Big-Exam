import { createRoot } from "react-dom/client";
import "./index.css";
import Providers from "./providers/providers";
import { ProfileProvider } from "./providers/ProfileContext";

createRoot(document.getElementById("root")!).render(
  <ProfileProvider>
    <Providers />
  </ProfileProvider>,
);
