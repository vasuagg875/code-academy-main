import React from "react";
import Signup from "./components/Signup";
import Login from "./components/Login";
import "./styles.css"; // make sure styles.css is in the same folder as App.js

function App() {
  return (
    <div className="App">
      <h1>Code Academy Gatekeeper</h1>
      <div className="forms">
        <Signup />
        <Login />
      </div>
    </div>
  );
}

export default App;
