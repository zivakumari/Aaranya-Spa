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
import NotFoundPage from './pages/NotFoundPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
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
          <Route path="/contact-us" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
