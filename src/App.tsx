import { Navigate, Route, Routes } from "react-router-dom";
import { Layout } from "./components/Layout";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { GetInvolvedPage } from "./pages/GetInvolvedPage";
import { HomePage } from "./pages/HomePage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { OurWorkPage } from "./pages/OurWorkPage";
import { ProgramPage } from "./pages/ProgramPage";
import { StoriesPage } from "./pages/StoriesPage";
import { StoryPostPage } from "./pages/StoryPostPage";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="our-work/humanitarian-outreach" element={<Navigate to="/our-work/health-outreach" replace />} />
        <Route path="our-work" element={<OurWorkPage />} />
        <Route path="our-work/:slug" element={<ProgramPage />} />
        <Route path="stories" element={<StoriesPage />} />
        <Route path="stories/:slug" element={<StoryPostPage />} />
        <Route path="get-involved" element={<GetInvolvedPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
