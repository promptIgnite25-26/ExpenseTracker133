import React from "react";

const SignupInput = () => {
  return (
    <div className="main-inputcont">
      <input type="text" placeholder="Name" />
      <input type="text" placeholder="Address" />
      <input type="text" placeholder="Profession" />
      <input type="text" placeholder="Create Password" />

      <button type="submit">SIGN UP</button>
    </div>
  );
};

export default SignupInput;
