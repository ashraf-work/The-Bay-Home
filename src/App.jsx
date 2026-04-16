import "./App.css";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { BookingProvider } from "./Context/BookingContext";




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
import Availability from "./pages/Availability";
import Dates from "./pages/steps/Dates";
import AddOns from "./pages/steps/AddOns";
import Details from "./pages/steps/Details";


function App() {
  const location = useLocation();
  const noLayoutRoutes = ["/dates", "/addOns", "/details"];
  const hideLayout = noLayoutRoutes.includes(location.pathname);

  return (
    <>
      <BookingProvider>
        <ScrollToTop />

        {!hideLayout && <Header />}

        <main>
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>

              <Route element={<Layout />}>
                <Route path="/" element={<Home />} />
                <Route path="/propertyDetails" element={<PropertyDetails />} />
                <Route path="/location" element={<Location />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/Price" element={<Price />} />
                <Route path="/availability" element={<Availability />} />
                <Route path="/dates" element={<Dates />} />
                <Route path="/addOns" element={<AddOns />} />
                <Route path="/details" element={<Details />} />
                <Route path="/contact" element={<Contact />} />
              </Route>
            </Routes>
          </AnimatePresence>
        </main>


        {!hideLayout && <Footer />}
      </BookingProvider>
    </>
  );
}

export default App;