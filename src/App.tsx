import { BrowserRouter, Routes, Route } from "react-router";

import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/home";
import NotFound from "./pages/not-found";
import ProjectPage from "./pages/project";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:id" element={<ProjectPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
