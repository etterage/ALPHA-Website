import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "./ScrollToTop";

import LandingPage from "./Pages/LandingPage";
import CategoriesPage from "./Pages/CategoriesPage";
import RoomAmenitiesPage from "./Pages/RoomAmenitiesPage";
import AboutUsPage from "./Pages/AboutUsPage";
import ContactUsPage from "./Pages/ContactUsPage";
import TissuePage from "./Pages/TissuePage";
import CleaningSuppliesPage from "./Pages/CleaningSuppliesPage";
import FoodPackagingPage from "./Pages/FoodPackagingPage";
import MissionPage from "./Pages/MissionPage";
import HotelAccessSystemsPage from "./Pages/HotelAccessSystemsPage";

function App() {
    return (
        <>
            <BrowserRouter>
                <ScrollToTop />
                <Routes>
                    <Route path="/" element={<LandingPage />} />
                    <Route path="/home" element={<LandingPage />} />
                    <Route path="/index" element={<LandingPage />} />

                    <Route path="/home/categories" element={<CategoriesPage />} />
                    <Route path="/home/categories/room-amenities" element={<RoomAmenitiesPage />} />
                    <Route path="/home/about-us" element={<AboutUsPage />} />
                    <Route path="/home/contact-us" element={<ContactUsPage />} />
                    <Route path="/home/mission" element={<MissionPage />} />

                    <Route path="/home/categories/tissue-and-paper-products" element={<TissuePage />} />
                    <Route path="/home/categories/cleaning-supplies" element={<CleaningSuppliesPage />} />
                    <Route path="/home/categories/food-packaging-and-disposables" element={<FoodPackagingPage />} />
                    <Route path="/home/categories/hotel-access-systems" element={<HotelAccessSystemsPage />} />
                    

                </Routes>
            </BrowserRouter>
        </>
    );
}

export default App;
