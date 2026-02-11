import { LOGO_URL } from "../utils/constants";
import { useState } from "react";
import { Link } from "react-router-dom";
const Header = () => {
  const [togglebtn, setToggleBtn] = useState("Login");
  return (
    <div className="nav-bar">
      <div className="logoContainer">
        <img className="logo" src={LOGO_URL} alt="Logo" />
      </div>
      <div className="navbar-elements">
        <ul>
          <Link to="/home">Home</Link>
          <Link to="/about">About us</Link>
          <Link to="/contact">Contact Us</Link>
          <li>🛒</li>
          <button
            className="logBtn"
            onClick={() =>
              togglebtn === "Login"
                ? setToggleBtn("Logout")
                : setToggleBtn("Login")
            }
          >
            {togglebtn}
          </button>
        </ul>
      </div>
    </div>
  );
};

export default Header;
