import reactLogo from './assets/react.svg'
import { Routes, Route } from 'react-router-dom'
import './App.scss'
import Home from './pages/Home'
import Shop from './pages/Shop'
import ProductDetail from './components/ProductDetail'
import Cart from './pages/Cart'
import Checkout from './pages/checkout'
import Success from './pages/Success'


function App() {


  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/success" element={<Success />} />
      </Routes>
    </div>
  )
}

export default App
