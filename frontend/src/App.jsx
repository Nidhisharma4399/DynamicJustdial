import { Routes, Route } from 'react-router-dom';
import Homepage from './components/Homepage';
import RestroList from './components/RestroList';
import RestroFoodOptions from './components/RestroFoodOptions';
import Restaurantlisting from './components/Restaurantlisting';

function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/RestroList" element={<RestroList />} />
        <Route path="/RestroFoodOptions" element={<RestroFoodOptions />} />
        <Route path="/Restaurantlisting" element={<Restaurantlisting />} />
        <Route path="/RestroList/:id" element={<RestroFoodOptions />} />
      </Routes>
    </div>
  );
}

export default App;