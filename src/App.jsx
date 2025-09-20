import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { Outlet } from "react-router";
import Header from "./components/Header";
import { LoginContext } from "./context/LoginContext";
function App() {
  const [loginstate, setlogin] = useState("login");
  const [password, setPassword] = useState("");
  const contextvalues = { loginstate, setlogin };
  return (
    <LoginContext.Provider value={contextvalues}>
      <Outlet></Outlet>
    </LoginContext.Provider>
  );
}

export default App;
