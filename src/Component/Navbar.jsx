import React, { useState } from "react";
import Home from "./Home";
import About from "./about/About";

function Navbar() {
  const [active, setActive] = useState("home");

  return (
    <div>
      {/* Navbar */}
      <nav style={{ display: "flex", gap: "20px", padding: "10px", background: "#eee" }}>
        <button onClick={() => setActive("home")}>Home</button>
        <button onClick={() => setActive("about")}>About</button>
      </nav>

      {/* Render based on state */}
      <div style={{ marginTop: "20px" }}>
        {active === "home" && <Home />}
        {active === "about" && <About />}
      </div>
    </div>
  );
}

export default Navbar;
