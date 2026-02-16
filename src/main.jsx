import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import './index.css';
import App from './App.jsx';
import Gallery from './components s/gallary.jsx';
import Admissions from './components s/Admissions.jsx';
import About from './components s/about.jsx';
import RCSResultPage from './components s/result.jsx';
import AimsObjectives from './components s/Aim/AimsObjectives.jsx';
import ContactPage from './components s/Contact/contact.jsx';
import NewsPage from './components s/News/News.jsx';
import RCSWebsite from './App.jsx';

// ScrollToTop component
function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        
        <Route path="/" element={<App />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/admissions" element={<Admissions />} />
        <Route path="/About" element={<About />} />
        <Route path="/result" element={<RCSResultPage />} />
        <Route path="/AimsObjectives" element={<AimsObjectives />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/News" element={<NewsPage />} />
        <Route path="/Home" element={<RCSWebsite />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);
