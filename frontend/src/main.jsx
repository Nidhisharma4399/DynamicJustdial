import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../src/index.css'
import App from '../src/App.jsx'
import RestroFoodOptions from './components/RestroFoodOptions.jsx'
import RestroList from './components/RestroList.jsx'
import Restaurantlisting from './components/Restaurantlisting.jsx'
import { BrowserRouter ,Route, Routes } from 'react-router-dom'
import PureVegRestro from './components/PureVegRestro.jsx'
import Homepage from './components/Homepage.jsx'
import HotelListing from './components/HotelListing.jsx'
import BeautySpa from './components/BeautySpa.jsx'
import BeautyParlour1 from './components/BeautyParlour1.jsx'
import HomeDecorPage from './components/HomeDecor.jsx'
import CaterersPage from './components/Caterer.jsx'
import CatererOptions from './components/Caterer.jsx'
import WeddingPlanningPage from './components/WeddingPlanningPage.jsx'
import LanguageDropdown from './components/LocaleDropdown.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter> {/* Move BrowserRouter here to wrap everything */}
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/RestroList" element={<RestroList />} />
        <Route path="/RestroFoodOptions" element={<RestroFoodOptions />} />
        <Route path="/Restaurantlisting" element={<Restaurantlisting />} />
        <Route path="/Hotellisting" element={<HotelListing />}/>
        <Route path="/RajasthaniRestaurant" element={<PureVegRestro />} /> 
        <Route path="/BeautySpa" element={<BeautySpa />} /> 
        <Route path="/BeautyParlour1" element={<BeautyParlour1 />} /> {/* Add this route */}
        <Route path='/HomeDecorPage' element={<HomeDecorPage/>} />
        <Route path="/caterer" element={<CatererOptions />} />
        <Route path="/WeddingPlanning" element={<WeddingPlanningPage/>}/>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)