import "./App.css";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import { BookingProvider } from "./Context/BookingContext";




import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollToTop from "./ScrollToTop";

import Layout from "./Layout";

// auth pages
import Login from "./pages/auth/Login";
import ForgotPassword from "./pages/auth/ForgotPassword";
import Singup from "./pages/auth/Signup";
import SetNew from "./pages/auth/SetNew";

// Pages
import Home from "./pages/Home";
import Contact from "./pages/Contact";
import Property from "./pages/Property";
import PropertyDetails from "./pages/PropertyDetails";
import Location from "./pages/Location";
import Gallery from "./pages/Gallery";
import Price from "./pages/Price";
import Availability from "./pages/Availability";
import Dates from "./pages/steps/Dates";
import AddOns from "./pages/steps/AddOns";
import Steps from "./components/text"
import Services from "./pages/Services"
import Details from "./pages/steps/Details";
import Home2 from "./pages/Home2";


function App() {
  const location = useLocation();
  const noLayoutRoutes = ["/dates", "/addOns", "/details", "/steps"];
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
                <Route path="/home" element={<Home2 />} />
                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Singup />} />
                <Route path="/forgotPassword" element={<ForgotPassword />} />
                <Route path="/new-password" element={<SetNew />} />
                <Route path="/propertyDetails" element={<PropertyDetails />} />
                <Route path="/property" element={<Property />} />
                <Route path="/location" element={<Location />} />
                <Route path="/gallery" element={<Gallery />} />
                <Route path="/rate" element={<Price />} />
                <Route path="/availability" element={<Availability />} />
                <Route path="/dates" element={<Dates />} />
                <Route path="/details" element={<Details />} />
                <Route path="/addOns" element={<AddOns />} />
                <Route path="/steps" element={<Steps />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/service" element={<Services />} />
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