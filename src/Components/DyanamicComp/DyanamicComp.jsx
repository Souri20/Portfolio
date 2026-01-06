// DyanamicComp.js
import React from "react";
import { useGlobalContext } from "context/GlobalContext";
import Home from "Components/Home/Home";
import Skills from "Components/Skills/Skills";
import "./DyanamicComp.css"
import Work from "Components/Work/Work";

const componentMap = {
  0: <Home />,
  1:<Work />,
  2: <Skills />
};

const DyanamicComp = () => {
  const { selectedIndex } = useGlobalContext();

  return (
    <div className="slide-container">
      <div key={selectedIndex} className="slide-in">
        {componentMap[selectedIndex]}
      </div>
    </div>
  );
};

export default DyanamicComp;