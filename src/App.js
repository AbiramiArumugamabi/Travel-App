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
import Checkout from "./Checkout";
import OrderSuccess from "./OrderSuccess";
import Login from "./Login";
import AdminLogin from "./AdminLogin";
import BookingList from "./Bookinglist";
import Register from './Register';
import AddPackage from "./AddPackage";
import AdminDashboard from './AdminDashboard';


function App() {
  return (
    <Router>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/destination" element={<Destination />} />
        <Route path="/about" element={<About />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/gallary" element={<Gallary />} />
        <Route path="/review" element={<Reviews />} />
        <Route path="/contact" element={<Contact />} />

        {/* AUTH */}
        <Route path="/Login" element={<Login />} />
        <Route path="/Register" element={<Register />} />
        <Route path="/AdminLogin" element={<AdminLogin />} />

        {/* BOOKING */}
        <Route path="/Booking" element={<Booking />} />
        <Route path="/BookingList" element={<BookingList />} />

        {/* PAYMENT */}
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/ordersuccess" element={<OrderSuccess />} />
        <Route path="/AddPackage" element={<AddPackage />} />
        <Route path="/AdminDashboard" element={<AdminDashboard/>} />
      </Routes>
      <Destination/>
      <About/>
      <Packages/>
      <Gallary/>
      <Reviews/>
      <Contact/>

    </Router>
  );
}

export default App;
