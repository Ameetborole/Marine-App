import React from "react";
import "./css/navlinks.css";
import "./App.css";
import Userinfo from "./UserInfo.jsx";
import { NavLink } from "react-router-dom";
import Cookies from "js-cookie";

function Navbar() {
  const isAuthorizedUser = Cookies.get("isVerified");
  const isLoggedIn = isAuthorizedUser === "login sucessfull";

  return (
    <div className="navbarwrapper">
      <div className="logsection">
        <img
          src="https://cdn-icons-png.flaticon.com/128/564/564399.png"
          width={20}
          alt="Favicon"
        />
      </div>

      <div className="navmenu">

        {/* ✅ Always visible */}
        <NavLink to={"/"} className="navlinks">
          Home
        </NavLink>

        <NavLink to={"/contact-us"} className="navlinks">
          Contact us
        </NavLink>

        <NavLink to={"/about-us"} className="navlinks">
          About Us
        </NavLink>

        {/* ✅ Only when NOT logged in */}
        {!isLoggedIn && (
          <>
            <NavLink to={"/login-page"} className="navlinks">
              Login
            </NavLink>

            <NavLink to={"/signup-page"} className="navlinks">
              Sign Up
            </NavLink>
          </>
        )}
      </div>

      <Userinfo />
    </div>
  );
}

export default Navbar;