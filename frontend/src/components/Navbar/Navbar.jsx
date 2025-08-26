import React, { useContext, useEffect, useState } from "react";
import "./Navbar.css";
import { assets } from "../../assets/assets";
import { Link, useNavigate } from "react-router-dom";
import { StoreContext } from "../../Context/StoreContext";
import { SignOutButton, useAuth, useUser } from "@clerk/clerk-react";
import { LogOut } from 'lucide-react';

const Navbar = ({ setShowLogin }) => {
  const [menu, setMenu] = useState("home");
  const { getTotalCartAmount, token, setToken } = useContext(StoreContext);
  const navigate = useNavigate();


  const { isSignedIn } = useAuth();
  const { user } = useUser();

  return (
    <div className="navbar">
      <Link to="/">
        {/* <img className="logo" src={assets.logo} alt="" /> */}
        <h1 className="text-4xl font-bold text-orange-500">FOODIE GOO</h1>
      </Link>
      <ul className="navbar-menu">
        <Link
          to="/"
          onClick={() => setMenu("home")}
          className={`${menu === "home" ? "active" : ""}`}
        >
          home
        </Link>
        <a
          href="#explore-menu"
          onClick={() => setMenu("menu")}
          className={`${menu === "menu" ? "active" : ""}`}
        >
          menu
        </a>
        <a
          href="#app-download"
          onClick={() => setMenu("mob-app")}
          className={`${menu === "mob-app" ? "active" : ""}`}
        >
          mobile app
        </a>
        <a
          href="#footer"
          onClick={() => setMenu("contact")}
          className={`${menu === "contact" ? "active" : ""}`}
        >
          contact us
        </a>
      </ul>
      <div className="navbar-right">
        <img src={assets.search_icon} alt="" />
        <Link to="/cart" className="navbar-search-icon">
          <img src={assets.basket_icon} alt="" />
          <div className={getTotalCartAmount() > 0 ? "dot" : ""}></div>
        </Link>

        {!isSignedIn ? (
          <div className="flex gap-2">
            <button
              className="px-5 py-2 border rounded-xl !bg-orange-400"
              onClick={() => navigate("/sign-in")}
            >
              {" "}
              Login{" "}
            </button>
            <button
              className="px-5 py-2 border rounded-xl"
              onClick={() => navigate("/sign-up")}
            >
              Sign Up
            </button>
          </div>
        ) : (
          <div className="flex gap-10 items-center justify-center">
            <div className="cursor-pointer">
              <img src={user.imageUrl} className="h-10 w-10 rounded-full border" />
            </div>
            <SignOutButton />
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
