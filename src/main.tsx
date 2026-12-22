
  import { createRoot } from "react-dom/client";
  import App from "./app/App.tsx";
  import { DonationProvider } from "./app/donasi/DonationContext";
  import "./styles/index.css";

  createRoot(document.getElementById("root")!).render(
    <DonationProvider>
      <App />
    </DonationProvider>
  );
