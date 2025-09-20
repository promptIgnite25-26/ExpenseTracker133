import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { Outlet } from "react-router";
import Header from "./components/Header";

import userdata from "./data.json";
import { LoginContext } from "./context/LoginContext";
import { useLocalStorage } from "../hooks/useLocalStorage";
function App() {
  const [expense, setExpense] = useLocalStorage("expense", userdata);
  const [loginstate, setlogin] = useState("login");
  const [password, setPassword] = useState("");
  const contextvalues = { loginstate, setlogin, expense, setExpense };
  return (
    <LoginContext.Provider value={contextvalues}>
      <Outlet></Outlet>
    </LoginContext.Provider>
  );
}

export default App;
