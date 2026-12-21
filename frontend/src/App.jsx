import {BrowserRouter, Routes, Route} from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";


import Login from "./pages/Login";
import Register from "./pages/Register";
import Menu from "./pages/Menu";
import Cart from "./pages/Cart";
import Contact from "./pages/Contact";
import AboutUs from "./pages/AboutUs";
import Home from "./pages/Home";
import Review from "./pages/Review";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";

function App(){
  return (
    <AuthProvider>
    <CartProvider>
    <BrowserRouter>
    <Routes>
      <Route element={<Layout />}>
      <Route path = "/login" element={<Login />} />
      <Route path = "/register" element={<Register />} />
      <Route path = "/" element ={<Home />} />
      <Route path ="/menu" element = {<Menu />} />
      <Route path ="/about" element = {<AboutUs />} />
      <Route path ="/reviews" element = {<Review />} />
      <Route path ="/contact" element = {<Contact />} />
      <Route path="/cart" element ={<ProtectedRoute> <Cart /> </ProtectedRoute>}/>
      </Route>
      </Routes>
      
   </BrowserRouter>
   </CartProvider>
   </AuthProvider>

  
  );

}

export default App;