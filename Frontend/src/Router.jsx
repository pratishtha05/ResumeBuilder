import {React, useState} from 'react'
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import RefrshHandler from './refreshHandler';
import LandingPage from "./pages/LandingPage"
import Home from './pages/HomePage';
import Login from './pages/Login';
import Signup from './pages/Signup';
import 'react-toastify/ReactToastify.css';

const Router = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const PrivateRoute = ({ element }) => {
    return isAuthenticated ? element : <Navigate to="/login" />
  }
  return (
    <BrowserRouter>
    <RefrshHandler setIsAuthenticated={setIsAuthenticated} />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        {/* <Route path='/' element={<Navigate to="/login" />} /> */}
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </BrowserRouter>
  )
}

export default Router
