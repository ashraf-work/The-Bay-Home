import "./App.css";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollToTop from "./ScrollToTop";

import Layout from "./Layout";

// Pages
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import PropertyDetails from "./pages/PropertyDetails";
import Location from "./pages/Location";
import Gallery from "./pages/Gallery";
import Price from "./pages/Price";


function App() {
  const location = useLocation();

  return (
    <>
      <ScrollToTop />

      <Header />

      <main>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>

            <Route element={<Layout />}>
              <Route path="/" element={<Home />} />
              <Route path="/propertyDetails" element={<PropertyDetails />} />
              <Route path="/location" element={<Location />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/Price" element={<Price />} />
              <Route path="/contact" element={<Contact />} />
            </Route>

  

          </Routes>
        </AnimatePresence>
      </main>

      <Footer />
    </>
  );
}

export default App;