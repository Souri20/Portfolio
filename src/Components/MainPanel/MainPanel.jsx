import ProfileCard from "Components/Profile/Profile";
import React from "react";
import "./Mainpanel.css";
import Home from "Components/Home/Home";
import Navbar from "Components/Navbar/Navbar";
import Skills from "Components/Skills/Skills";
import DyanamicComp from "Components/DyanamicComp/DyanamicComp";

const MainPanel = () => {
  return (
    <div className="MainPanel">
      <div style={{
        marginLeft:"1070px",
      }}>
        <Navbar />
      </div>
      <div className="profile-home">
        <ProfileCard />
        {/* <Home /> */}
        <DyanamicComp />
      </div>
    </div>

      
  );
};

export default MainPanel;
