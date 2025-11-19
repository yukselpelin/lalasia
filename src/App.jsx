import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import AboutUs from './pages/AboutUs'
import Product from './pages/Product'
import ProductDetail from './pages/ProductDetail'
import Service from './pages/Service'
import ArticleDetail from './pages/ArticleDetail'
import Article from './pages/Article'
import Notfound from './components/Notfound'
import Navbar from './components/navbar/Navbar'
const App = () => {
  return (
    <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/product" element={<Product />} />
        <Route path="/productDetail" element={<ProductDetail />} />
        <Route path="/service" element={<Service />} />
        <Route path="/articleDetail" element={<ArticleDetail />} />
        <Route path="/article/" element={<Article />} />
        <Route path="/*" element={<Notfound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App