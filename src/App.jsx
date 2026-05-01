import React from "react";
import Navbar from "./Navbar";
import Home from "./Home";
import Aboutus from "./Aboutus";
import Contanctus from "./Contanctus";
import "./index.css";
import { Routes, Route } from "react-router-dom";
import Requistion from "./Requistion";
import MyReq from "./MyReq.jsx";
import Vieworders from "./Vieworders.jsx";
import Login from "./Login.jsx";
import SignUp from "./SignUp.jsx";


function App() {
  return (
    <div>
      <Navbar />
      <Routes>

        {/* BrowserRouter is added in main.jsx file so not here only one is
        allowed */}

        <Route path="/" element={<Home />} />
        <Route path="/contact-us" element={<Contanctus />} />
        <Route path="/about-us" element={<Aboutus />} />
        <Route path="/requistion" element={<Requistion />} />
        <Route path="/my-orders" element={<MyReq/>}/>
        <Route path="/view-orders" element={<Vieworders/>}/>
        <Route path="/login-page" element={<Login/>}/>
        <Route path="/signup-page" element={<SignUp/>}/>
      </Routes>
    </div>
  );
}

export default App;
