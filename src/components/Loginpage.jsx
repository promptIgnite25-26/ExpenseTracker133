import React, { useContext } from "react";
import Header from "./Header";
import LoginInput from "./LoginInput";
import LoginRight from "./LoginRight";
import Signupright from "./Signupright";
import SignupInput from "./SignupInput";

import { LoginContext } from "../context/LoginContext";

const Loginpage = () => {
  const { loginstate } = useContext(LoginContext);

  return (
    <div className="login-maincont">
      <div className="leftsection loginsection">
        <Header />

        {/* show login or signup inputs */}
        {loginstate === "login" ? <LoginInput /> : <SignupInput />}
      </div>

      {/* show right side depending on state */}
      {loginstate === "login" ? <LoginRight /> : <Signupright />}
    </div>
  );
};

export default Loginpage;
