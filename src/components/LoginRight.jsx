import bottomcartoon from "../assets/imgs/bottomcart2.png";
import React, { useContext } from "react";
import { LoginContext } from "../context/LoginContext";
import righttext from "../assets/imgs/logintext.png";
import b2 from "../assets/imgs/b2.png";
import b3 from "../assets/imgs/b3.png";
import b5 from "../assets/imgs/b5.png";
import b6 from "../assets/imgs/b6.png";
import b7 from "../assets/imgs/b7.png";
import b8 from "../assets/imgs/b8.png";
import b9 from "../assets/imgs/b9.png";

const LoginRight = () => {
  const { setlogin } = useContext(LoginContext);

  return (
    <div className="rightsection loginsection loginright">
      <img className="logintext" src={righttext} alt="" />

      {/* Button to switch to signup */}
      <button onClick={() => setlogin("signup")}>SIGN UP</button>

      {/* <img className="bottoncartoon" src={bottomcartoon} alt="" /> */}

      <div className="bottomimg-cont">
        <img className="b2 bimg" src={b2} alt="bottom image" />
        <img className="b3 bimg" src={b3} alt="bottom image" />
        <img className="b5 bimg" src={b5} alt="bottom image" />
        <img className="b6 bimg" src={b6} alt="bottom image" />
        <img className="b7 bimg" src={b7} alt="bottom image" />
        <img className="b8 bimg" src={b8} alt="bottom image" />
        <img className="b9 bimg" src={b9} alt="bottom image" />
      </div>
    </div>
  );
};

export default LoginRight;
