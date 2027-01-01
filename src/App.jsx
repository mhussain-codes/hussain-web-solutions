import React, { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import { ContentProvider } from './context/ContentContext';

// Route-level code splitting: each page loads only when visited,
// so the first load ships far less JavaScript.
const Home = lazy(() => import('./pages/Home'));
const Work = lazy(() => import('./pages/Work'));
const Services = lazy(() => import('./pages/Services'));
const ServiceDetails = lazy(() => import('./pages/ServiceDetails'));
const About = lazy(() => import('./pages/About'));
const FAQ = lazy(() => import('./pages/FAQ'));
const Blog = lazy(() => import('./pages/Blog'));
const BlogPost = lazy(() => import('./pages/BlogPost'));
const Contact = lazy(() => import('./pages/Contact'));
const Booking = lazy(() => import('./pages/Booking'));
const Markets = lazy(() => import('./pages/Markets'));
const ProjectDetails = lazy(() => import('./pages/ProjectDetails'));
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'));
const Terms = lazy(() => import('./pages/Terms'));
const NotFound = lazy(() => import('./pages/NotFound'));
const Chatbot = lazy(() => import('./components/Chatbot'));

const PageFallback = () => (
  <div className="flex min-h-[60vh] items-center justify-center" role="status" aria-label="Loading page">
    <div className="h-10 w-10 animate-spin rounded-full border-2 border-violet-500/30 border-t-violet-400" />
  </div>
);

function App() {
  const [chatReady,setChatReady]=useState(false);
  useEffect(()=>{const load=()=>setChatReady(true);const t=setTimeout(load,3500);window.addEventListener('pointerdown',load,{once:true,passive:true});window.addEventListener('keydown',load,{once:true});return ()=>{clearTimeout(t);window.removeEventListener('pointerdown',load);window.removeEventListener('keydown',load)}},[]);
  return (
    <ContentProvider>
      <Router>
        <Suspense fallback={<PageFallback />}>
          <Routes>
            {/* Public Website Routes wrapped in Main Layout */}
            <Route path="/" element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="work" element={<Work />} />
              <Route path="work/:id" element={<ProjectDetails />} />
              <Route path="services" element={<Services />} />
              <Route path="services/:id" element={<ServiceDetails />} />
              <Route path="markets" element={<Markets />} />
              <Route path="about" element={<About />} />
              <Route path="faq" element={<FAQ />} />
              <Route path="blog" element={<Blog />} />
              <Route path="blog/:slug" element={<BlogPost />} />
              <Route path="contact" element={<Contact />} />
              <Route path="book-meeting" element={<Booking />} />
              <Route path="booking" element={<Booking />} />
              <Route path="privacy-policy" element={<PrivacyPolicy />} />
              <Route path="terms" element={<Terms />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
        {chatReady && <Suspense fallback={null}><Chatbot /></Suspense>}
      </Router>
    </ContentProvider>
  );
}

export default App;
