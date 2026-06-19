import { BrowserRouter } from "react-router-dom";
import { Toaster } from "sonner";
import { AppRoutes } from "@/app/routes";

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
      <Toaster
        position="top-right"
        richColors
        toastOptions={{
          style: {
            borderRadius: "16px",
            border: "1px solid var(--border-soft)",
          },
        }}
      />
    </BrowserRouter>
  );
}
