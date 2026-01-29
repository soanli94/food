import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Franchise from './pages/Franchise';
import About from './pages/About';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="menu" element={<Menu />} />
          <Route path="franchise" element={<Franchise />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<About />} /> {/* Reusing About for Contact for now */}
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
