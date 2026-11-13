import { lazy, Suspense } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import usePageSEO from "./hooks/usePageSEO";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
const AboutPage = lazy(() => import("./pages/AboutPage"));
const SafarisPage = lazy(() => import("./pages/SafarisPage"));
const GalleryPage = lazy(() => import("./pages/GalleryPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const GuestReviewsPage = lazy(() => import("./pages/GuestReviewsPage"));
const AdminLogin = lazy(() => import("./pages/AdminLogin"));
const ProtectedAdmin = lazy(() => import("./admin/ProtectedAdmin"));
const AdminDashboard = lazy(() => import("./admin/AdminDashboard"));
const Bookings = lazy(() => import("./admin/Bookings"));
const ManageSafaris = lazy(() => import("./admin/ManageSafaris"));
const ManageGallery = lazy(() => import("./admin/ManageGallery"));

function App() {
  const location = useLocation();
  usePageSEO(location.pathname);

  return (
    <Suspense fallback={<div className="route-loading" role="status">Loading page…</div>}>
    <Routes>
      {/* Public Website */}
      <Route
        path="/*"
        element={
          <>
            <Navbar />

            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/safaris" element={<SafarisPage />} />
              <Route path="/gallery" element={<GalleryPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/guest-reviews" element={<GuestReviewsPage />} />
            </Routes>

            <Footer />
          </>
        }
      />

      {/* Admin Login */}
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Protected Admin Routes */}
      <Route element={<ProtectedAdmin />}>
        <Route path="/admin/dashboard" element={<AdminDashboard />}>
        
          <Route index element={<h2>Welcome to Admin Dashboard!</h2>} />
          <Route path="bookings" element={<Bookings />} />
          <Route path="safaris" element={<ManageSafaris />} />

          {/* Gallery Management */}
          <Route path="gallery" element={<ManageGallery />} />

        </Route>
      </Route>
    </Routes>
    </Suspense>
  );
}

export default App;
