import React from "react";

const Header = () => {
  return (
    <header>
      <div
        className="logo"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginLeft: "2.5vw",
        }}
      >
        <div class="cube-wrap">
          <div class="cube">
            <div class="face front" style={{ background: "white" }}></div>
            <div class="face back"></div>
            <div class="face left"></div>
            <div class="face right"></div>
            <div class="face top"></div>
            <div class="face bottom"></div>
          </div>
        </div>

        <h1 className="logo-heading">Expense tracker</h1>
      </div>
    </header>
  );
};

export default Header;
