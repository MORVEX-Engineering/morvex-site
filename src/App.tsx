import { useEffect } from 'react';
import { Route, Routes, useNavigate } from 'react-router-dom';
import { LangLayout } from './components/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import Projects from './pages/Projects';
import ProjectDetail from './pages/ProjectDetail';
import Team from './pages/Team';
import About from './pages/About';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

function RootRedirect() {
  const nav = useNavigate();
  useEffect(() => {
    const ar = typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('ar');
    nav(ar ? '/ar' : '/en', { replace: true });
  }, [nav]);
  return null;
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<RootRedirect />} />
      <Route path=":lang" element={<LangLayout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route path="services/:slug" element={<ServiceDetail />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/:slug" element={<ProjectDetail />} />
        <Route path="team" element={<Team />} />
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
