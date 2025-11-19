import React from 'react'
import { Link } from 'react-router-dom'
import { CiShoppingBasket } from "react-icons/ci";
import { CiUser } from "react-icons/ci";
import './Navbar.css'


const Navbar = () => {
  return (
    <div className='navbar'>
      <div><Link to="/"><img src="./Logo.svg" alt="Lalasia" /></Link></div>
      <nav>
        <ul className='navList'>         
          <li><Link to="/product">Product</Link></li>
          <li><Link to="/service">Service</Link></li>
          <li><Link to="/article">Article</Link></li>
          <li><Link to="/about">About</Link></li>
        </ul>
      </nav>
      <div className='icondiv'><CiShoppingBasket /><CiUser /></div>
    </div>
  )
}

export default Navbar