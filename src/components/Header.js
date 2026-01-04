import { useState } from "react";
import { LOGO_URL } from "../utils/constants";
import { Link } from "react-router";
import useOnlineStatus from "../utils/useOnlineStatus";

const Header = () => {
  const [btnNameLogin, setBtnNameLogin] = useState("Login");

  const isOnline = useOnlineStatus();

  return (
    <div className="flex justify-between bg-pink-100 shadow-lg ">
      <div className="logo-container">
        <img className="w-35" src={LOGO_URL} />
      </div>
      <div className="flex items-center">
        <ul className="flex m-4 p-4">
          <li className="px-4 hover:bg-gray-100">
            Online status : {isOnline ? "🟢" : "🔴"}
          </li>
          <li className="px-4">
            <Link to="/">Home</Link>
          </li>
          <li className="px-4">
            <Link to="/about">About Us</Link>
          </li>
          <li className="px-4">
            <Link to="/contact"> Contact Us </Link>
          </li>
          <li className="px-4">
            <Link to="/grocery"> Grocery </Link>
          </li>
          <li className="px-4">Cart</li>
          <button
            className="loginBtn"
            onClick={() => {
              btnNameLogin === "Login"
                ? setBtnNameLogin("Logout")
                : setBtnNameLogin("Login");
              console.log(btnNameLogin);
            }}
          >
            {btnNameLogin}
          </button>
        </ul>
      </div>
    </div>
  );
};

export default Header;
