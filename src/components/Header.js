import { useState } from "react";
import { LOGO_URL } from "../utils/constants";

const Header = () => {
  const [btnNameLogin, setBtnNameLogin] = useState("Login");

  return (
    <div className="header">
      <div className="logo-container">
        <img className="logo" src={LOGO_URL} />
      </div>
      <div className="nav-items">
        <ul>
          <li>Home</li>
          <li>About Us</li>
          <li>Contact Us</li>
          <li>Cart</li>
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
