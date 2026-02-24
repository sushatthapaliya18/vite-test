import React from 'react'
import './navbar.css'
import { Link } from 'react-router-dom'


const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">
        <h2>MyApp</h2>
      </div>

      <ul className="nav-links">
        <li><a href="/home">Home</a></li>
        <li><Link to="/about">About</Link></li>
        {/* <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/services">Services</Link></li> */}
        
      </ul>
    </nav>
  )
}
  
export default Navbar
