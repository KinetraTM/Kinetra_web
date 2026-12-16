import { Route, Routes } from "react-router-dom";
import TVLayout from "./Components/tv/TVLayout";
import HomeChannel from "./Components/tv/channels/HomeChannel";
import ServicesChannel from "./Components/tv/channels/ServicesChannel";
import WebsChannel from "./Components/tv/channels/WebsChannel";
import ProcessChannel from "./Components/tv/channels/ProcessChannel";
import ProjectsChannel from "./Components/tv/channels/ProjectsChannel";
import TestimonialsChannel from "./Components/tv/channels/TestimonialsChannel";
import FAQChannel from "./Components/tv/channels/FAQChannel";
import ContactChannel from "./Components/tv/channels/ContactChannel";
import NotFoundChannel from "./Components/tv/channels/NotFoundChannel";

import TermsPage from "./pages/termspage.jsx";
import PrivacyPage from "./pages/privacypage.jsx";
import WebPreviewPage from "./pages/webpreviewpage.jsx";

/* Todas las vistas viven dentro del Outlet del televisor: el chasis nunca se desmonta. */

const ScreenSection = ({ children }) => (
  <section className="tv-channel tv-channel--screen-page">{children}</section>
);

export default function App() {
  return (
    <Routes>
      <Route element={<TVLayout />}>
        <Route index element={<HomeChannel />} />
        <Route path="servicios" element={<ServicesChannel />} />
        <Route path="webs" element={<WebsChannel />} />
        <Route
          path="webs/:slug"
          element={
            <ScreenSection>
              <WebPreviewPage />
            </ScreenSection>
          }
        />
        <Route path="proceso" element={<ProcessChannel />} />
        <Route path="proyectos" element={<ProjectsChannel />} />
        <Route path="testimonios" element={<TestimonialsChannel />} />
        <Route path="faq" element={<FAQChannel />} />
        <Route path="contacto" element={<ContactChannel />} />
        <Route
          path="terminos"
          element={
            <ScreenSection>
              <TermsPage />
            </ScreenSection>
          }
        />
        <Route
          path="privacidad"
          element={
            <ScreenSection>
              <PrivacyPage />
            </ScreenSection>
          }
        />
        <Route path="*" element={<NotFoundChannel />} />
      </Route>
    </Routes>
  );
}
