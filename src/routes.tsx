import { Route, Routes } from "react-router";
import App from "./App";
import NotFoundPage from "./pages/NotFoundPage";
import PersonPage from "./pages/PersonPage";
import ProjectDetail from "./pages/ProjectDetail";

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/emmanuel-davidson/" element={<PersonPage />} />
      <Route path="/projects/:id/" element={<ProjectDetail />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
