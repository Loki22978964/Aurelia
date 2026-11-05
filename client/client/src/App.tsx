import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./store";
import { HomePage } from "./pages/HomePage";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthPage } from "./pages/AuthPage";
import { MasterCabinetPage } from "./pages/MasterCabinetPage";
import { AdminCabinetPage } from "./pages/AdminCabinetPage";
import { ProtectedRoute } from "./components/auth/ProtectedRoute";

function App() {
  const queryClient = new QueryClient();

  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route element={<ProtectedRoute allowedRoles={["Master"]} />}>
              <Route path="/master/cabinet" element={<MasterCabinetPage />} />
            </Route>
            <Route element={<ProtectedRoute allowedRoles={["Admin"]} />}>
              <Route path="/admin/cabinet" element={<AdminCabinetPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </QueryClientProvider>
    </Provider>
  );
}

export default App;
