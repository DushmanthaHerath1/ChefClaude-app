import React from "react";
import NavBar from "./components/NavBar";
import Main from "./components/Main";

function App() {
  return (
    <>
      <div className="header">
        <NavBar />
      </div>
      <div className="main-section">
        <Main />
      </div>
    </>
  );
}

export default App;
