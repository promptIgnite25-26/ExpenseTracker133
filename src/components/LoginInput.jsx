import React, { useState, useContext } from "react";
import { LoginContext } from "../context/LoginContext";
import data from "../data.json";

const LoginInput = () => {
  const { loginstate, setlogin, expense, setExpense } =
    useContext(LoginContext);
  const [password, setPassword] = useState("");

  const handleChange = (e) => {
    setPassword(e.target.value);
  };

  const handleLogin = () => {
    console.log("data of users");
    console.log(expense);
    // Check if password matches any user in the JSON
    const matchedUser = data.users.find((user) => user.password === password);

    if (matchedUser) {
      console.log("Login successful:", matchedUser.name);

      // Store password in localStorage
      localStorage.setItem("password", password);

      // Redirect to home
      window.location.pathname = "/home";
    } else {
      console.log("Incorrect password");
      alert("Password is incorrect");
    }
  };

  return (
    <div className="main-inputcont">
      <input
        type="text"
        placeholder="Password"
        value={password}
        onChange={handleChange}
      />

      <button type="submit" onClick={handleLogin}>
        LOGIN
      </button>
    </div>
  );
};

export default LoginInput;
