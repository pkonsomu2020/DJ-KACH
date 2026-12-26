import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home";

// The site is one page. Old addresses such as /events or /gallery/pool-parties jump to their section.
const SECTIONS = ["about", "services", "events", "gallery", "contact"];

const ScrollToHash = () => {
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const t = window.setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 120);
    return () => window.clearTimeout(t);
  }, [hash]);
  return null;
};

const OldAddress = () => {
  const section = useLocation().pathname.split("/")[1];
  return <Navigate to={SECTIONS.includes(section) ? `/#${section}` : "/"} replace />;
};

const App = () => (
  <BrowserRouter>
    <ScrollToHash />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="*" element={<OldAddress />} />
    </Routes>
  </BrowserRouter>
);

export default App;
