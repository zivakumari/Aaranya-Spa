import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import MassageTherapyPage from './pages/MassageTherapyPage';
import SwedishMassagePage from './pages/SwedishMassagePage';
import DeepTissueMassagePage from './pages/DeepTissueMassagePage';
import CoupleSpaPage from './pages/CoupleSpaPage';
import BodyMassagePage from './pages/BodyMassagePage';
import AromatherapyPage from './pages/AromatherapyPage';
import GalleryPage from './pages/GalleryPage';
import FaqPage from './pages/FaqPage';
import ContactPage from './pages/ContactPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import GuidePage from './pages/GuidePage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';
import ReviewsPage from './pages/ReviewsPage';
import BookAppointmentPage from './pages/BookAppointmentPage';
import TermsPage from './pages/TermsPage';
import NotFoundPage from './pages/NotFoundPage';
import { guidePages } from './data/richPages';
import { blogPosts } from './data/blogPosts';

/**
 * Shared route tree rendered inside BrowserRouter on the client
 * and StaticRouter during build-time HTML prerendering.
 */
export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Core pages */}
        <Route index element={<HomePage />} />
        <Route path="/about-us" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/massage-therapy" element={<MassageTherapyPage />} />
        <Route path="/swedish-massage-jaipur" element={<SwedishMassagePage />} />
        <Route path="/deep-tissue-massage-jaipur" element={<DeepTissueMassagePage />} />
        <Route path="/couple-spa" element={<CoupleSpaPage />} />
        <Route path="/body-massage" element={<BodyMassagePage />} />
        <Route path="/aromatherapy" element={<AromatherapyPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/customer-reviews" element={<ReviewsPage />} />
        <Route path="/book-appointment" element={<BookAppointmentPage />} />
        <Route path="/contact-us" element={<ContactPage />} />

        {/* Local, service-focus, planning & educational guides */}
        {Object.keys(guidePages).map((routePath) => (
          <Route
            key={routePath}
            path={routePath}
            element={<GuidePage pageKey={routePath} />}
          />
        ))}

        {/* Blog & wellness articles */}
        <Route path="/blog" element={<BlogPage />} />
        {blogPosts.map((post) => (
          <Route
            key={post.slug}
            path={post.path}
            element={<BlogPostPage slug={post.slug} />}
          />
        ))}

        {/* Legal pages */}
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms-and-conditions" element={<TermsPage />} />

        {/* 404 fallback */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
