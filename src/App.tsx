import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import MovieDetails from './pages/MovieDetails';
import Favourites from './pages/Favourites';  // ✅ added
import Navbar from './components/Navbar';

function App() {
  return (
    <Router>
      <Navbar /> 
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movie/:id" element={<MovieDetails />} />  
        <Route path="/favorites" element={<Favourites />} />  {/* ✅ added */}
      </Routes>
    </Router>
  );
}

export default App;
