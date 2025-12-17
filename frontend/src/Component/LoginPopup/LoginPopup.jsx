import React, { useState } from "react";
import { assets } from "../../assets/assets";
import "./LoginPopup.css";
import { useNavigate } from "react-router-dom";

const LoginPopup = ({ setShowLogin }) => {
  const [currentState, setCurrentState] = useState("Login");
  const navigate = useNavigate();

  const handleClose = () => {
    setShowLogin(false);
    navigate("/");
  };

  return (
    <div className="login-popup">
      <form className="login-popup-container">
        <div className="login-popup-title">
          <h2>{currentState}</h2>

          <img
            onClick={handleClose}
            src={assets.cross_icon}
            alt="close"
            style={{ cursor: "pointer" }}
          />
        </div>

        <div className="login-popup-inputs">
          {currentState === "Login" ? null : (
            <input type="text" placeholder="Enter your name" required />
          )}

          <input type="text" placeholder="Enter your email" required />
          <input type="password" placeholder="Enter your password" required />
        </div>

        <button>{currentState === "Sign Up" ? "Sign Up" : "Login"}</button>

        <div className="login-popup-condition">
          <input type="checkbox" required />
          <p>
            By clicking you agree to our <span>Terms & Conditions</span>
          </p>
        </div>

        {currentState === "Login" ? (
          <p>
            Create a new account?{" "}
            <span onClick={() => setCurrentState("Sign Up")}>Click here</span>
          </p>
        ) : (
          <p>
            Already have an account?{" "}
            <span onClick={() => setCurrentState("Login")}>Login here</span>
          </p>
        )}
      </form>
    </div>
  );
};

export default LoginPopup;
