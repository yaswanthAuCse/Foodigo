import { LOGO_URL } from "../utils/constants";
import { useContext, useState } from "react";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
import userContext from "../utils/userContext";
const Header = () => {
  const { loggedInUser } = useContext(userContext);

  const onlineStatus = useOnlineStatus();
  const [togglebtn, setToggleBtn] = useState("Login");
  return (
    <div className="flex justify-between bg-pink-100 shadow-md">
      <div className="logoContainer">
        <img className="w-35 pl-4" src={LOGO_URL} alt="Logo" />
      </div>
      <div className="flex items-center">
        <ul className="flex p-4 m-4 ">
          <li className="px-4">online status:{onlineStatus ? "🟢" : "🔴"}</li>
          <li className="px-4">
            <Link to="/home">Home</Link>
          </li>
          <li className="px-4">
            <Link to="/about">About us</Link>
          </li>
          <li className="px-4">
            <Link to="/contact">Contact Us</Link>
          </li>
          <li className="px-4">🛒</li>
          <li className="px-4">
            {" "}
            <Link to="./Grocery">Grocery</Link>
          </li>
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
          <li className="px-4 font-bold">{loggedInUser} </li>
        </ul>
      </div>
    </div>
  );
};

export default Header;
