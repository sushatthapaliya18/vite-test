import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import '../src/assets/image.jpeg'

import Home from "./pages/Home";
import About from "./pages/About";
import Navbar from "./components/navbar";
// import Contact from "./pages/Contact";

function App() {
  return (
    <BrowserRouter>
      <div>
        {/* <h1>My React Router App</h1> */}

        {/* <nav>
          <Link to="/">Home</Link> |{" "}
          <Link to="/about">About</Link> |{" "}
          <Link to="/contact">Contact</Link>
        </nav> */}
        <Navbar />

        <Routes>
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          {/* <Route path="/contact" element={<Contact />} />
          <Route path="/services" element={<Services/>}/> */}
        </Routes>
        

        <footer style={{paddingTop: '40px'}}>
          this is footer
        </footer>
      </div>
    </BrowserRouter>
  );
}

export default App;