import './App.css';
import Navbar from './Navbar';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from './Home';
import Destination from './Destination'; 
import About from './About';
import Packages from './Packages'; 
import Gallary from './Gallary';
import Booking from './Booking';
import Reviews from './Reviews';
import Contact from './Contact';

function App() {
  return (
    <Router style={{padding:"60px"}}>
      <div>
        <Navbar />

        <div style={{ display: "flex", flexDirection: "column", gap: "30px" }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/destination" element={<Destination />} />
            <Route path="/about" element={<About />} />
            <Route path="/packages" element={<Packages />} /> 
            <Route path="/gallary" element={<Gallary />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/review" element={<Reviews />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
          
          <Destination/>
          <About/>
          <Packages/>
          <Gallary/>
          <Booking/>
          <Reviews/>
          <Contact/>
        </div>
      </div>
    </Router>
  );
}

export default App;